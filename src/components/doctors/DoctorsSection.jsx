"use client";

import React, { useState, useMemo } from "react";
import { Award, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import DoctorCard from "./DoctorCard";
import { DOCTORS } from "@/data/veloraData";
import { useApp } from "@/context/AppContext";
import MotionReveal from "@/components/common/MotionReveal";

const SPECIALTY_FILTERS = [
  { id: "all", en: "All Doctors", ar: "جميع الأطباء" },
  { id: "dermatology", en: "Dermatology", ar: "الجلدية" },
  { id: "dentistry", en: "Dentistry", ar: "الأسنان" },
  { id: "cardiology", en: "Cardiology", ar: "القلب" },
  { id: "pediatrics", en: "Pediatrics", ar: "الأطفال" },
  { id: "plastic-surgery", en: "Cosmetic Surgery", ar: "جراحة التجميل" },
  { id: "orthopedics", en: "Orthopedics", ar: "العظام" },
  { id: "ophthalmology", en: "Ophthalmology", ar: "العيون" },
  { id: "obgyn", en: "Obstetrics and Gynecology", ar: "النساء والتوليد" },
  { id: "ent", en: "ENT", ar: "الأنف والأذن والحنجرة" },
  { id: "internal-medicine", en: "Internal Medicine", ar: "الباطنة" },
];

const ITEMS_PER_PAGE = 3;

export default function DoctorsSection({
  filteredDoctors,
  onViewProfile,
  onBookConsult,
  onViewAllPhysicians,
  activeFilterNotice,
  onResetFilter,
}) {
  const { tr, isAr } = useApp();
  const [activeSpecialty, setActiveSpecialty] = useState("all");
  const [currentPage, setCurrentPage] = useState(0);

  const baseDoctors = filteredDoctors || DOCTORS;

  const doctorsToDisplay = useMemo(() => {
    if (activeSpecialty === "all") return baseDoctors;
    return baseDoctors.filter((doc) => doc.departmentId === activeSpecialty);
  }, [baseDoctors, activeSpecialty]);

  const totalPages = Math.max(1, Math.ceil(doctorsToDisplay.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages - 1);
  const startIndex = safePage * ITEMS_PER_PAGE;
  const visibleDoctors = doctorsToDisplay.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleSpecialtyChange = (specId) => {
    setActiveSpecialty(specId);
    setCurrentPage(0);
  };

  const handleResetAll = () => {
    setActiveSpecialty("all");
    setCurrentPage(0);
    if (onResetFilter) onResetFilter();
  };

  const handlePrev = () => {
    setCurrentPage((prev) => Math.max(0, Math.min(prev, totalPages - 1) - 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => Math.min(totalPages - 1, Math.min(prev, totalPages - 1) + 1));
  };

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
              <span>
                {isAr
                  ? "عرض كافة الاستشاريين المعتمدين"
                  : "View all certified physicians"}
              </span>
              <ArrowRight
                className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${isAr ? "rotate-180 group-hover:-translate-x-1" : ""}`}
              />
            </button>
          </div>
        </MotionReveal>

        {/* Specialty Filter Bar */}
        <div
          role="tablist"
          aria-label={
            isAr ? "تصفية الأطباء حسب التخصص" : "Filter doctors by specialty"
          }
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap no-scrollbar"
        >
          {SPECIALTY_FILTERS.map((spec) => {
            const isActive = activeSpecialty === spec.id;
            return (
              <button
                key={spec.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSpecialtyChange(spec.id)}
                className={`shrink-0 px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-semibold border transition-all duration-150 cursor-pointer velora-btn-tactile ${
                  isActive
                    ? "bg-[#155d53] dark:bg-[#1b6b5f] text-white border-[#155d53] dark:border-[#1b6b5f] shadow-xs"
                    : "bg-white dark:bg-[#0f221c] text-[#3f4946] dark:text-[#a6c1b7] border-[#d8ebe1] dark:border-[#1e3c33] hover:border-[#155d53] dark:hover:border-[#52c2ae] hover:text-[#155d53] dark:hover:text-[#52c2ae]"
                }`}
              >
                {isAr ? spec.ar : spec.en}
              </button>
            );
          })}
        </div>

        {/* Active Filter Notice if search was used */}
        {activeFilterNotice && (
          <div className="mb-6 p-3 bg-white dark:bg-[#0f221c] rounded-xl border border-[#cce4d8] dark:border-[#1e3c33] flex items-center justify-between text-xs sm:text-sm text-[#155d53] dark:text-[#52c2ae]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />
              <span>{activeFilterNotice}</span>
            </div>
            <button
              onClick={handleResetAll}
              className="text-xs underline hover:text-[#104840] dark:hover:text-[#6ee7d2] font-medium cursor-pointer"
            >
              {tr.search.clearFilter}
            </button>
          </div>
        )}
        {/* Static Previous / Next Navigation Controls */}
        {totalPages > 1 && (
          <div className="my-8 flex items-center justify-between gap-4 border-t border-[#d8ebe1] dark:border-[#1e3c33] pt-5">
            <p className="text-xs sm:text-sm font-medium text-[#5b6864] dark:text-[#8ea99e]">
              {isAr
                ? `عرض ${startIndex + 1}–${Math.min(startIndex + ITEMS_PER_PAGE, doctorsToDisplay.length)} من ${doctorsToDisplay.length} طبيب`
                : `Showing ${startIndex + 1}–${Math.min(startIndex + ITEMS_PER_PAGE, doctorsToDisplay.length)} of ${doctorsToDisplay.length} doctors`}
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                disabled={safePage === 0}
                aria-label={isAr ? "السابق" : "Previous"}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#d8ebe1] dark:border-[#1e3c33] bg-white dark:bg-[#0f221c] text-xs sm:text-sm font-semibold text-[#111e1a] dark:text-[#eef7f3] hover:border-[#155d53] dark:hover:border-[#52c2ae] hover:text-[#155d53] dark:hover:text-[#52c2ae] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-[#d8ebe1] dark:disabled:hover:border-[#1e3c33] disabled:hover:text-[#111e1a] dark:disabled:hover:text-[#eef7f3] cursor-pointer"
              >
                {isAr ? (
                  <ChevronRight className="w-4 h-4" />
                ) : (
                  <ChevronLeft className="w-4 h-4" />
                )}
                <span>{isAr ? "السابق" : "Previous"}</span>
              </button>

              <span className="px-2.5 text-xs sm:text-sm font-semibold text-[#155d53] dark:text-[#52c2ae] tabular-nums">
                {safePage + 1} / {totalPages}
              </span>

              <button
                type="button"
                onClick={handleNext}
                disabled={safePage >= totalPages - 1}
                aria-label={isAr ? "التالي" : "Next"}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#d8ebe1] dark:border-[#1e3c33] bg-white dark:bg-[#0f221c] text-xs sm:text-sm font-semibold text-[#111e1a] dark:text-[#eef7f3] hover:border-[#155d53] dark:hover:border-[#52c2ae] hover:text-[#155d53] dark:hover:text-[#52c2ae] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-[#d8ebe1] dark:disabled:hover:border-[#1e3c33] disabled:hover:text-[#111e1a] dark:disabled:hover:text-[#eef7f3] cursor-pointer"
              >
                <span>{isAr ? "التالي" : "Next"}</span>
                {isAr ? (
                  <ChevronLeft className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
            </div>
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
              onClick={handleResetAll}
              className="px-5 py-2.5 rounded-xl bg-[#155d53] hover:bg-[#104840] dark:bg-[#1b6b5f] dark:hover:bg-[#14544a] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              {tr.search.clearFilter}
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {visibleDoctors.map((doc) => (
                <div key={doc.id} className="h-full">
                  <DoctorCard
                    doctor={doc}
                    onViewProfile={onViewProfile}
                    onBookConsult={onBookConsult}
                  />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
