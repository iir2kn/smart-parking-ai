"use client";

import { useState } from "react";
import Link from "next/link";

type Coords = {
  lat: number;
  lon: number;
} | null;

const cities: {
  value: string;
  label: string;
  districts: { value: string; label: string }[];
}[] = [
  {
    value: "madinah",
    label: "المدينة المنورة",
    districts: [
      { value: "aldifa", label: "حي الدفاع" },
      { value: "alharam", label: "المنطقة المركزية" },
      { value: "alsalam", label: "حي السلام" },
    ],
  },
  {
    value: "riyadh",
    label: "الرياض",
    districts: [
      { value: "alnargis", label: "حي النرجس" },
      { value: "almalaz", label: "حي الملز" },
      { value: "alqirawan", label: "حي القيروان" },
    ],
  },
  {
    value: "jeddah",
    label: "جدة",
    districts: [
      { value: "alhamra", label: "حي الحمراء" },
      { value: "alsafa", label: "حي الصفا" },
    ],
  },
];

export default function ReportLocationPage() {
  const [hint, setHint] = useState("لم يتم استخدام الموقع الحالي بعد.");
  const [coords, setCoords] = useState<Coords>(null);

  const [city, setCity] = useState<string>("");
  const [district, setDistrict] = useState<string>("");

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setHint("المتصفّح لا يدعم تحديد الموقع الجغرافي.");
      return;
    }

    setHint("جاري الحصول على موقعك الحالي...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCoords({ lat: latitude, lon: longitude });
        setHint("تم التقاط الموقع بنجاح (إحداثيات مسجّلة تجريبياً).");
      },
      () => {
        setHint("تعذّر الحصول على الموقع. يُرجى السماح بالوصول إلى الموقع.");
      }
    );
  };

  const selectedCity = cities.find((c) => c.value === city);

  return (
    <section className="space-y-6 rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
        تحديد موقع العائق
      </h1>

      <p className="text-sm md:text-base leading-relaxed text-slate-700 dark:text-slate-200">
        أدخل موقع الموقف الذي يوجد فيه العوائق. يمكن لاحقاً ربط هذه الصفحة
        بنظام خرائط لتحديد الموقع بدقة أعلى.
      </p>

      <div className="grid gap-4 md:grid-cols-[2fr,3fr]">
        <div className="space-y-3">
          <label className="text-sm font-medium text-slate-800 dark:text-slate-100">
            العنوان التفصيلي
          </label>
          <textarea
            rows={4}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600 dark:bg-slate-800 dark:text-slate-50"
            placeholder="مثال: المدينة المنورة، حي الدفاع، المواقف المقابلة للبوابة الجنوبية."
          />

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                المدينة
              </label>
              <select
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  setDistrict("");
                }}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600 dark:bg-slate-800 dark:text-slate-50"
              >
                <option value="">اختر المدينة</option>
                {cities.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                الحي
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                disabled={!selectedCity}
                className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 disabled:bg-slate-100 disabled:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600 dark:bg-slate-800 dark:text-slate-50"
              >
                <option value="">
                  {selectedCity ? "اختر الحي" : "اختر المدينة أولاً"}
                </option>
                {selectedCity?.districts.map((d) => (
                  <option key={d.value} value={d.value}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="h-44 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3 text-xs leading-relaxed text-slate-500 dark:bg-slate-800 dark:text-slate-300">
            سيتم هنا مستقبلاً دمج خريطة تفاعلية لتحديد الموقع بدقة
            (باستخدام الموقع الحالي أو اختيار نقطة على الخريطة).
          </div>

          <button
            type="button"
            onClick={handleUseMyLocation}
            className="w-full rounded-lg border border-emerald-600 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-700 dark:text-white dark:hover:bg-emerald-600"
          >
            استخدام موقعي الحالي
          </button>

          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {hint}
            {coords && (
              <>
                {" "}
                — خط العرض: {coords.lat.toFixed(5)} ، خط الطول:{" "}
                {coords.lon.toFixed(5)}
              </>
            )}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <Link
          href="/report"
          className="rounded-full border border-slate-300 px-5 py-2 text-sm text-slate-700 hover:border-slate-400 hover:text-slate-900 dark:border-slate-600 dark:text-slate-200 dark:hover:border-slate-400"
        >
          رجوع
        </Link>

        <span>الخطوة ٢ من ٥</span>

        <Link
          href="/report/details"
          className="rounded-full bg-emerald-700 px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-800"
        >
          التالي: تفاصيل المركبة
        </Link>
      </div>
    </section>
  );
}
