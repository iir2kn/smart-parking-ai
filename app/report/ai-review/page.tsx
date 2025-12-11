"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type AiResult = {
  status: string;
  blockingScore: number;
  detectedPlate: string;
  plateMatchConfidence: number;
  boxedImage: string | null;
};

export default function AiReviewPage() {
  const router = useRouter();
  const [result, setResult] = useState<AiResult | null>(null);
  const [plateInput, setPlateInput] = useState<string>("");

  useEffect(() => {
    const stored = localStorage.getItem("awaeq_ai_result");
    const plate = localStorage.getItem("awaeq_plate_input");
    if (!stored) {
      router.replace("/report/details");
      return;
    }
    try {
      const parsed: AiResult = JSON.parse(stored);
      setResult(parsed);
    } catch {
      router.replace("/report/details");
    }
    if (plate) setPlateInput(plate);
  }, [router]);

  if (!result) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <p className="text-slate-400 text-sm">جاري تحميل نتيجة التحليل...</p>
      </div>
    );
  }

  const blockingLabel =
    result.blockingScore >= 80
      ? "مقفل بالكامل"
      : result.blockingScore >= 40
      ? "إشكالي / شبه مقفل"
      : "مفتوح غالباً";

  const blockingColor =
    result.blockingScore >= 80
      ? "bg-red-500/10 text-red-300 border-red-500/40"
      : result.blockingScore >= 40
      ? "bg-amber-500/10 text-amber-200 border-amber-500/40"
      : "bg-emerald-500/10 text-emerald-200 border-emerald-500/40";

  const plateMatchLabel =
    result.plateMatchConfidence >= 80
      ? "مطابقة عالية"
      : result.plateMatchConfidence >= 50
      ? "مطابقة متوسطة"
      : "مطابقة ضعيفة";

  const plateMatchColor =
    result.plateMatchConfidence >= 80
      ? "text-emerald-200"
      : result.plateMatchConfidence >= 50
      ? "text-amber-200"
      : "text-red-300";

  const boxedSrc =
    result.boxedImage && result.boxedImage.startsWith("data:")
      ? result.boxedImage
      : result.boxedImage
      ? `data:image/jpeg;base64,${result.boxedImage}`
      : null;

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <header className="border-b border-slate-800 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-400">منصة عوائق</span>
          <span className="text-xs bg-emerald-600/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/40">
            مراجعة نتيجة الذكاء الاصطناعي
          </span>
        </div>
        <div className="text-xs text-slate-400">الخطوة ٤ من ٦</div>
      </header>

      <main className="flex-1 px-8 py-10 flex flex-col gap-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          <div className="flex-1 bg-slate-900/60 border border-slate-800 rounded-2xl p-4">
            <h2 className="text-lg font-semibold mb-3">صورة الموقف بعد التحليل</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/70 max-h-[420px] flex items-center justify-center">
              {boxedSrc ? (
                <img
                  src={boxedSrc}
                  alt="نتيجة التحليل مع تمييز السيارة المعيقة"
                  className="w-full object-contain max-h-[420px]"
                />
              ) : (
                <p className="text-sm text-slate-500">
                  لا توجد صورة معالجة، الرجاء العودة للخطوة السابقة وإعادة التحليل.
                </p>
              )}
            </div>
          </div>

          
          <div className="w-full lg:w-[380px] space-y-4">
            <h2 className="text-lg font-semibold">ملخص نتيجة التحليل</h2>

            <div className={`rounded-2xl border px-4 py-3 flex justify-between items-center ${blockingColor}`}>
              <div>
                <div className="text-xs text-slate-400">حالة المخرج</div>
                <div className="text-base font-semibold">{blockingLabel}</div>
              </div>
              <div className="text-2xl font-mono">{Math.round(result.blockingScore)}%</div>
            </div>

            <div className="rounded-2xl border border-slate-800 px-4 py-3 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400">اللوحة المدخلة في البلاغ</span>
                <span className="text-sm font-mono text-slate-100">{plateInput || "-"}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400">اللوحة المقروءة من الصورة</span>
                <span className="text-sm font-mono text-slate-100">
                  {result.detectedPlate && result.detectedPlate.trim() !== "" ? result.detectedPlate : "غير واضحة"}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400">نسبة مطابقة اللوحة</span>
                <span className={`text-sm font-semibold ${plateMatchColor}`}>
                  {Math.round(result.plateMatchConfidence)}% • {plateMatchLabel}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 px-4 py-3 space-y-2 text-xs text-slate-400 leading-relaxed">
              <p>
                يستخدم النظام نموذج كشف سيارات عام (YOLO) لكشف المركبات في الصورة ثم يحسب نسبة تغطيتها للمسار
                السفلي ليحدّد إن كان المخرج مقفولاً أو لا.
              </p>
              <p>
                بعدها يحاول قراءة رقم اللوحة من المنطقة السفلية للصورة ومقارنته بالرقم المدخل، ويُظهر هنا نسبة
                المطابقة لتقليل البلاغات الخاطئة.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => router.push("/report/details")}
                className="px-4 py-2.5 rounded-xl border border-slate-700 text-sm text-slate-300 hover:bg-slate-800/80 transition"
              >
                الرجوع لتعديل البيانات
              </button>

              
              <button
                onClick={() => router.push("/report/contact-owner")}
                className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-sm font-medium text-white shadow-md shadow-sky-600/30"
              >
                بدء التواصل مع صاحب السيارة
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
