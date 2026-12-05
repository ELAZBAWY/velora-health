"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Building2,
  Calendar,
  Search,
  ChevronDown,
  RotateCcw,
  Stethoscope,
  Video,
  Check,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { CLINIC_LOCATIONS } from "@/data/veloraData";
import { CONSULTATION_TYPES } from "@/data/bookingData";
import MotionReveal from "@/components/common/MotionReveal";

const SPECIALTY_OPTIONS = [
  { id: "all", en: "All Specialties", ar: "جميع التخصصات" },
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

function CustomSelect({ id, value, onChange, options, placeholder }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption = options.find((opt) => opt.id === value) || options[0];

  // إغلاق القائمة عند الضغط خارجها أو الضغط على زر Escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative mt-1">
      {/* زر فتح القائمة */}
      <button
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-2 bg-transparent text-sm font-medium text-[#111e1a] dark:text-[#eef7f3] focus:outline-none cursor-pointer text-start"
      >
        <span className="truncate">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#5b6864] dark:text-[#8ea99e] shrink-0 transition-transform duration-200 ease-out ${
            isOpen ? "rotate-180 text-[#155d53] dark:text-[#52c2ae]" : ""
          }`}
        />
      </button>

      {/* القائمة المنسدلة الانسيابية */}
      <div
        role="listbox"
        className={`absolute left-0 right-0 sm:min-w-[220px] rtl:left-auto rtl:right-0 top-[calc(100%+12px)] z-50 origin-top rounded-2xl border border-[#d8ebe1] dark:border-[#1e3c33] bg-white/95 dark:bg-[#0f221c]/95 backdrop-blur-md p-1.5 shadow-[0_18px_40px_-10px_rgba(17,30,26,0.18)] dark:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.5)] transition-all duration-200 ease-out ${
          isOpen
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-95 -translate-y-1.5 pointer-events-none"
        }`}
      >
        <div className="max-h-60 overflow-y-auto space-y-0.5 pr-0.5 custom-scrollbar">
          {options.map((opt) => {
            const isSelected = opt.id === value;
            return (
              <button
                key={opt.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.id);
                  setIsOpen(false);
                }}
                className={`group w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm transition-all duration-150 ease-out cursor-pointer text-start ${
                  isSelected
                    ? "bg-[#155d53] text-white font-semibold shadow-xs dark:bg-[#1b6b5f]"
                    : "text-[#111e1a] dark:text-[#dcebe4] hover:bg-[#e8f5ef] dark:hover:bg-[#17362d] hover:text-[#155d53] dark:hover:text-[#52c2ae] hover:translate-x-0.5 rtl:hover:-translate-x-0.5"
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && (
                  <Check className="w-4 h-4 text-white shrink-0 animate-in fade-in zoom-in-75 duration-150" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function AppointmentSearchPanel({ onSearch, onReset }) {
  const { tr, isAr } = useApp();
  const [selectedSpecialty, setSelectedSpecialty] = useState("all");
  const [selectedDate, setSelectedDate] = useState("all");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedConsultationType, setSelectedConsultationType] =
    useState("all");

  const hasActiveFilters =
    selectedSpecialty !== "all" ||
    selectedDate !== "all" ||
    selectedLocation !== "all" ||
    selectedConsultationType !== "all";

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({
      specialty: selectedSpecialty,
      date: selectedDate,
      location: selectedLocation,
      consultationType: selectedConsultationType,
    });
  };

  const handleReset = () => {
    setSelectedSpecialty("all");
    setSelectedDate("all");
    setSelectedLocation("all");
    setSelectedConsultationType("all");
    if (onReset) {
      onReset();
    } else {
      onSearch({
        specialty: "all",
        date: "all",
        location: "all",
        consultationType: "all",
      });
    }
  };

  const specialtyOptions = SPECIALTY_OPTIONS.map((spec) => ({
    id: spec.id,
    label: isAr ? spec.ar : spec.en,
  }));

  const dateOptions = [
    { id: "all", label: isAr ? "أي موعد متاح" : "Any Available Date" },
    { id: "today", label: isAr ? "اليوم" : "Today" },
    { id: "tomorrow", label: isAr ? "غداً" : "Tomorrow" },
  ];

  const locationOptions = CLINIC_LOCATIONS.map((loc) => ({
    id: loc.id,
    label:
      loc.id === "all"
        ? isAr
          ? "جميع الفروع"
          : "All Locations"
        : loc.id === "new-cairo"
          ? isAr
            ? "فرع القاهرة الجديدة"
            : loc.name
          : isAr
            ? "مجمع الشيخ زايد الطبي"
            : loc.name,
  }));

  const consultationOptions = [
    {
      id: "all",
      label: isAr ? "جميع أنواع الاستشارة" : "All Consultation Types",
    },
    ...CONSULTATION_TYPES.map((ct) => ({
      id: ct.id,
      label:
        ct.id === "in-clinic"
          ? isAr
            ? "كشف بالعيادة (In-Clinic)"
            : "In-Clinic"
          : ct.id === "telehealth"
            ? isAr
              ? "استشارة أونلاين (Online)"
              : "Online"
            : isAr
              ? "تقييم إجراء طبي"
              : "Procedure Evaluation",
    })),
  ];

  const fieldWrapperClass =
    "relative bg-[#f7fbf9] dark:bg-[#132822] hover:bg-[#eff7f3] dark:hover:bg-[#163029] transition-colors rounded-xl px-3.5 py-2.5 border border-[#e0ebe5] dark:border-[#1e3c33] focus-within:border-[#155d53] dark:focus-within:border-[#52c2ae] focus-within:ring-2 focus-within:ring-[#155d53]/15";

  const labelClass =
    "text-[11px] font-semibold text-[#5b6864] dark:text-[#8ea99e] uppercase tracking-wider flex items-center gap-1.5 cursor-pointer";

  return (
    <div className="relative -mt-4 mb-16 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <MotionReveal delay={40}>
          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-[#0f221c] rounded-2xl p-3 sm:p-4 border border-[#d8ebe1] dark:border-[#1e3c33] shadow-[0_14px_36px_-10px_rgba(20,80,68,0.10)] transition-colors"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 sm:gap-3 items-stretch">
              {/* 1. Medical Specialty */}
              <div className={`lg:col-span-3 ${fieldWrapperClass}`}>
                <label htmlFor="search-specialty" className={labelClass}>
                  <Stethoscope className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
                  <span>{tr.search.specialtyLabel}</span>
                </label>
                <CustomSelect
                  id="search-specialty"
                  value={selectedSpecialty}
                  onChange={setSelectedSpecialty}
                  options={specialtyOptions}
                />
              </div>

              {/* 2. Appointment Date */}
              <div className={`lg:col-span-2 ${fieldWrapperClass}`}>
                <label htmlFor="search-date" className={labelClass}>
                  <Calendar className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
                  <span>{tr.search.dateLabel}</span>
                </label>
                <CustomSelect
                  id="search-date"
                  value={selectedDate}
                  onChange={setSelectedDate}
                  options={dateOptions}
                />
              </div>

              {/* 3. Clinic Location */}
              <div className={`lg:col-span-3 ${fieldWrapperClass}`}>
                <label htmlFor="search-location" className={labelClass}>
                  <Building2 className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
                  <span>{tr.search.locationLabel}</span>
                </label>
                <CustomSelect
                  id="search-location"
                  value={selectedLocation}
                  onChange={setSelectedLocation}
                  options={locationOptions}
                />
              </div>

              {/* 4. Consultation Type */}
              <div className={`lg:col-span-2 ${fieldWrapperClass}`}>
                <label
                  htmlFor="search-consultation-type"
                  className={labelClass}
                >
                  <Video className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
                  <span>{isAr ? "نوع الاستشارة" : "Consultation"}</span>
                </label>
                <CustomSelect
                  id="search-consultation-type"
                  value={selectedConsultationType}
                  onChange={setSelectedConsultationType}
                  options={consultationOptions}
                />
              </div>

              {/* Search & Reset Actions */}
              <div className="sm:col-span-2 lg:col-span-2 flex items-stretch gap-2">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#155d53] hover:bg-[#104840] dark:bg-[#1b6b5f] dark:hover:bg-[#14544a] text-white text-sm font-semibold px-4 py-3 transition-all shadow-xs hover:shadow-md cursor-pointer velora-btn-tactile"
                >
                  <Search className="w-4 h-4 shrink-0" />
                  <span>{tr.search.searchBtn}</span>
                </button>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleReset}
                    title={tr.search.clearFilter}
                    aria-label={tr.search.clearFilter}
                    className="inline-flex items-center justify-center rounded-xl border border-[#d8ebe1] dark:border-[#1e3c33] bg-[#f7fbf9] dark:bg-[#132822] hover:bg-[#eef7f3] dark:hover:bg-[#163029] text-[#5b6864] dark:text-[#a6c1b7] hover:text-[#155d53] dark:hover:text-[#52c2ae] px-3 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </form>
        </MotionReveal>
      </div>
    </div>
  );
}
