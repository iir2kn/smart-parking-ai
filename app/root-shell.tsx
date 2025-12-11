"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";
type Lang = "ar" | "en";

export default function RootShell({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [lang, setLang] = useState<Lang>("ar");

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("theme") as Theme | null;
    const preferredTheme =
      storedTheme ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");

    setTheme(preferredTheme);
    document.documentElement.classList.toggle("dark", preferredTheme === "dark");

    const storedLang = window.localStorage.getItem("lang") as Lang | null;
    const initialLang = storedLang ?? "ar";
    setLang(initialLang);
    document.documentElement.setAttribute("lang", initialLang);
    document.documentElement.setAttribute(
      "dir",
      initialLang === "en" ? "ltr" : "rtl"
    );
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem("lang", lang);
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "en" ? "ltr" : "rtl");
  }, [lang]);

  return (
    <>
      <div className="fixed bottom-4 left-4 z-50 flex gap-2 text-xs">
        <button
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="rounded-full border border-slate-400/60 bg-white/90 px-3 py-1 text-slate-800 shadow-sm backdrop-blur dark:bg-slate-800 dark:text-slate-100"
        >
          {theme === "light" ? "الوضع الليلي" : "الوضع الصباحي"}
        </button>
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value as Lang)}
          className="rounded-full border border-slate-400/60 bg-white/90 px-2 py-1 text-slate-800 shadow-sm backdrop-blur dark:bg-slate-800 dark:text-slate-100"
        >
          <option value="ar">العربية</option>
          <option value="en">English</option>
        </select>
      </div>

      {children}
    </>
  );
}
