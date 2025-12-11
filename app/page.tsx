"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      {}
      <div className="pointer-events-none fixed inset-0 -z-20 bg-slate-950" />
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.22),_transparent_55%)]" />
      <div className="pointer-events-none fixed inset-x-0 bottom-0 -z-10 h-64 bg-[radial-gradient(circle_at_bottom,_rgba(15,23,42,0.9),_transparent_55%)]" />

      {}
      <header className="sticky top-0 z-20 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:py-4">
          {}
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
                وزارة الداخلية – هاكاثون ابشر
              </div>
            </div>
          </div>

          {}
          <nav className="hidden items-center gap-6 text-[11px] text-slate-300 md:flex">
            <a href="#hero" className="hover:text-white transition-colors">
              الرئيسية
            </a>
            <a href="#flow" className="hover:text-white transition-colors">
              خطوات البلاغ
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              عن الخدمة
            </a>
          </nav>
        </div>
      </header>

      {}
      <div
        id="hero"
        className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-16 pt-8 md:pt-12"
      >
        {}
        <section className="grid gap-10 md:grid-cols-[3.1fr,2.4fr] items-start">
          {}
          <div className="space-y-6 text-right animate-[fadeIn_0.6s_ease-out] md:col-span-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3 py-1 text-[11px] text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              مسار موحّد لتقديم بلاغ عن عائق موقف – نموذج تجريبي
            </div>

            <h1 className="text-3xl md:text-[2.5rem] font-bold leading-relaxed">
              حل ذكي ومنظّم
              <br />
              <span className="text-emerald-400">
                لإدارة عوائق المركبات
              </span>
            </h1>

            <p className="text-sm md:text-[0.95rem] text-slate-300 leading-relaxed max-w-3xl ml-auto">
              تم تصميم منصة <span className="font-semibold">عوائق</span> لتكون
              مساراً موحّداً لرفع البلاغات عن المركبات التي تعيق استخدام
              المواقف النظامية. تربط المنصة بين صورة الموقف والموقع الفعلي
              وبيانات لوحة المركبة، ثم تعرض لمقدّم البلاغ خطوات واضحة قبل
              توجيه البلاغ تجريبياً للجهة المختصة.
            </p>

            {/* زر البلاغ + وصف قصير */}
            <div className="flex flex-wrap items-center justify-end gap-3">
              <Link
                href="/report"
                className="group rounded-full bg-emerald-600 px-7 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:-translate-y-0.5 hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <span className="inline-flex items-center gap-2">
                  بدء بلاغ جديد 
                  <span className="transition group-hover:translate-x-1">
                    ←
                  </span>
                </span>
              </Link>
              <span className="text-[11px] text-slate-400">
                مسار من 4 خطوات، يستغرق أقل من دقيقتين 
              </span>
            </div>

            {/* مربع توضيحي سريع */}
            <div className="mt-3 rounded-2xl border border-slate-800/80 bg-slate-900/80 p-4 text-[11px] text-slate-300 shadow-sm max-w-3xl ml-auto">
              <div className="mb-1 text-slate-100 font-semibold">
                متى تستخدم منصة عوائق؟
              </div>
              <p>
                عند وجود مركبة تغلق على مسارك او احتلال على موقف ذوي الاعاقة بدون تصريح , او الوقوف بشكل خاطئ مما يعيق الخروج
              </p>
            </div>
          </div>
        </section>

        {/* قسم مميزات المنصة */}
        <section
          id="features"
          className="mt-2 grid gap-4 md:grid-cols-3 text-right text-xs"
        >
          <div className="group rounded-xl border border-slate-800 bg-slate-900/85 p-4 shadow-sm transition hover:-translate-y-1 hover:border-emerald-500/70 hover:bg-slate-900">
            <div className="mb-1 text-sm font-semibold text-slate-100">
              بلاغ موثّق بالصورة والموقع
            </div>
            <p className="text-slate-300">
              يربط البلاغ بين صورة الموقف وموقعه الجغرافي والبيانات التي أدخلها
              المستخدم، مما يسهّل على الجهات المعنيه التعامل مع البلاغ باسرع طريقة 
            </p>
          </div>

          <div className="group rounded-xl border border-slate-800 bg-slate-900/85 p-4 shadow-sm transition hover:-translate-y-1 hover:border-emerald-500/70 hover:bg-slate-900">
            <div className="mb-1 text-sm font-semibold text-slate-100">
              تجربة سهلة وسلسلة في رفع البلاغ 
            </div>
            <p className="text-slate-300">
             مسار سهل للبلاغ يتكون من 5 خطوات ( نوع العائق , الموقع , معلومات العائق ,  تفاصيل الموقف , رفع البلاغ)
            </p>
          </div>

          <div className="group rounded-xl border border-slate-800 bg-slate-900/85 p-4 shadow-sm transition hover:-translate-y-1 hover:border-emerald-500/70 hover:bg-slate-900">
            <div className="mb-1 text-sm font-semibold text-slate-100">
              جاهزة للتكامل والتطوير
            </div>
            <p className="text-slate-300">
              يمكن لاحقاً ربط المنصة بقواعد بيانات المركبات وقنوات الإشعارات
              الرسمية، لتصبح أداة عملية للجهات المختصة في معالجة عوائق المواقف.
            </p>
          </div>
        </section>

        {/* مسار البلاغ */}
        <section
          id="flow"
          className="mt-4 grid gap-4 md:grid-cols-3 text-right text-xs"
        >
          <div className="group rounded-xl border border-slate-800 bg-slate-900/80 p-4 shadow-sm transition hover:-translate-y-1 hover:border-emerald-500/70 hover:bg-slate-900">
            <div className="mb-1 text-sm font-semibold text-slate-100">
              ١. اختيار نوع العائق
            </div>
            <p className="text-slate-300">
              يحدد المستخدم نوع العائق (إغلاق مركبة أخرى، وقوف في مكان غير
              مخصص، احتلال موقف ذوي الإعاقة، وقوف في مخرج طوارئ)، ويتم حفظ
              الاختيار لعرضه في ملخص البلاغ النهائي.
            </p>
          </div>

          <div className="group rounded-xl border border-slate-800 bg-slate-900/80 p-4 shadow-sm transition hover:-translate-y-1 hover:border-emerald-500/70 hover:bg-slate-900">
            <div className="mb-1 text-sm font-semibold text-slate-100">
              ٢. الموقع، الصورة، واللوحة
            </div>
            <p className="text-slate-300">
              إدخال المدينة والحي والعنوان التفصيلي، مع إمكانية استخدام موقعي
              الحالي، ثم رفع صورة للموقف وإدخال بيانات لوحة المركبة المعيقة
              والملاحظات الإضافية.
            </p>
          </div>

          <div className="group rounded-xl border border-slate-800 bg-slate-900/80 p-4 shadow-sm transition hover:-translate-y-1 hover:border-emerald-500/70 hover:bg-slate-900">
            <div className="mb-1 text-sm font-semibold text-slate-100">
              ٣. تحليل AI وملخص البلاغ
            </div>
            <p className="text-slate-300">
              يتم استدعاء خدمة حقيقية للتعرف على اللوحات، ثم عرض النتيجة مع
              الصورة في صفحة مراجعة الذكاء الاصطناعي، وبعدها توليد ملخص بلاغ
              منظم قبل الإرسال التجريبي للجهة المختصة.
            </p>
          </div>
        </section>

        {/* عن المنصة */}
        <section
          id="about"
          className="mt-2 space-y-2 text-xs text-slate-400 text-right"
        >
          <h2 className="text-sm font-semibold text-slate-200">
            عن منصة عوائق
          </h2>
          <p>
            هذه المنصة نموذج أولي لهكاثون، يدمج بين تجربة بلاغ حكومي رسمية
            وتقنيات حديثة مثل تحديد الموقع، تحليل الصور، والتعرّف على اللوحات،
            مع واجهة عربية متوافقة مع الهواتف الذكية وقابلة للتطوير مستقبلاً
            للتكامل مع المنصات الرسمية.
          </p>
        </section>
      </div>
    </main>
  );
}
