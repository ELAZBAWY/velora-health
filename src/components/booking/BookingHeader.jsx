"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function BookingHeader() {
  const { tr, isAr } = useApp();

  return (
    <div className="pt-6 pb-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] dark:bg-[#142e26] border border-[#c4e3d3] dark:border-[#224d40] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] tracking-wide mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae]" />
            <span>{isAr ? "جدول استشاري معتمد ومباشر" : "Verified Specialist Schedule"}</span>
          </div>

          {/* Heading */}
          <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#111e1a] dark:text-white tracking-tight leading-tight">
            {tr.booking.pageTitle}
          </h1>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-[#4d5e57] dark:text-[#94aca2] mt-1.5 max-w-2xl leading-relaxed">
            {tr.booking.pageSubtitle}
          </p>
        </div>

        {/* Right time indicator */}
        <div className="self-start md:self-end flex items-center gap-1.5 text-xs font-medium text-[#496459] dark:text-[#52c2ae] bg-[#eef7f3] dark:bg-[#142e26] border border-[#d8ebe1] dark:border-[#1e3c33] px-3 py-1.5 rounded-full">
          <span className="text-[#155d53] dark:text-[#52c2ae]">✦</span>
          <span>
            {isAr ? "متوسط وقت إتمام الحجز: " : "Avg. completion time: "}
            <strong className="text-[#111e1a] dark:text-white">
              {isAr ? "أقل من دقيقتين" : "under 2 minutes"}
            </strong>
          </span>
        </div>
      </div>
    </div>
  );
}
