"use client";

interface UnifiedLayoutProps {
  children: React.ReactNode;
  step: number;
}

export default function UnifiedLayout({ children, step }: UnifiedLayoutProps) {
  const steps = [
    { id: 1, label: "البيانات والصورة" },
    { id: 2, label: "التحليل الذكي" },
    { id: 3, label: "الموقع" },
    { id: 4, label: "التواصل" },
    { id: 5, label: "الملخص" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950">
      {/* الهيدر الأول - معلومات الوزارة */}
      <div className="bg-gradient-to-r from-emerald-900 to-emerald-800 border-b-2 border-emerald-600">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center text-xs text-emerald-200">
          <span>نسخة تجريبية | غير مرتبطة بأي جهة</span>
          <span>وزارة الداخلية - هاكاثون أبشر</span>
        </div>
      </div>

      {/* الهيدر الثاني - الشعار والعنوان */}
      <div className="bg-gradient-to-r from-emerald-900 to-emerald-800 border-b-2 border-emerald-500 px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* اليسار */}
          <div className="space-y-1">
            <p className="text-xs text-emerald-300 font-bold">منصة عوائق</p>
            <p className="text-emerald-200 text-sm">الخدمة متاحة | متصفح وتطبيق</p>
          </div>

          {/* المنتصف - العنوان */}
          <div className="text-center flex-1">
            <h1 className="text-2xl font-black text-emerald-50">منصة بلاغات الموقف</h1>
          </div>

          {/* اليمين - الأيقونة */}
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-300 to-emerald-500 flex items-center justify-center shadow-lg border-4 border-emerald-200">
            <span className="text-emerald-900 font-black text-2xl">ع</span>
          </div>
        </div>
      </div>

      {/* شريط الخطوات مع الإحصاء البصري */}
      <div className="bg-gradient-to-r from-emerald-900 to-emerald-800 border-b-2 border-emerald-500">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between gap-2">
            {steps.map((s, idx) => {
              const isActive = s.id === step;
              const isCompleted = s.id < step;

              return (
                <div key={s.id} className="flex items-center flex-1">
                  {/* الخطوة */}
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center font-black text-sm transition-all border-4 shadow-lg ${
                        isActive
                          ? "bg-emerald-300 text-emerald-900 border-emerald-100 scale-110"
                          : isCompleted
                          ? "bg-emerald-500 text-white border-emerald-300"
                          : "bg-emerald-700 text-emerald-300 border-emerald-600"
                      }`}
                    >
                      {isCompleted ? "✓" : s.id}
                    </div>
                    <p className={`text-xs mt-2 text-center font-bold max-w-20 ${
                      isActive || isCompleted ? "text-emerald-200" : "text-emerald-400"
                    }`}>
                      {s.label}
                    </p>
                  </div>

                  {/* الخط */}
                  {idx < steps.length - 1 && (
                    <div className="flex-1 h-1 mx-3 mt-5 bg-emerald-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all rounded-full ${
                          isCompleted
                            ? "bg-emerald-300 w-full"
                            : "bg-transparent w-0"
                        }`}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* المحتوى الرئيسي */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12">
        {children}
      </main>

      {/* الفوتر */}
      <footer className="border-t-2 border-emerald-700 bg-gradient-to-r from-emerald-900 to-emerald-800 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-4 text-center text-xs text-emerald-300">
          <p>وزارة الداخلية © 2025 | منصة عوائق</p>
        </div>
      </footer>
    </div>
  );
}
