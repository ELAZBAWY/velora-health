"use client";

import React from "react";
import { Lock, Sun, Moon } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function TopBar({ onOpenPortal }) {
  const { lang, setLang, isAr, isDark, toggleTheme, tr } = useApp();

  return (
    <div className="w-full bg-[#f0faf5] dark:bg-[#11241f] border-b border-[#e2ede7] dark:border-[#1e3c33] text-xs text-[#3f4946] dark:text-[#a6c1b7] py-1.5 px-4 sm:px-6 lg:px-12 select-none transition-colors">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-1.5">
        {/* Left: 24/7 Urgent Care */}
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          <span className="font-medium text-[#2d3a36] dark:text-[#cce2d9]">
            {tr.common.urgentTriage}{" "}
            <a
              href="tel:19820"
              className="font-bold text-[#155d53] dark:text-[#52c2ae] hover:underline inline-flex items-center gap-1"
            >
              19820
            </a>{" "}
            <span className="text-[#6d7b76] dark:text-[#8aa59b]">
              {tr.common.cairoGiza}
            </span>
          </span>
        </div>

        {/* Right: Patient Portal, Theme Toggle & Language Selector */}
        <div className="flex items-center gap-3 text-[#4c5b56] dark:text-[#a6c1b7]">
          {/* Patient Portal */}
          <button
            type="button"
            onClick={onOpenPortal}
            className="flex items-center gap-1.5 hover:text-[#155d53] dark:hover:text-[#52c2ae] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#155d53] rounded px-1 cursor-pointer"
          >
            <Lock className="w-3 h-3 text-[#155d53] dark:text-[#52c2ae]" />
            <span>{tr.common.patientPortal}</span>
          </button>

          <span className="text-[#cfded7] dark:text-[#2a4d42]" aria-hidden="true">
            |
          </span>

          {/* Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? tr.common.lightMode : tr.common.darkMode}
            className="p-1 rounded hover:bg-[#e2f1ea] dark:hover:bg-[#1a3830] text-[#3f4946] dark:text-[#a6c1b7] transition-colors cursor-pointer"
          >
            {isDark ? (
              <Sun className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-[#155d53]" />
            )}
          </button>

          <span className="text-[#cfded7] dark:text-[#2a4d42]" aria-hidden="true">
            |
          </span>

          {/* Language Selector */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`transition-colors font-medium cursor-pointer ${
                lang === "en"
                  ? "text-[#155d53] dark:text-[#52c2ae] font-bold"
                  : "hover:text-[#155d53] dark:hover:text-[#52c2ae]"
              }`}
            >
              English
            </button>
            <span className="text-[#cfded7] dark:text-[#2a4d42]" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={() => setLang("ar")}
              dir="rtl"
              className={`font-sans transition-colors cursor-pointer ${
                lang === "ar"
                  ? "text-[#155d53] dark:text-[#52c2ae] font-bold"
                  : "hover:text-[#155d53] dark:hover:text-[#52c2ae]"
              }`}
            >
              العربية
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
