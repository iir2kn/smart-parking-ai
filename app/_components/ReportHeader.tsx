"use client";

type ReportHeaderProps = {
  activeStep: number; // 1 - 5
};

const STEPS = [
  { id: 1, label: "البيانات والصورة" },
  { id: 2, label: "مراجعة الذكاء الاصطناعي" },
  { id: 3, label: "الموقع" },
  { id: 4, label: "التواصل" },
  { id: 5, label: "ملخص البلاغ" },
];

export default function ReportHeader({ activeStep }: ReportHeaderProps) {
  return (
    <header className="bg-[#020617] border-b border-emerald-900">
      {/* الشريط العلوي الصغير */}
      <div className="max-w-6xl mx-auto px-4 py-2 flex justify-between text-xs text-emerald-200">
        <span>منصة عوائق</span>
        <span>الخطوة {activeStep} من 5</span>
      </div>

      {/* مسار الخدمة */}
      <div className="border-t border-emerald-900 bg-[#020617]">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center text-sm">
          <div className="flex items-center gap-2">
            <span className="text-emerald-300 font-semibold">
              مسار تقديم بلاغ عن عائق موقف
            </span>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500 text-[#020617] text-xs font-bold">
            منصة عوائق
          </span>
        </div>
      </div>

      {/* الهيدر الأخضر + الخطوات */}
      <div className="bg-[#047857] border-y border-emerald-700">
        <div className="max-w-6xl mx-auto px-4 py-4 space-y-4">
          <div className="flex justify-between items-center text-xs text-emerald-100">
            <span>وزارة الداخلية - هاكاثون أبشر</span>
            <span>نسخة تجريبية · غير مرتبطة بأي جهة</span>
          </div>

          <h1 className="text-center text-lg md:text-xl font-bold text-white">
            منصة بلاغات الموقف
          </h1>

          <div className="flex items-center justify-between gap-2 mt-2">
            {STEPS.map((step, index) => {
              const isActive = step.id === activeStep;
              const isDone = step.id < activeStep;

              return (
                <div key={step.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border ${
                        isActive
                          ? "bg-emerald-300 text-emerald-900 border-emerald-100"
                          : isDone
                          ? "bg-emerald-500 text-white border-emerald-200"
                          : "bg-emerald-800 text-emerald-200 border-emerald-700"
                      }`}
                    >
                      {isDone ? "✓" : step.id}
                    </div>
                    <p className="mt-1 text-[11px] text-emerald-100 text-center">
                      {step.label}
                    </p>
                  </div>

                  {index < STEPS.length - 1 && (
                    <div className="flex-1 h-[2px] mx-2 bg-emerald-900 rounded-full" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
