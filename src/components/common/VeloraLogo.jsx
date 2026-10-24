import React from "react";

export default function VeloraLogo({ className = "", isDark = false }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Emblem */}
      <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-[#155d53] text-white shadow-sm overflow-hidden shrink-0">
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          aria-hidden="true"
        >
          {/* Subtle leaf contour */}
          <path
            d="M6 16C6 10.4772 10.4772 6 16 6C21.5228 6 26 10.4772 26 16C26 21.5228 21.5228 26 16 26C10.4772 26 6 21.5228 6 16Z"
            fill="#124e45"
          />
          {/* Medical cross with rounded ends */}
          <path
            d="M16 10V22M10 16H22"
            stroke="#ffffff"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Subtle soft botanical accent dot */}
          <circle cx="21" cy="11" r="1.5" fill="#acf0e0" />
        </svg>
      </div>

      {/* Wordmark */}
      <div className="flex items-baseline tracking-tight">
        <span
          className={`font-sans font-bold text-lg tracking-wider ${
            isDark ? "text-white" : "text-[#111e1a] dark:text-white"
          }`}
        >
          VELORA
        </span>
        <span
          className={`font-sans font-normal text-lg ml-1.5 rtl:ml-0 rtl:mr-1.5 ${
            isDark ? "text-[#b8d5c8]" : "text-[#185a50] dark:text-[#52c2ae]"
          }`}
        >
          Health
        </span>
      </div>
    </div>
  );
}
