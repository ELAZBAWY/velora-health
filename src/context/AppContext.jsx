"use client";

import React, { createContext, useContext, useState, useEffect, useTransition } from "react";
import { TRANSLATIONS } from "@/data/translations";

const AppContext = createContext({
  lang: "en",
  isAr: false,
  dir: "ltr",
  setLang: () => {},
  theme: "light",
  isDark: false,
  toggleTheme: () => {},
  setTheme: () => {},
  t: (path, fallback) => fallback || path,
  tr: TRANSLATIONS.en,
});

export function AppProvider({ children }) {
  const [lang, setLangState] = useState("en");
  const [theme, setThemeState] = useState("light");
  const [, startTransition] = useTransition();

  // Read saved preferences on mount without blocking SSR hydration
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("velora_lang");
      const savedTheme = localStorage.getItem("velora_theme");

      if (savedLang === "ar" || savedLang === "en") {
        document.documentElement.lang = savedLang;
        document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";
      }

      if (savedTheme === "dark") {
        document.documentElement.classList.add("dark");
      } else if (savedTheme === "light") {
        document.documentElement.classList.remove("dark");
      }

      if (savedLang || savedTheme) {
        requestAnimationFrame(() => {
          if (savedLang === "ar" || savedLang === "en") {
            setLangState(savedLang);
          }
          if (savedTheme === "dark" || savedTheme === "light") {
            setThemeState(savedTheme);
          }
        });
      }
    } catch {
      // LocalStorage unavailable in sandbox or disabled
    }
  }, []);

  const setLang = (newLang) => {
    if (newLang !== "en" && newLang !== "ar") return;
    startTransition(() => {
      setLangState(newLang);
    });
    try {
      localStorage.setItem("velora_lang", newLang);
      document.documentElement.lang = newLang;
      document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr";
    } catch {
      // ignore
    }
  };

  const setTheme = (newTheme) => {
    if (newTheme !== "light" && newTheme !== "dark") return;
    startTransition(() => {
      setThemeState(newTheme);
    });
    try {
      localStorage.setItem("velora_theme", newTheme);
      if (newTheme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    } catch {
      // ignore
    }
  };

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  };

  const isAr = lang === "ar";
  const isDark = theme === "dark";
  const dir = isAr ? "rtl" : "ltr";
  const tr = TRANSLATIONS[lang] || TRANSLATIONS.en;

  // Safe nested translation getter: t("booking.confirmAndBook")
  const t = (path, fallback) => {
    if (!path) return fallback || "";
    const parts = path.split(".");
    let current = tr;
    for (const p of parts) {
      if (current && typeof current === "object" && p in current) {
        current = current[p];
      } else {
        // Fallback to English if missing in target language
        let enCurrent = TRANSLATIONS.en;
        for (const ep of parts) {
          if (enCurrent && typeof enCurrent === "object" && ep in enCurrent) {
            enCurrent = enCurrent[ep];
          } else {
            return fallback || path;
          }
        }
        return enCurrent || fallback || path;
      }
    }
    return typeof current === "string" ? current : fallback || path;
  };

  const value = {
    lang,
    isAr,
    dir,
    setLang,
    theme,
    isDark,
    toggleTheme,
    setTheme,
    t,
    tr,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}

export function useLanguage() {
  const { lang, isAr, dir, setLang, t, tr } = useContext(AppContext);
  return { lang, isAr, dir, setLang, t, tr };
}

export function useTheme() {
  const { theme, isDark, toggleTheme, setTheme } = useContext(AppContext);
  return { theme, isDark, toggleTheme, setTheme };
}
