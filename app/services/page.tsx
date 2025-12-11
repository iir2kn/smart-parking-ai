import Link from "next/link";

export const metadata = {
  title: "الخدمات - البوابة الإلكترونية",
};

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full border border-slate-200 bg-slate-50" />
          <div className="leading-tight text-right">
            <div className="text-sm font-semibold text-slate-900">البوابة الإلكترونية</div>
            <div className="text-[12px] text-slate-500">خدمات الأفراد</div>
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-sm text-slate-700 md:flex">
          <Link className="hover:text-slate-900" href="/services">الرئيسية</Link>
          <Link className="hover:text-slate-900" href="/services/my">خدماتي</Link>
          <Link className="hover:text-slate-900" href="/report">نظام عوائق</Link>
          <Link className="hover:text-slate-900" href="/login">تسجيل الخروج</Link>
        </nav>
      </div>
    </header>
  );
}

function ServiceCard({
  title,
  subtitle,
  href,
}: {
  title: string;
  subtitle: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-md border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-300 hover:shadow"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="text-right">
          <div className="text-sm font-semibold text-slate-900">{title}</div>
          <div className="mt-1 text-[12px] text-slate-500">{subtitle}</div>
        </div>
        <div className="h-10 w-10 rounded-md border border-slate-200 bg-slate-50" />
      </div>
      <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
        دخول للخدمة
        <span className="transition group-hover:-translate-x-1">←</span>
      </div>
    </Link>
  );
}

export default function ServicesPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900">
      <Header />

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="rounded-md border border-slate-200 bg-white p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="text-right">
              <h1 className="text-lg font-semibold">الخدمات الإلكترونية</h1>
              <p className="mt-1 text-sm text-slate-600">
                اختر الخدمة المطلوبة، أو انتقل مباشرة إلى خدماتك المسجلة.
              </p>
            </div>

            <div className="flex w-full flex-col gap-2 md:w-[420px] md:flex-row">
              <input
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500"
                placeholder="اكتب هنا للبحث"
              />
              <button className="rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800">
                بحث
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/services"
              className="rounded-md border border-emerald-700 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800"
            >
              خدمات
            </Link>
            <Link
              href="/services/my"
              className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:border-emerald-300"
            >
              خدماتي
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <ServiceCard title="خدماتي" subtitle="الخدمات المرتبطة بالحساب" href="/services/my" />
          <ServiceCard title="الاستعلامات" subtitle="متابعة الطلبات والمعلومات" href="/services/my" />
          <ServiceCard title="المدفوعات" subtitle="سداد ومراجعة المدفوعات" href="/services/my" />
        </div>

        <div className="mt-8 rounded-md border border-slate-200 bg-white p-4">
          <div className="text-right text-sm font-semibold text-slate-900">خدمات أخرى</div>
          <div className="mt-3 grid gap-4 md:grid-cols-3">
            <ServiceCard title="خدمة عامة 1" subtitle="وصف مختصر" href="/services/my" />
            <ServiceCard title="خدمة عامة 2" subtitle="وصف مختصر" href="/services/my" />
            <ServiceCard title="خدمة عامة 3" subtitle="وصف مختصر" href="/services/my" />
          </div>
        </div>
      </section>
    </main>
  );
}
