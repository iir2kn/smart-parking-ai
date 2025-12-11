from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from io import BytesIO
from typing import List, Tuple
import base64
import cv2
import numpy as np
from PIL import Image

import easyocr
from ultralytics import YOLO

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AnalyzeResponse(BaseModel):
    status: str
    blocking_score: float
    plate_detected: str
    plate_match_confidence: float
    boxed_image_base64: str | None = None



yolo_model = YOLO("yolov8n.pt")        

def read_image_to_cv2(file_bytes: bytes) -> np.ndarray:
    """تحويل bytes إلى صورة OpenCV BGR."""
    image = Image.open(BytesIO(file_bytes)).convert("RGB")
    image_np = np.array(image)
    image_bgr = cv2.cvtColor(image_np, cv2.COLOR_RGB2BGR)
    return image_bgr


def detect_cars(img_bgr: np.ndarray) -> List[Tuple[int, int, int, int, float]]:
    """
    كشف السيارات في الصورة وإرجاع قائمة:
    (x1, y1, x2, y2, conf)
    نعتمد على كلاسات السيارات في COCO: car, motorbike, bus, truck.
    """
    results = yolo_model(img_bgr, verbose=False)[0]
    detections: List[Tuple[int, int, int, int, float]] = []

    for box in results.boxes:
        cls = int(box.cls[0])
        conf = float(box.conf[0])

        # car=2, motorbike=3, bus=5, truck=7 في COCO
        if cls in [2, 3, 5, 7]:
            x1, y1, x2, y2 = box.xyxy[0].tolist()
            x1, y1, x2, y2 = map(int, [x1, y1, x2, y2])
            detections.append((x1, y1, x2, y2, conf))

    return detections


def compute_blocking_score(
    img_bgr: np.ndarray,
    detections: List[Tuple[int, int, int, int, float]],
) -> float:
    """
    منطق مبسّط لحساب نسبة تقفيل المسار:
    - سيارة كبيرة في الثلث السفلي → 95٪
    - سيارة متوسطة في الثلث السفلي → 70٪
    - سيارة صغيرة في الثلث السفلي → 50٪
    - لا شيء واضح يقفل → 20٪ أو أقل.
    """
    h, w = img_bgr.shape[:2]
    exit_y_start = int(h * 0.6)

    if not detections:
        return 10.0

    max_score = 0.0

    for (x1, y1, x2, y2, conf) in detections:
        height = y2 - y1
        width = x2 - x1

        touches_exit = y2 >= exit_y_start
        if not touches_exit:
            continue

        rel_height = height / h
        rel_width = width / w

        if rel_height > 0.35 and rel_width > 0.4:
            score = 95.0
        elif rel_height > 0.25 and rel_width > 0.3:
            score = 70.0
        else:
            score = 50.0

        if score > max_score:
            max_score = score

    if max_score == 0.0:
        return 20.0

    return max_score


def read_plate_simple(img_bgr: np.ndarray) -> str:
    """
    قراءة اللوحة بشكل مبسط: نقتطع المنطقة السفلية من الصورة ونمررها لـ EasyOCR.
    """
    h, w = img_bgr.shape[:2]
    crop_y_start = int(h * 0.6)
    plate_region = img_bgr[crop_y_start:h, :]

    plate_region_rgb = cv2.cvtColor(plate_region, cv2.COLOR_BGR2RGB)
    results = ocr_reader.readtext(plate_region_rgb)

    texts = [r[1] for r in results if len(r[1]) >= 3]
    if not texts:
        return ""

    plate_text = " ".join(texts)
    plate_text = plate_text.replace("\n", " ").strip()
    return plate_text


def compute_plate_match(plate_input: str, plate_detected: str) -> float:
    """
    تشابه بسيط بين رقم اللوحة المدخل والمقروء من الصورة.
    إذا متطابقين تقريباً → قريب من 100.
    إذا مختلفين كثير → أقل من 30.
    """
    if not plate_input or not plate_detected:
        return 0.0

    a = "".join(ch for ch in plate_input.upper() if ch.isalnum())
    b = "".join(ch for ch in plate_detected.upper() if ch.isalnum())

    if not a or not b:
        return 0.0

    L = max(len(a), len(b))
    matches = sum(1 for i in range(min(len(a), len(b))))
    score = (matches / L) * 100.0

    return float(score)


def draw_boxes(
    img_bgr: np.ndarray,
    detections: List[Tuple[int, int, int, int, float]],
    blocking_score: float,
) -> np.ndarray:
    """رسم مربعات حول السيارات وكتابة نسبة تقفيل المسار على الصورة."""
    img = img_bgr.copy()

    for (x1, y1, x2, y2, conf) in detections:
        cv2.rectangle(img, (x1, y1), (x2, y2), (0, 255, 0), 2)
        label = f"car {conf:.2f}"
        cv2.putText(
            img,
            label,
            (x1, max(y1 - 5, 0)),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.4,
            (0, 255, 0),
            1,
            cv2.LINE_AA,
        )

    cv2.putText(
        img,
        f"Blocking score: {blocking_score:.0f}%",
        (10, 30),
        cv2.FONT_HERSHEY_SIMPLEX,
        1.0,
        (0, 0, 255),
        2,
        cv2.LINE_AA,
    )

    return img


def encode_image_base64(img_bgr: np.ndarray) -> str:
    """تحويل صورة BGR إلى base64 (JPEG)."""
    _, buffer = cv2.imencode(".jpg", img_bgr)
    img_bytes = buffer.tobytes()
    b64 = base64.b64encode(img_bytes).decode("utf-8")
    return b64


@app.post("/analyze", response_model=AnalyzeResponse)
async def analyze_parking(
    image: UploadFile = File(...),
    plate_input: str = Form(""),
):
    """
    يستقبل صورة + رقم لوحة من الفرونت ويعيد نتيجة التحليل.
    """
    file_bytes = await image.read()
    img_bgr = read_image_to_cv2(file_bytes)

    detections = detect_cars(img_bgr)
    blocking_score = compute_blocking_score(img_bgr, detections)

    
    if blocking_score >= 80:
        status = "blocked"
    elif blocking_score >= 40:
        status = "partial"
    else:
        status = "clear"

    plate_detected = read_plate_simple(img_bgr)
    plate_match_confidence = compute_plate_match(plate_input, plate_detected)

    boxed_img = draw_boxes(img_bgr, detections, blocking_score)
    boxed_b64 = encode_image_base64(boxed_img)

    return AnalyzeResponse(
        status=status,
        blocking_score=blocking_score,
        plate_detected=plate_detected,
        plate_match_confidence=plate_match_confidence,
        boxed_image_base64=boxed_b64,
    )
