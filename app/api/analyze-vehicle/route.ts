import { NextRequest, NextResponse } from "next/server";

// مسار API لتحليل صورة الموقف واستخراج اللوحات
export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("image") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "لم يتم إرسال ملف صورة." },
        { status: 400 }
      );
    }

    // تحويل ملف المتصفح إلى Blob لإرساله للـ API الخارجي
    const bytes = await file.arrayBuffer();
    const blob = new Blob([bytes], { type: file.type });

    const apiForm = new FormData();
    apiForm.append("upload", blob, file.name);
    // ممكن تضيف region لو حاب: apiForm.append("regions", "sa");

    // استدعاء Plate Recognizer Snapshot API
    const res = await fetch(
      "https://api.platerecognizer.com/v1/plate-reader/",
      {
        method: "POST",
        headers: {
          Authorization:"Token b4143bab1dfd476569f11eb377d4ae0f09821d7e",
        },
        body: apiForm,
      }
    );

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json(
        { error: "فشل الاتصال بخدمة التعرف على اللوحات.", details: text },
        { status: 500 }
      );
    }

    const data = await res.json();

    // تبسيط النتيجة: عدد النتائج + أول لوحة
    const results = (data as any).results ?? [];
    const plateText = results[0]?.plate ?? null;

    return NextResponse.json({
      count: results.length,
      plateText,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "حدث خطأ غير متوقّع أثناء تحليل الصورة." },
      { status: 500 }
    );
  }
}
