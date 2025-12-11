import Link from "next/link";

export const metadata = {
  title: "خدماتي - البوابة الإلكترونية",
};

function Item({
  title,
  desc,
  href,
}: {
  title: string;
  desc: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-start justify-between gap-3 rounded-md border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-300 hover:shadow"
    >
      <div className="text-right">
        <div className="text-sm font-semibold text-slate-900">{title}</div>
        <div className="mt-1 text-[12px] text-slate-500">{desc}</div>
      </div>
      <div className="h-10 w-10 rounded-md border border-slate-200 bg-slate-50" />
    </Link>
  );
}

export default function MyServicesPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="text-right">
            <div className="text-sm font-semibold">خدماتي</div>
            <div className="text-[12px] text-slate-500">إدارة الخدمات المرتبطة بالحساب</div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/services"
              className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:border-emerald-300"
            >
              رجوع للخدمات
            </Link>
            <Link
              href="/login"
              className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:border-emerald-300"
            >
              تسجيل الخروج
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="rounded-md border border-slate-200 bg-white p-4">
          <div className="text-right">
            <h1 className="text-lg font-semibold">القائمة</h1>
            <p className="mt-1 text-sm text-slate-600">اختر خدمة من الخدمات المسجلة.</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Item
            title="نظام عوائق"
            desc="الدخول إلى مسار البلاغات وإدارة العوائق"
            href="/report"
          />
          <Item title="استعلاماتي" desc="متابعة الطلبات" href="/services" />
        </div>
      </section>
    </main>
  );
}
