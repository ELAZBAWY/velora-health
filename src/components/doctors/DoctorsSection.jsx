"use client";

import React from "react";
import { Award, ArrowRight, CheckCircle2 } from "lucide-react";
import DoctorCard from "./DoctorCard";
import { DOCTORS } from "@/data/veloraData";
import { useApp } from "@/context/AppContext";
import MotionReveal from "@/components/common/MotionReveal";

export default function DoctorsSection({
  filteredDoctors,
  onViewProfile,
  onBookConsult,
  onViewAllPhysicians,
  activeFilterNotice,
  onResetFilter,
}) {
  const { tr, isAr } = useApp();
  const doctorsToDisplay = filteredDoctors || DOCTORS;

  return (
    <section id="doctors" className="pt-4 pb-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <MotionReveal delay={40}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] dark:bg-[#142e26] border border-[#c4e3d3] dark:border-[#224d40] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] tracking-wider uppercase mb-3">
                <Award className="w-3 h-3 text-[#155d53] dark:text-[#52c2ae]" />
                <span>{tr.doctors.badge}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#111e1a] dark:text-white tracking-tight leading-snug">
                {tr.doctors.title}
              </h2>
              <p className="text-sm sm:text-base text-[#3f4946] dark:text-[#a6c1b7] mt-2 max-w-2xl leading-relaxed">
                {tr.doctors.subtitle}
              </p>
            </div>

            <button
              onClick={onViewAllPhysicians}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#155d53] dark:text-[#52c2ae] hover:text-[#104840] dark:hover:text-[#6ee7d2] transition-colors group shrink-0 self-start md:self-end pb-1 cursor-pointer velora-btn-tactile"
            >
              <span>{isAr ? "عرض كافة الاستشاريين المعتمدين" : "View all certified physicians"}</span>
              <ArrowRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${isAr ? "rotate-180 group-hover:-translate-x-1" : ""}`} />
            </button>
          </div>
        </MotionReveal>

        {/* Active Filter Notice if search was used */}
        {activeFilterNotice && (
          <div className="mb-6 p-3 bg-white dark:bg-[#0f221c] rounded-xl border border-[#cce4d8] dark:border-[#1e3c33] flex items-center justify-between text-xs sm:text-sm text-[#155d53] dark:text-[#52c2ae]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />
              <span>{activeFilterNotice}</span>
            </div>
            <button
              onClick={onResetFilter}
              className="text-xs underline hover:text-[#104840] dark:hover:text-[#6ee7d2] font-medium cursor-pointer"
            >
              {tr.search.clearFilter}
            </button>
          </div>
        )}

        {/* Doctor Cards Grid or Empty State */}
        {doctorsToDisplay.length === 0 ? (
          <div className="bg-white dark:bg-[#0f221c] rounded-2xl p-8 sm:p-12 border border-[#d8ebe1] dark:border-[#1e3c33] text-center max-w-lg mx-auto shadow-2xs">
            <div className="w-12 h-12 rounded-full bg-[#f0faf5] dark:bg-[#142e26] text-[#155d53] dark:text-[#52c2ae] flex items-center justify-center mx-auto mb-3.5">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#111e1a] dark:text-white mb-1.5">
              {tr.search.noResults}
            </h3>
            <p className="text-xs text-[#5b6864] dark:text-[#8ea99e] mb-5 leading-relaxed">
              {tr.search.resetSearch}
            </p>
            <button
              onClick={onResetFilter}
              className="px-5 py-2.5 rounded-xl bg-[#155d53] hover:bg-[#104840] dark:bg-[#1b6b5f] dark:hover:bg-[#14544a] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              {tr.search.clearFilter}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {doctorsToDisplay.map((doc, idx) => (
              <MotionReveal key={doc.id} delay={idx * 45} className="h-full">
                <DoctorCard
                  doctor={doc}
                  onViewProfile={onViewProfile}
                  onBookConsult={onBookConsult}
                />
              </MotionReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
