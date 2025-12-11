"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

type ReportLayoutProps = {
  children: ReactNode;
};

const TOTAL_STEPS = 5;

function getCurrentStep(pathname: string): number {
  
  if (pathname.startsWith("/report/location")) return 2;
  if (pathname.startsWith("/report/details")) return 3;
  if (pathname.startsWith("/report/review")) return 4;
  if (pathname.startsWith("/report/summary")) return 5;
  
  return 1;
}

export default function ReportLayout({ children }: ReportLayoutProps) {
  const pathname = usePathname();
  const currentStep = getCurrentStep(pathname);
  const progress = (currentStep / TOTAL_STEPS) * 100;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      <header className="bg-slate-900 text-white shadow-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="h-9 w-9 rounded-full bg-emerald-600 flex items-center justify-center text-sm font-semibold">
              ع
            </span>
            <div className="flex flex-col leading-tight">
              <span className="text-[13px] font-semibold tracking-wide">
                منصّة عوائق
              </span>
              <span className="text-[11px] text-emerald-300">
                مسار تقديم بلاغ عن عائق موقف
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-slate-300">
            <span>وزارة الداخلية · هاكاثون أبشر التجريبي</span>
            <span className="hidden md:inline-flex rounded-full border border-slate-700 px-3 py-1">
              حالة البلاغ: مسودة
            </span>
          </div>
        </div>
      </header>

      {/* شريط التقدّم */}
      <div className="border-b border-slate-200 bg-slate-100/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <div className="flex flex-1 flex-col gap-1">
            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>تقدّم البلاغ</span>
              <span>
                الخطوة {currentStep} من {TOTAL_STEPS}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-300/60 dark:bg-slate-700">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* ملخص بسيط يمين */}
          <div className="hidden min-w-[210px] flex-col rounded-lg border border-slate-200 bg-white px-3 py-2 text-[11px] leading-snug text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 md:flex">
            <span className="mb-1 font-semibold text-slate-800 dark:text-slate-100">
              ملخص بيانات البلاغ
            </span>
            <span>نوع العائق: —</span>
            <span>المدينة: —</span>
            <span>تاريخ البلاغ: —</span>
          </div>
        </div>
      </div>

      
      <main className="mx-auto flex max-w-6xl gap-6 px-4 py-6">
     
        <section className="flex-1">
          <div className="mb-4">
            <h1 className="mb-1 text-lg font-semibold text-slate-900 dark:text-slate-50">
              بدء بلاغ جديد عن عائق موقف
            </h1>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">
              يرجى إكمال بيانات البلاغ خطوة بخطوة، ويمكن تعديل الاختيارات قبل
              إرسال البلاغ النهائي.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950">
            {children}
          </div>
        </section>

        
        <aside className="hidden w-64 flex-col gap-3 text-[11px] text-slate-500 dark:text-slate-400 lg:flex">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-1 text-[12px] font-semibold text-slate-800 dark:text-slate-100">
              إرشادات سريعة
            </div>
            <ul className="list-disc space-y-1 pl-4">
              <li>تجنّب إدخال أي بيانات شخصية لا علاقة لها بالبلاغ.</li>
              <li>يمكنك حفظ البلاغ كمسودة والعودة لاستكماله لاحقًا.</li>
              <li>التبليغ الكاذب يعرّض صاحبه للمساءلة النظامية.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-dashed border-emerald-600/60 bg-emerald-50/40 p-3 text-emerald-900 dark:border-emerald-500/50 dark:bg-emerald-900/20 dark:text-emerald-100">
            <div className="mb-1 text-[12px] font-semibold">
              للبلاغات العاجلة
            </div>
            <p>
              في حال وجود خطر مباشر على السلامة العامة يرجى الاتصال على الجهات
              المختصة فورًا قبل رفع البلاغ عبر المنصّة.
            </p>
          </div>
        </aside>
      </main>

     
      <footer className="mt-8 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 text-[11px] text-slate-400">
          <span>© 2025 منصّة عوائق · جميع الحقوق محفوظة.</span>
          <span>نسخة تجريبية ضمن هاكاثون أبشر.</span>
        </div>
      </footer>
    </div>
  );
}
