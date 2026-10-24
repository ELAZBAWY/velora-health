"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function Breadcrumb({ doctorName, department }) {
  const { isAr } = useApp();

  return (
    <nav
      aria-label="Breadcrumb"
      className="w-full bg-[#eefdf6] dark:bg-[#0c1a15] border-b border-[#e2ede7] dark:border-[#1e3c33] py-2.5 px-4 sm:px-6 lg:px-12 text-xs text-[#5b6864] dark:text-[#a3b8b0] transition-colors"
    >
      <div className="max-w-7xl mx-auto flex items-center gap-1.5 flex-wrap">
        <Link
          href="/"
          className="flex items-center gap-1 hover:text-[#155d53] dark:hover:text-[#52c2ae] transition-colors"
        >
          <Home className="w-3.5 h-3.5" />
          <span>{isAr ? "الرئيسية" : "Home"}</span>
        </Link>

        <ChevronRight className="w-3 h-3 text-[#9ab3a7] rtl:rotate-180 shrink-0" aria-hidden="true" />

        <Link
          href="/#specialties"
          className="hover:text-[#155d53] dark:hover:text-[#52c2ae] transition-colors"
        >
          {isAr ? "التخصصات السريرية" : "Specialties"}
        </Link>

        <ChevronRight className="w-3 h-3 text-[#9ab3a7] rtl:rotate-180 shrink-0" aria-hidden="true" />

        <Link
          href="/#specialties"
          className="hover:text-[#155d53] dark:hover:text-[#52c2ae] transition-colors truncate max-w-[200px]"
        >
          {department || (isAr ? "التخصص السريري" : "Clinical Specialty")}
        </Link>

        <ChevronRight className="w-3 h-3 text-[#9ab3a7] rtl:rotate-180 shrink-0" aria-hidden="true" />

        <span className="font-semibold text-[#155d53] dark:text-[#52c2ae] truncate max-w-[240px]">
          {doctorName || "Doctor Profile"}
        </span>
      </div>
    </nav>
  );
}
