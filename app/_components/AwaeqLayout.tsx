"use client";

type AwaeqLayoutProps = {
  children: React.ReactNode;
  step?: number; // رقم الخطوة (1 - 5)
};

const STEPS = [
  { id: 1, label: "البيانات والصورة" },
  { id: 2, label: "التحليل الذكي" },
  { id: 3, label: "الموقع" },
  { id: 4, label: "التواصل" },
  { id: 5, label: "الملخص" },
];

export default function AwaeqLayout({ children, step }: AwaeqLayoutProps) {
  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col">
      {/* شريط علوي صغير */}
      <div className="bg-[#020617] border-b border-emerald-900 text-xs text-emerald-200">
        <div className="max-w-6xl mx-auto px-4 py-2 flex justify-between">
          <span>وزارة الداخلية - هاكثون أبشر</span>
          <span>نسخة تجريبية · غير مرتبطة بأي جهة</span>
        </div>
      </div>

      {/* الهيدر الأخضر */}
      <header className="bg-[#065f46] border-b border-emerald-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-300 text-emerald-900 font-bold flex items-center justify-center">
              ع
            </div>
            <div className="space-y-1">
              <p className="text-xs text-emerald-100">منصة عوائق</p>
              <p className="text-sm text-emerald-100">
                الخدمة متاحة | متصفح وتطبيق
              </p>
            </div>
          </div>

          <h1 className="text-lg md:text-xl font-bold text-white text-center flex-1">
            منصة بلاغات الموقف
          </h1>
        </div>

        {/* شريط الخطوات */}
        {step && (
          <div className="border-t border-emerald-700 bg-[#047857]">
            <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-2">
              {STEPS.map((s, i) => {
                const isActive = s.id === step;
                const isDone = s.id < step;
                return (
                  <div key={s.id} className="flex items-center flex-1">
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
                        {isDone ? "✓" : s.id}
                      </div>
                      <p className="mt-1 text-[11px] text-emerald-100">
                        {s.label}
                      </p>
                    </div>

                    {i < STEPS.length - 1 && (
                      <div className="flex-1 h-[2px] mx-2 bg-emerald-900 rounded-full" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* المحتوى */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        {children}
      </main>
    </div>
  );
}
