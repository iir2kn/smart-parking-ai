"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (typeof window !== "undefined") {
      window.localStorage.setItem("awaiq:isLoggedIn", "true");
    }

    
    setTimeout(() => {
      router.push("/");
    }, 600);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="pointer-events-none fixed inset-0 -z-20 bg-slate-950" />
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.25),_transparent_55%)]" />

      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-8 md:py-10">
        <header className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-emerald-500/40 blur-md" />
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold shadow-lg shadow-emerald-500/40">
                ع
              </div>
            </div>
            <div className="leading-tight text-right">
              <div className="text-[11px] text-slate-400">
                المملكة العربية السعودية
              </div>
              <div className="text-xs text-slate-200">
                منصة عوائق – الدخول للخدمات
              </div>
            </div>
          </div>

          <span className="text-[11px] text-slate-300">
            نسخة تجريبية للهكاثون
          </span>
        </header>

        <section className="grid flex-1 items-start gap-8 md:grid-cols-[2.2fr,2.8fr]">
          <div className="space-y-4 text-right animate-[fadeIn_0.6s_ease-out]">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-[11px] text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              بوابة الدخول إلى منصة عوائق
            </p>

            <h1 className="text-2xl md:text-3xl font-bold leading-relaxed">
              تسجيل الدخول
              <br />
              <span className="text-emerald-400">
               منصة عوائق الرقمية 
              </span>
            </h1>

            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              في هذه النسخة التجريبية، يتم استخدام نموذج مبسّط للدخول يهدف فقط
              لعرض فكرة حماية الخدمات خلف صفحة دخول، مع إمكانية تطويره لاحقاً
              ليتكامل مع أنظمة الدخول الموحد.
            </p>
          </div>

          <div className="animate-[fadeIn_0.75s_ease-out]">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-xl shadow-black/40">
              <h2 className="mb-3 text-right text-sm font-semibold text-slate-100">
                أدخل بيانات الدخول
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4 text-right">
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-slate-200">
                    الهوية او الاقامة
                  </label>
                  <input
                    type="number"
                    required
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-50 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    placeholder="1051641191"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-medium text-slate-200">
                    كلمة المرور
                  </label>
                  <input
                    type="password"
                    required
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-50 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    placeholder="••••••••••"
                  />
                  <button
                    type="button"
                    className="text-[11px] text-emerald-300 hover:text-emerald-200"
                  >
                    نسيت كلمة المرور؟ (تجريبي)
                  </button>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="h-3.5 w-3.5 rounded border-slate-600 bg-slate-900 text-emerald-500 focus:ring-emerald-500"
                    />
                    <span>تذكرني على هذا الجهاز</span>
                  </label>
                  <span>يتم حفظ الدخول محلياً على هذا المتصفح فقط.</span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-1 w-full rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:-translate-y-0.5 hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? "جاري تسجيل الدخول..." : "دخول إلى منصة عوائق"}
                </button>
              </form>

              <div className="mt-4 border-t border-slate-800 pt-3 text-[11px] text-slate-400 text-right">
                هذه الصفحة لأغراض العرض في الهكاثون، ولا تقوم بإنشاء حسابات حقيقية
                أو إرسال بيانات حساسة إلى أي جهة.
              </div>

              <div className="mt-2 text-[11px] text-slate-500 text-right">
                بالضغط على زر الدخول فأنت توافق على استخدام هذه النسخة لأغراض
                التجربة فقط.
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
