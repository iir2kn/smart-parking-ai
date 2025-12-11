"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface SummaryData {
  typeLabel: string;
  city: string;
  district: string;
  address: string;
  plate: string;
}

export default function ReportSummaryPage() {
  const [data, setData] = useState<SummaryData>({
    typeLabel: "",
    city: "",
    district: "",
    address: "",
    plate: "",
  });
  const [justSubmitted, setJustSubmitted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const type = window.localStorage.getItem("awaiq:reportType") as
      | "close_other"
      | "wrong_spot"
      | "disabled_spot"
      | "emergency_exit"
      | null;

    const city = window.localStorage.getItem("awaiq:city") || "";
    const district = window.localStorage.getItem("awaiq:district") || "";
    const address = window.localStorage.getItem("awaiq:address") || "";
    const lettersRaw = window.localStorage.getItem("awaiq:plateLetters");
    const numbers = window.localStorage.getItem("awaiq:plateNumbers") || "";

    let typeLabel = "لم يتم اختيار نوع العائق.";
    switch (type) {
      case "close_other":
        typeLabel = "إغلاق مركبة أخرى";
        break;
      case "wrong_spot":
        typeLabel = "وقوف في مكان غير مخصص";
        break;
      case "disabled_spot":
        typeLabel = "احتلال موقف ذوي الإعاقة";
        break;
      case "emergency_exit":
        typeLabel = "وقوف في مخرج طوارئ";
        break;
    }

    let plate = "";
    if (lettersRaw) {
      const arr = JSON.parse(lettersRaw) as string[];
      plate = arr.filter(Boolean).join(" ");
      if (numbers) plate = `${plate} ${numbers}`;
    }

    setData({
      typeLabel,
      city,
      district,
      address,
      plate,
    });
  }, []);

  const handleSubmit = () => {
    setJustSubmitted(true);

    // بعد ثانيتين يرجع للصفحة الرئيسية
    setTimeout(() => {
      router.push("/");
    }, 2000);
  };

  return (
    <section className="space-y-6 rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
        مراجعة ملخص البلاغ
      </h1>

      <p className="text-sm md:text-base leading-relaxed text-slate-700 dark:text-slate-200">
        يرجى التحقق من صحة البيانات قبل إرسال البلاغ. يتم سحب البيانات أدناه
        من الخطوات السابقة كما أدخلها مقدّم البلاغ.
      </p>

      {justSubmitted && (
        <div className="rounded-xl border border-emerald-500 bg-emerald-50 p-3 text-sm text-emerald-900 dark:border-emerald-500 dark:bg-emerald-900/30 dark:text-emerald-100">
          تم استلام البلاغ تجريبياً داخل منصة عوائق، وسيتم توجيهك إلى الصفحة
          الرئيسية خلال ثوانٍ قليلة.
        </div>
      )}

      <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
        <div>
          <div className="font-semibold">١. نوع العائق</div>
          <div className="text-slate-700 dark:text-slate-200">
            {data.typeLabel}
          </div>
        </div>

        <div>
          <div className="font-semibold">٢. موقع الموقف</div>
          <div className="text-slate-700 dark:text-slate-200">
            {data.city || data.district
              ? `${data.city || "مدينة غير محددة"}، حي ${
                  data.district || "غير محدد"
                }`
              : "لم يتم إدخال المدينة والحي."}
            <br />
            {data.address || "لم يتم إدخال العنوان التفصيلي."}
          </div>
        </div>

        <div>
          <div className="font-semibold">٣. بيانات المركبة المعيقة</div>
          <div className="text-slate-700 dark:text-slate-200">
            لوحة المركبة المعيقة:{" "}
            {data.plate || "لم يتم إدخال بيانات اللوحة."}
          </div>
        </div>

        <div>
          <div className="font-semibold">٤. نتيجة تحليل الذكاء الاصطناعي</div>
          <div className="text-slate-700 dark:text-slate-200">
            يتم عرض الصورة ونتيجة تحليل الذكاء الاصطناعي في صفحة مراجعة
            التحليل، بما في ذلك اللوحة المقروءة وعدد المركبات المكتشفة في
            الصورة.
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <Link
          href="/report/ai-review"
          className="rounded-full border border-slate-300 px-5 py-2 text-sm text-slate-700 hover:border-slate-500 dark:border-slate-600 dark:text-slate-100"
        >
          رجوع
        </Link>
        <span>الخطوة ٥ من ٥</span>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={justSubmitted}
          className="rounded-full bg-emerald-700 px-8 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:bg-emerald-900"
        >
          {justSubmitted
            ? "جاري إنهاء البلاغ..."
            : "إرسال البلاغ للجهة المختصة (تجريبي)"}
        </button>
      </div>
    </section>
  );
}
