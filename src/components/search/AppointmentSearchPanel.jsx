"use client";

import React, { useState } from "react";
import {
  Building2,
  Calendar,
  Search,
  ChevronDown,
  X,
  Stethoscope,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import MotionReveal from "@/components/common/MotionReveal";

export default function AppointmentSearchPanel({ onSearch }) {
  const { tr, isAr } = useApp();
  const [specialtyQuery, setSpecialtyQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedDate, setSelectedDate] = useState("any");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({
      specialty: specialtyQuery.trim(),
      location: selectedLocation,
      date: selectedDate,
    });
  };

  const locations = [
    { id: "all", name: isAr ? "جميع الفروع (القاهرة الجديدة والشيخ زايد)" : "All Clinic Centers" },
    { id: "new-cairo", name: isAr ? "فرع القاهرة الجديدة (التجمع الخامس)" : "New Cairo Center" },
    { id: "sheikh-zayed", name: isAr ? "مجمع الشيخ زايد الطبي" : "Sheikh Zayed Complex" },
  ];

  const dateOptions = [
    { id: "any", label: isAr ? "أي يوم / أقرب موعد متاح" : "Any Day / Earliest Slot" },
    { id: "today", label: isAr ? "اليوم (كشف سريع)" : "Today (Fast Triage)" },
    { id: "tomorrow", label: isAr ? "غداً" : "Tomorrow" },
    { id: "this-week", label: isAr ? "هذا الأسبوع" : "This Week" },
    { id: "next-week", label: isAr ? "الأسبوع القادم" : "Next Week" },
  ];

  return (
    <div className="relative -mt-4 mb-16 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <MotionReveal delay={40}>
          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-[#0f221c] rounded-2xl p-2.5 sm:p-3 lg:p-3.5 border border-[#e2eae5] dark:border-[#1e3c33] shadow-[0_12px_32px_-8px_rgba(20,80,68,0.08)] transition-colors"
          >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2 sm:gap-2.5 items-center">
            {/* 1. Specialty or Condition */}
            <div className="md:col-span-4 bg-[#f8fbf9] dark:bg-[#132822] hover:bg-[#f1f8f4] dark:hover:bg-[#163029] transition-colors rounded-xl p-2.5 px-3.5 border border-[#e6eae7] dark:border-[#1e3c33] focus-within:border-[#155d53] dark:focus-within:border-[#52c2ae] focus-within:ring-2 focus-within:ring-[#155d53]/15">
              <label
                htmlFor="search-specialty"
                className="text-[11px] font-semibold text-[#5b6864] dark:text-[#8ea99e] uppercase tracking-wider flex items-center gap-1.5"
              >
                <Stethoscope className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae]" />
                <span>{tr.search.specialtyLabel}</span>
              </label>
              <div className="relative mt-0.5">
                <input
                  id="search-specialty"
                  type="text"
                  value={specialtyQuery}
                  onChange={(e) => setSpecialtyQuery(e.target.value)}
                  placeholder={isAr ? "مثال: قلب، أطفال، أسنان، جلدية، تجميل..." : "e.g. Cardiology, Eczema, Pediatric..."}
                  className="w-full bg-transparent text-sm font-medium text-[#111e1a] dark:text-[#eef7f3] placeholder-[#8a9993] dark:placeholder-[#6f8a80] focus:outline-none pr-5 rtl:pr-0 rtl:pl-5 truncate"
                />
                {specialtyQuery && (
                  <button
                    type="button"
                    onClick={() => setSpecialtyQuery("")}
                    className="absolute right-0 rtl:right-auto rtl:left-0 top-1/2 -translate-y-1/2 text-[#8a9993] hover:text-[#111e1a] dark:hover:text-white"
                    aria-label="Clear specialty search input"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* 2. Clinic Location */}
            <div className="md:col-span-3 bg-[#f8fbf9] dark:bg-[#132822] hover:bg-[#f1f8f4] dark:hover:bg-[#163029] transition-colors rounded-xl p-2.5 px-3.5 border border-[#e6eae7] dark:border-[#1e3c33] focus-within:border-[#155d53] dark:focus-within:border-[#52c2ae] focus-within:ring-2 focus-within:ring-[#155d53]/15">
              <label
                htmlFor="search-location"
                className="text-[11px] font-semibold text-[#5b6864] dark:text-[#8ea99e] uppercase tracking-wider flex items-center gap-1.5"
              >
                <Building2 className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae]" />
                <span>{tr.search.locationLabel}</span>
              </label>
              <div className="relative mt-0.5">
                <select
                  id="search-location"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-[#111e1a] dark:text-[#eef7f3] focus:outline-none appearance-none pr-6 rtl:pr-0 rtl:pl-6 cursor-pointer"
                >
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id} className="dark:bg-[#0f221c] dark:text-white">
                      {loc.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#5b6864] dark:text-[#8ea99e] absolute right-0 rtl:right-auto rtl:left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* 3. Preferred Date */}
            <div className="md:col-span-3 bg-[#f8fbf9] dark:bg-[#132822] hover:bg-[#f1f8f4] dark:hover:bg-[#163029] transition-colors rounded-xl p-2.5 px-3.5 border border-[#e6eae7] dark:border-[#1e3c33] focus-within:border-[#155d53] dark:focus-within:border-[#52c2ae] focus-within:ring-2 focus-within:ring-[#155d53]/15">
              <label
                htmlFor="search-date"
                className="text-[11px] font-semibold text-[#5b6864] dark:text-[#8ea99e] uppercase tracking-wider flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae]" />
                <span>{tr.search.dateLabel}</span>
              </label>
              <div className="relative mt-0.5">
                <select
                  id="search-date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-[#111e1a] dark:text-[#eef7f3] focus:outline-none appearance-none pr-6 rtl:pr-0 rtl:pl-6 cursor-pointer"
                >
                  {dateOptions.map((opt) => (
                    <option key={opt.id} value={opt.id} className="dark:bg-[#0f221c] dark:text-white">
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#5b6864] dark:text-[#8ea99e] absolute right-0 rtl:right-auto rtl:left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* 4. Search Button */}
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full h-[52px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#155d53] hover:bg-[#104840] dark:bg-[#1b6b5f] dark:hover:bg-[#14544a] velora-btn-tactile text-white text-sm font-semibold shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155d53] cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>{isAr ? "بحث بالعيادات" : "Search"}</span>
              </button>
            </div>
          </div>
        </form>
        </MotionReveal>
      </div>
    </div>
  );
}
