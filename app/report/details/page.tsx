"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

type PlateParts = {
  letter1: string;
  letter2: string;
  letter3: string;
  numbers: string;
};

export default function ReportDetailsPage() {
  const router = useRouter();

  const [plate, setPlate] = useState<PlateParts>({
    letter1: "",
    letter2: "",
    letter3: "",
    numbers: "",
  });

  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lowConfidence, setLowConfidence] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const l1Ref = useRef<HTMLInputElement | null>(null);
  const l2Ref = useRef<HTMLInputElement | null>(null);
  const l3Ref = useRef<HTMLInputElement | null>(null);
  const numRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (previewUrl) {
      return () => URL.revokeObjectURL(previewUrl);
    }
  }, [previewUrl]);

  const handlePlateChange =
    (field: keyof PlateParts, maxLen: number, nextRef?: React.RefObject<HTMLInputElement>) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value.toUpperCase().replace(/\s/g, "");
      if (value.length > maxLen) return;

      setPlate((prev) => ({ ...prev, [field]: value }));

      if (value.length === maxLen && nextRef?.current) {
        nextRef.current.focus();
      }
    };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    setLowConfidence(null);
    const f = e.target.files?.[0] || null;
    setFile(f);

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }

    if (f) {
      const objectUrl = URL.createObjectURL(f);
      setPreviewUrl(objectUrl);
    }

    if (f) {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.result) {
          localStorage.setItem("awaeq_report_image", reader.result.toString());
        }
      };
      reader.readAsDataURL(f);
    } else {
      localStorage.removeItem("awaeq_report_image");
    }
  };

  const buildPlateString = () => {
    const { letter1, letter2, letter3, numbers } = plate;
    return `${letter1}${letter2}${letter3}-${numbers}`;
  };

  const handleAnalyzeAndNext = async () => {
    setError(null);
    setLowConfidence(null);

    if (!plate.letter1 || !plate.letter2 || !plate.letter3 || !plate.numbers) {
      setError("رجاءً أكمل جميع خانات لوحة المركبة قبل التحليل.");
      return;
    }

    if (!file) {
      setError("رجاءً ارفع صورة واضحة للموقف قبل التحليل.");
      return;
    }

    const fullPlate = buildPlateString();
    localStorage.setItem("awaeq_plate_input", fullPlate);

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("image", file);
      formData.append("plate_input", fullPlate);

      const res = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("response_not_ok_" + res.status);
      }

      const data = await res.json();

      const blockingScore: number = data.blocking_score ?? 0;
      const detectedPlate: string = data.plate_detected ?? "";
      const plateMatchConfidence: number = data.plate_match_confidence ?? 0;
      const boxedImage: string | null = data.boxed_image_base64 ?? null;

      const result = {
        status: data.status ?? "unknown",
        blockingScore,
        detectedPlate,
        plateMatchConfidence,
        boxedImage,
      };

      localStorage.setItem("awaeq_ai_result", JSON.stringify(result));

     
      const isBlocked = result.status === "blocked" || blockingScore >= 80;
      const isHighPlateMatch = plateMatchConfidence >= 70;

      
      if (isBlocked && plateMatchConfidence < 40) {
        setLowConfidence(plateMatchConfidence);
        setError(
          "تم اكتشاف أن الموقف مقفول، لكن رقم اللوحة في الصورة لا يطابق اللوحة المدخلة. تأكد من صحة الرقم أو استخدم صورة أوضح."
        );
        return;
      }

      
      if (!isBlocked && !isHighPlateMatch) {
        setLowConfidence(plateMatchConfidence);
        setError(
          "النظام غير متأكد من حالة الموقف أو رقم اللوحة. رجاءً جرّب صورة أوضح أو تأكد من الرقم."
        );
        return;
      }

      
      router.push("/report/ai-review");
    } catch (err: any) {
      console.error("AI ERROR =>", err);
      setError(
        "حدث خطأ أثناء التحليل. تأكد من أن خدمة الذكاء الاصطناعي تعمل، وأن مسار /analyze يرجع JSON صحيح."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancelReport = () => {
    localStorage.removeItem("awaeq_report_image");
    localStorage.removeItem("awaeq_ai_result");
    localStorage.removeItem("awaeq_plate_input");
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <header className="border-b border-slate-800 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-400">منصة عوائق</span>
          <span className="text-xs bg-emerald-600/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/40">
            مسار تقديم بلاغ عن عائق موقف
          </span>
        </div>
        <div className="text-xs text-slate-400">الخطوة ٣ من ٦</div>
      </header>

      <main className="flex-1 px-8 py-10 flex flex-col gap-8">
        <h1 className="text-2xl font-semibold mb-2">تفاصيل الموقف والصورة</h1>
        <p className="text-sm text-slate-400 max-w-2xl">
          أدخل لوحة المركبة المتضرّرة بحروف منفصلة وأرقام، ثم ارفع صورة
          واضحة للموقف والسيارة المعيقة لتحليلها بواسطة النظام.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 flex flex-col gap-6">
            <h2 className="text-lg font-semibold">بيانات العائق</h2>

            {/* لوحة منفصلة */}
            <div className="space-y-2">
              <label className="text-sm text-slate-300">
                لوحة المركبة العائقة
                <span className="text-red-400 mr-1">*</span>
              </label>
              <div className="flex items-center gap-3">
                <div className="flex gap-2">
                  <input
                    ref={l1Ref}
                    type="text"
                    maxLength={1}
                    value={plate.letter1}
                    onChange={handlePlateChange("letter1", 1, l2Ref)}
                    className="w-10 text-center bg-slate-950/70 border border-slate-700 rounded-xl py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <input
                    ref={l2Ref}
                    type="text"
                    maxLength={1}
                    value={plate.letter2}
                    onChange={handlePlateChange("letter2", 1, l3Ref)}
                    className="w-10 text-center bg-slate-950/70 border border-slate-700 rounded-xl py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <input
                    ref={l3Ref}
                    type="text"
                    maxLength={1}
                    value={plate.letter3}
                    onChange={handlePlateChange("letter3", 1, numRef)}
                    className="w-10 text-center bg-slate-950/70 border border-slate-700 rounded-xl py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <span className="text-slate-500 text-xs">حروف</span>
                <div>
                  <input
                    ref={numRef}
                    type="text"
                    maxLength={4}
                    value={plate.numbers}
                    onChange={handlePlateChange("numbers", 4)}
                    className="w-24 text-center bg-slate-950/70 border border-slate-700 rounded-xl py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <div className="text-center text-slate-500 text-xs mt-1">
                    أرقام
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-500">مثال: س ع د - 9657</p>
            </div>

            
            <div className="space-y-3">
              <label className="text-sm text-slate-300">صورة الموقف</label>
              <label className="flex flex-col items-center justify-center gap-2 border border-dashed border-slate-700 rounded-2xl px-4 py-6 text-sm text-slate-400 cursor-pointer hover:border-emerald-500 hover:text-emerald-300 transition">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <div className="px-4 py-2 rounded-full border border-slate-600 bg-slate-900/60 text-xs">
                  اضغط هنا لاختيار صورة من الجهاز
                </div>
                <div className="text-xs text-slate-500">
                  يفضّل أن تظهر السيارة المعيقة ومسار الخروج بوضوح.
                </div>
              </label>

              {previewUrl && (
                <div className="mt-3">
                  <div className="text-xs text-slate-400 mb-1">
                    معاينة الصورة المرفوعة
                  </div>
                  <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/70 max-h-64">
                    <img
                      src={previewUrl}
                      alt="صورة الموقف"
                      className="w-full object-contain max-h-64"
                    />
                  </div>
                </div>
              )}
            </div>

            {error && (
              <div className="bg-red-900/40 border border-red-700/60 text-red-200 text-sm rounded-xl px-4 py-3">
                {error}
                {lowConfidence !== null && (
                  <div className="mt-1 text-xs text-red-200/90">
                    نسبة مطابقة اللوحة الحالية: {lowConfidence.toFixed(1)}٪
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap gap-3 justify-between mt-2">
              <button
                onClick={handleCancelReport}
                className="px-4 py-2.5 rounded-xl border border-slate-700 text-sm text-slate-300 hover:bg-slate-800/80 transition"
                disabled={loading}
              >
                إلغاء البلاغ
              </button>

              <button
                onClick={handleAnalyzeAndNext}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-sm font-medium text-white shadow-md shadow-emerald-600/30 disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={loading}
              >
                {loading ? "جاري تحليل الموقف..." : "التالي: مراجعة الذكاء الاصطناعي"}
              </button>
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 text-sm text-slate-300 space-y-3">
            <h3 className="text-base font-semibold mb-2">كيف يعمل التحليل؟</h3>
            <ul className="list-disc pr-5 space-y-2 text-slate-400">
              <li>يتم كشف السيارات في الصورة وحساب نسبة تغطيتها لمسار الخروج.</li>
              <li>يتم قراءة رقم اللوحة من أسفل الصورة ومقارنته باللوحة المدخلة.</li>
              <li>إذا كان الموقف مقفولًا واللوحة متطابقة بدرجة كافية، ينتقل النظام إلى صفحة مراجعة الذكاء.</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
