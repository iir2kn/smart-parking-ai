"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type ReportType =
  | "close_other"
  | "wrong_spot"
  | "disabled_spot"
  | "emergency_exit";

export default function ReportStepTypePage() {
  const [selected, setSelected] = useState<ReportType | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.localStorage.getItem("awaiq:reportType") as
      | ReportType
      | null;
    if (saved) setSelected(saved);
  }, []);

  const handleSelect = (type: ReportType) => {
    setSelected(type);
    window.localStorage.setItem("awaiq:reportType", type);
  };

  const optionClass = (active: boolean) =>
    `rounded-xl border px-4 py-4 text-right text-sm font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
      active
        ? "border-emerald-700 bg-emerald-50 text-emerald-900 dark:border-emerald-400 dark:bg-emerald-900/30 dark:text-emerald-100"
        : "border-slate-200 bg-slate-50 text-slate-800 hover:border-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    }`;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      
      <div className="mx-auto max-w-4xl px-4 py-8">
        <section className="space-y-6 rounded-2xl bg-slate-900 p-6 shadow-sm">
          <h1 className="text-2xl font-bold">بدء بلاغ جديد عن عائق موقف</h1>

          <p className="text-sm leading-relaxed text-slate-300">
            يرجى اختيار نوع العائق الذي ترغب في الإبلاغ عنه. يتم حفظ هذا
            الاختيار لعرضه ضمن ملخص البلاغ في الخطوة الأخيرة.
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <button
              type="button"
              onClick={() => handleSelect("close_other")}
              className={optionClass(selected === "close_other")}
            >
              إغلاق مركبة أخرى
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                مركبة تمنع خروج مركبة أخرى من الموقف.
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleSelect("wrong_spot")}
              className={optionClass(selected === "wrong_spot")}
            >
              وقوف في مكان غير مخصص
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                مثل الوقوف على الرصيف أو في ممر المشاة أو في مكان ممنوع.
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleSelect("disabled_spot")}
              className={optionClass(selected === "disabled_spot")}
            >
              احتلال موقف ذوي الإعاقة
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                مركبة لا تحمل التصريح النظامي وتشغل موقفاً مخصصاً.
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleSelect("emergency_exit")}
              className={optionClass(selected === "emergency_exit")}
            >
              وقوف في مخرج طوارئ
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                إعاقة مخارج طوارئ لمبنى أو مرفق عام.
              </div>
            </button>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
            <span>الخطوة ١ من ٥</span>
            <Link
              href="/report/location"
              className="rounded-full bg-emerald-600 px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500"
            >
              التالي: تحديد الموقع
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
