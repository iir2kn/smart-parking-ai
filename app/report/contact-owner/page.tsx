"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type LogItem = {
  time: string;
  type: "sms" | "call";
  message: string;
};

export default function ContactOwnerPage() {
  const router = useRouter();
  const [secondsLeft, setSecondsLeft] = useState(600); 
  const [status, setStatus] = useState<"calling" | "no_answer" | "resolved">("calling");
  const [logs, setLogs] = useState<LogItem[]>([]);

  useEffect(() => {
    
    const now = new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" });
    setLogs([
      {
        time: now,
        type: "sms",
        message: "تم إرسال رسالة نصية لصاحب السيارة تحتوي رابط لتأكيد تحريك المركبة.",
      },
      {
        time: now,
        type: "call",
        message: "تم بدء اتصال آلي لإشعار صاحب السيارة بوجود عائق على الموقف.",
      },
    ]);
  }, []);

  useEffect(() => {
    if (secondsLeft <= 0 && status === "calling") {
      setStatus("no_answer");
      const now = new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" });
      setLogs((prev) => [
        ...prev,
        {
          time: now,
          type: "sms",
          message: "انتهاء المهلة بدون استجابة، تم تجهيز البلاغ للتصعيد للجهة المختصة.",
        },
      ]);
      return;
    }

    if (status !== "calling") return;

    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft, status]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  const handleOwnerResolved = () => {
    setStatus("resolved");
    const now = new Date().toLocaleTimeString("ar-SA", { hour: "2-digit", minute: "2-digit" });
    setLogs((prev) => [
      ...prev,
      {
        time: now,
        type: "sms",
        message: "صاحب السيارة أكّد عبر الرابط أنه حرك المركبة، تم إغلاق البلاغ.",
      },
    ]);
  };

  const handleEscalate = () => {
    
    router.push("/report/summary");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <header className="border-b border-slate-800 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-400">منصة عوائق</span>
          <span className="text-xs bg-sky-600/10 text-sky-400 px-3 py-1 rounded-full border border-sky-500/40">
            مرحلة التواصل مع صاحب السيارة
          </span>
        </div>
        <div className="text-xs text-slate-400">الخطوة ٥ من ٦</div>
      </header>

      <main className="flex-1 px-8 py-10 flex flex-col lg:flex-row gap-8">
       
        <div className="flex-1 bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h1 className="text-2xl font-semibold mb-2 text-center">التواصل مع صاحب السيارة</h1>

          {status === "calling" && (
            <>
              <p className="text-sm text-slate-300 text-center">
                يتم الآن إرسال تنبيه لصاحب السيارة (رسالة نصية + اتصال آلي) مع مهلة 10 دقائق لتحريك المركبة.
              </p>
              <div className="text-center text-4xl font-mono mt-4">
                {minutes.toString().padStart(2, "0")}:
                {seconds.toString().padStart(2, "0")}
              </div>
              <p className="text-xs text-slate-500 text-center mt-2">              </p>
              <div className="flex justify-center gap-3 mt-4">
                <button
                  onClick={handleOwnerResolved}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-sm"
                >
                  تم حل المشكلة (صاحب السيارة استجاب)
                </button>
              </div>
            </>
          )}

          {status === "resolved" && (
            <>
              <p className="text-sm text-emerald-300 text-center">
                تم تأكيد تحريك المركبة من قِبل صاحب السيارة، لن يتم تصعيد البلاغ.
              </p>
              <div className="flex justify-center mt-4 gap-3">
                <button
                  onClick={() => router.push("/")}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-sm"
                >
                  إنهاء البلاغ
                </button>
              </div>
            </>
          )}

          {status === "no_answer" && (
            <>
              <p className="text-sm text-amber-300 text-center">
                انتهت المهلة ولم يتم تسجيل استجابة من صاحب السيارة.
              </p>
              <p className="text-xs text-slate-400 text-center">
                يمكنك الآن تصعيد البلاغ للجهة المختصة مع إرفاق صورة الموقف وبيانات السيارة.
              </p>
              <div className="flex justify-center gap-3 mt-4">
                <button
                  onClick={handleEscalate}
                  className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-sm"
                >
                  تصعيد البلاغ للجهة المختصة
                </button>
                <button
                  onClick={() => router.push("/")}
                  className="px-4 py-2 rounded-xl border border-slate-600 text-sm"
                >
                  إلغاء
                </button>
              </div>
            </>
          )}
        </div>

       
        <div className="w-full lg:w-[360px] bg-slate-900/50 border border-slate-800 rounded-2xl p-6 space-y-3">
          <h2 className="text-lg font-semibold mb-2">سجل التنبيهات المرسلة</h2>
          <div className="text-xs text-slate-400 mb-2">
            هذا السجل يوضّح الرسائل والاتصالات التي ينفّذها النظام تلقائيًا لصاحب السيارة.
          </div>
          <div className="space-y-2 max-h-80 overflow-y-auto custom-scroll">
            {logs.map((log, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-700/60 bg-slate-950/60 px-3 py-2 text-xs flex gap-2"
              >
                <div className="mt-0.5 text-slate-500 w-10">{log.time}</div>
                <div className="flex-1">
                  <div className="text-[10px] text-slate-500 mb-0.5">
                    {log.type === "sms" ? "رسالة نصية" : "اتصال آلي"}
                  </div>
                  <div className="text-slate-200">{log.message}</div>
                </div>
              </div>
            ))}

            {logs.length === 0 && (
              <div className="text-xs text-slate-500">لا توجد رسائل مسجّلة بعد.</div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
