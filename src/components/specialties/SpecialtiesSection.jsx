"use client";

import React from "react";
import {
  Heart,
  Sparkles,
  Baby,
  Smile,
  Activity,
  ArrowRight,
  TrendingUp,
  Stethoscope,
} from "lucide-react";
import { SPECIALTIES } from "@/data/veloraData";
import { useApp } from "@/context/AppContext";
import { AR_SPECIALTIES } from "@/lib/localeHelpers";
import MotionReveal from "@/components/common/MotionReveal";

export default function SpecialtiesSection({ onSelectSpecialty, onExploreAll }) {
  const { tr, isAr } = useApp();

  const getSpecialtyIcon = (iconName) => {
    switch (iconName) {
      case "Heart":
        return <Heart className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      case "Sparkles":
        return <Sparkles className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      case "Baby":
        return <Baby className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      case "Smile":
        return <Smile className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      case "Activity":
        return <Activity className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      default:
        return <Activity className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
    }
  };

  return (
    <section id="specialties" className="pt-4 pb-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <MotionReveal delay={40}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] dark:bg-[#142e26] border border-[#c4e3d3] dark:border-[#224d40] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] tracking-wider uppercase mb-3">
                <Stethoscope className="w-3 h-3 text-[#155d53] dark:text-[#52c2ae]" />
                <span>{tr.specialties.badge}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#111e1a] dark:text-white tracking-tight leading-snug">
                {tr.specialties.title}
              </h2>
              <p className="text-sm sm:text-base text-[#3f4946] dark:text-[#a6c1b7] mt-2 max-w-2xl leading-relaxed">
                {tr.specialties.subtitle}
              </p>
            </div>

            <button
              onClick={onExploreAll}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#155d53] dark:text-[#52c2ae] hover:text-[#104840] dark:hover:text-[#6ee7d2] transition-colors group shrink-0 self-start md:self-end pb-1 cursor-pointer velora-btn-tactile"
            >
              <span>{isAr ? "عرض كافة الأقسام الطبية (18 قسماً)" : "View all 18 medical departments"}</span>
              <ArrowRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${isAr ? "rotate-180 group-hover:-translate-x-1" : ""}`} />
            </button>
          </div>
        </MotionReveal>

        {/* 6-Card Grid: 5 Specialties + 1 Patient Outcomes Panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SPECIALTIES.map((spec, idx) => {
            const localized = isAr && AR_SPECIALTIES[spec.id] ? AR_SPECIALTIES[spec.id] : null;
            const displayName = localized?.name || spec.name;
            const displayDesc = localized?.description || spec.description;
            const displayBadge = localized?.badge || spec.badge;

            return (
              <MotionReveal key={spec.id} delay={idx * 45} className="h-full">
                <div
                  className={`relative h-full bg-white dark:bg-[#0f221c] rounded-2xl p-6 sm:p-7 border transition-all duration-200 flex flex-col justify-between group hover:shadow-md velora-card-lift ${
                    spec.isInnovationCenter
                      ? "border-[#d9a67b]/50 dark:border-[#8c5528]/60 ring-1 ring-[#d9a67b]/20 hover:border-[#d9a67b]"
                      : "border-[#e2ece6] dark:border-[#1e3c33] hover:border-[#b8d5c8] dark:hover:border-[#2a5446]"
                  }`}
                >
                  {/* Innovation Badge for Dermatology & Laser if present */}
                  {displayBadge && (
                    <div className="absolute -top-3 left-6 sm:left-7 rtl:left-auto rtl:right-6 rtl:sm:right-7">
                      <span className="inline-flex items-center gap-1 bg-[#fff2e4] dark:bg-[#261f14] text-[#8c5528] dark:text-[#e09f6e] border border-[#f5d5b8] dark:border-[#4a3420] text-[11px] font-semibold px-2.5 py-0.5 rounded-full shadow-2xs">
                        ★ {displayBadge}
                      </span>
                    </div>
                  )}

                  <div>
                    {/* Header row: Icon & Specialist Count */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#e4f3ec] dark:bg-[#142e26] flex items-center justify-center shrink-0 group-hover:bg-[#d5eae0] dark:group-hover:bg-[#1b3d33] transition-colors">
                        {getSpecialtyIcon(spec.icon)}
                      </div>

                      <span className="text-[11px] font-medium text-[#496459] dark:text-[#52c2ae] bg-[#eef7f3] dark:bg-[#142e26] border border-[#d8ebe1] dark:border-[#1e3c33] px-2.5 py-1 rounded-full">
                        {spec.specialistsCount} {tr.specialties.specialistsCount}
                      </span>
                    </div>

                    {/* Name */}
                    <h3 className="text-lg font-bold text-[#111e1a] dark:text-[#eef7f3] mb-2 group-hover:text-[#155d53] dark:group-hover:text-[#52c2ae] transition-colors">
                      {displayName}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-[13px] text-[#5b6864] dark:text-[#8ea99e] leading-relaxed mb-6">
                      {displayDesc}
                    </p>
                  </div>

                  {/* Action Link */}
                  <button
                    onClick={() => onSelectSpecialty(spec)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] hover:text-[#104840] dark:hover:text-[#6ee7d2] transition-colors pt-2 border-t border-[#f0f5f2] dark:border-[#19352c] group/link cursor-pointer velora-btn-tactile"
                  >
                    <span>{isAr ? "استكشف القسم الطبي" : "Explore Department"}</span>
                    <ArrowRight className={`w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1 ${isAr ? "rotate-180 group-hover/link:-translate-x-1" : ""}`} />
                  </button>
                </div>
              </MotionReveal>
            );
          })}

          {/* 6th Card: Patient Outcomes Statistics Panel */}
          <MotionReveal delay={250} className="h-full">
            <div className="h-full bg-[#daf0e5] dark:bg-[#132d25] rounded-2xl p-6 sm:p-7 border border-[#c4e3d3] dark:border-[#1f4a3d] flex flex-col justify-between velora-card-lift">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wider">
                    {isAr ? "مؤشرات النتائج الإكلينيكية" : "PATIENT OUTCOMES"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#155d53] dark:text-[#52c2ae] bg-[#cbe9dc] dark:bg-[#1c3f34] px-2 py-0.5 rounded-full">
                    <TrendingUp className="w-3 h-3 text-[#155d53] dark:text-[#52c2ae]" />
                    <span>{isAr ? "هيئة استشارية موثقة" : "Verified Board"}</span>
                  </span>
                </div>

                <div className="mt-2">
                  <div className="text-3xl sm:text-4xl font-bold text-[#111e1a] dark:text-white tracking-tight">
                    99.2%
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-[#2d3a36] dark:text-[#cce2d9] mt-0.5">
                    {isAr ? "نسبة دقة التشخيص الإكلينيكي" : "diagnostic accuracy"}
                  </div>
                </div>
              </div>

              {/* Sparkline / ECG upward graph */}
              <div className="mt-6 pt-4 border-t border-[#c5e4d5] dark:border-[#1f4a3d]">
                <div className="h-14 w-full relative flex items-center">
                  <svg
                    viewBox="0 0 280 60"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full overflow-visible"
                    aria-label="Diagnostic accuracy trendline showing steady clinical improvement"
                  >
                    <path
                      d="M0 45 C 35 44, 55 46, 85 36 C 115 26, 145 38, 175 22 C 205 10, 240 18, 280 8"
                      stroke="#155d53"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="dark:stroke-[#52c2ae]"
                    />
                    <circle cx="280" cy="8" r="4" fill="#155d53" className="dark:fill-[#52c2ae]" />
                    <circle cx="280" cy="8" r="7" fill="#155d53" opacity="0.2" className="dark:fill-[#52c2ae]" />
                  </svg>
                </div>
                <p className="text-[11px] text-[#5b6864] dark:text-[#8ea99e] mt-2">
                  {isAr
                    ? "ضمن أكثر من 24,000 فحص تشخيصي وإكلينيكي موثق بالقاهرة والجيزة."
                    : "Across 24,000+ clinical and imaging diagnostic evaluations in Cairo & Giza."}
                </p>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
