"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Clock, Check } from "lucide-react";
import { TIME_SLOTS } from "@/data/bookingData";
import { useApp } from "@/context/AppContext";
import { getLocalizedDoctor, formatLocalizedDate, formatLocalizedSlot } from "@/lib/localeHelpers";

export default function Step2DateTime({
  selectedDoctor,
  selectedDate,
  selectedSlot,
  onSelectDate,
  onSelectSlot,
  onBack,
  onContinue,
}) {
  const { tr, isAr } = useApp();
  const doc = getLocalizedDoctor(selectedDoctor, isAr);

  const daysOfWeek = isAr
    ? ["أح", "إث", "ثل", "أر", "خم", "جم", "سب"]
    : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  // Reference today with midnight normalization
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Dynamic calendar month/year state
  const [currentYear, setCurrentYear] = useState(() => today.getFullYear());
  const [currentMonthIdx, setCurrentMonthIdx] = useState(() => today.getMonth());

  const monthNamesEn = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const monthNamesAr = [
    "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو",
    "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"
  ];

  const currentMonthLabel = isAr
    ? `${monthNamesAr[currentMonthIdx]} ${currentYear}`
    : `${monthNamesEn[currentMonthIdx]} ${currentYear}`;

  // First day and counts for month
  const firstDay = new Date(currentYear, currentMonthIdx, 1);
  const startDayOfWeek = firstDay.getDay(); // 0 is Sunday
  const daysInCurrentMonth = new Date(currentYear, currentMonthIdx + 1, 0).getDate();
  const daysInPrevMonth = new Date(currentYear, currentMonthIdx, 0).getDate();

  const calendarDays = [];
  // Trailing days from previous month
  for (let i = startDayOfWeek - 1; i >= 0; i--) {
    const d = daysInPrevMonth - i;
    calendarDays.push({
      day: d,
      isCurrentMonth: false,
      dateObj: new Date(currentYear, currentMonthIdx - 1, d),
    });
  }
  // Days in current month
  for (let d = 1; d <= daysInCurrentMonth; d++) {
    calendarDays.push({
      day: d,
      isCurrentMonth: true,
      dateObj: new Date(currentYear, currentMonthIdx, d),
    });
  }
  // Leading days from next month to complete row grid
  const remaining = calendarDays.length % 7 === 0 ? 0 : 7 - (calendarDays.length % 7);
  for (let d = 1; d <= remaining; d++) {
    calendarDays.push({
      day: d,
      isCurrentMonth: false,
      dateObj: new Date(currentYear, currentMonthIdx + 1, d),
    });
  }

  const isPrevDisabled =
    currentYear === today.getFullYear() && currentMonthIdx === today.getMonth();

  const handlePrevMonth = () => {
    if (isPrevDisabled) return;
    if (currentMonthIdx === 0) {
      setCurrentMonthIdx(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonthIdx((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonthIdx === 11) {
      setCurrentMonthIdx(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonthIdx((m) => m + 1);
    }
  };

  const handleDayClick = (item) => {
    if (!item.isCurrentMonth) return;
    const itemDate = new Date(item.dateObj);
    itemDate.setHours(0, 0, 0, 0);
    if (itemDate < today) return;

    const formatted = itemDate.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
    onSelectDate(formatted);
  };

  const isDaySelected = (item) => {
    if (!item.isCurrentMonth || !selectedDate) return false;
    const itemDate = new Date(item.dateObj);
    const itemStr = itemDate.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
    return selectedDate === itemStr;
  };

  const isDayInPast = (item) => {
    const itemDate = new Date(item.dateObj);
    itemDate.setHours(0, 0, 0, 0);
    return itemDate < today;
  };

  return (
    <div className="bg-white dark:bg-[#0f221c] rounded-2xl p-5 sm:p-6 border border-[#d8ebe1] dark:border-[#1e3c33] shadow-2xs mb-4 transition-colors">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#edf3ef] dark:border-[#1e3c33] mb-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#155d53] dark:text-[#52c2ae] bg-[#eef7f3] dark:bg-[#142e26] border border-[#d8ebe1] dark:border-[#224d40] px-2.5 py-0.5 rounded-full inline-block mb-1">
            {isAr ? "الخطوة 2 من 4" : "STEP 2 OF 4"}
          </span>
          <h3 className="text-sm sm:text-base font-bold text-[#111e1a] dark:text-white leading-tight">
            {tr.booking.step2Header}
          </h3>
        </div>

        <span className="text-[10px] font-semibold text-[#155d53] dark:text-[#52c2ae] bg-[#d5eae0] dark:bg-[#173a30] px-2.5 py-1 rounded-full border border-[#bdddc9] dark:border-[#204a3e]">
          {tr.booking.activeStepBadge}
        </span>
      </div>

      {/* Two-Column Schedule Layout (Calendar Left + Slots Right) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left: Mini Calendar (5 cols) */}
        <div className="md:col-span-5 bg-[#f8fbf9] dark:bg-[#132822] rounded-xl p-3.5 border border-[#e2ece6] dark:border-[#1e3c33]">
          {/* Calendar Month Header */}
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-bold text-[#111e1a] dark:text-[#eef7f3]">
              {currentMonthLabel}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrevMonth}
                disabled={isPrevDisabled}
                className={`p-1 rounded transition-colors ${
                  isPrevDisabled
                    ? "text-[#c2d1cb] dark:text-[#325247] cursor-not-allowed"
                    : "text-[#5b6864] dark:text-[#8ea99e] hover:text-[#111e1a] dark:hover:text-white hover:bg-white dark:hover:bg-[#1a3830] cursor-pointer"
                }`}
                aria-label="Previous month"
              >
                <ChevronLeft className={`w-3.5 h-3.5 ${isAr ? "rotate-180" : ""}`} />
              </button>
              <button
                type="button"
                onClick={handleNextMonth}
                className="p-1 rounded text-[#5b6864] dark:text-[#8ea99e] hover:text-[#111e1a] dark:hover:text-white hover:bg-white dark:hover:bg-[#1a3830] transition-colors cursor-pointer"
                aria-label="Next month"
              >
                <ChevronRight className={`w-3.5 h-3.5 ${isAr ? "rotate-180" : ""}`} />
              </button>
            </div>
          </div>

          {/* Days of week */}
          <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-[#6d7e77] dark:text-[#7f9c90] mb-1">
            {daysOfWeek.map((d, i) => (
              <div key={i}>{d}</div>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1 text-center text-xs">
            {calendarDays.map((d, idx) => {
              const selected = isDaySelected(d);
              const past = isDayInPast(d);
              const disabled = !d.isCurrentMonth || past;

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleDayClick(d)}
                  aria-pressed={selected}
                  className={`w-7 h-7 mx-auto rounded-full flex items-center justify-center font-medium transition-all ${
                    selected
                      ? "bg-[#155d53] dark:bg-[#52c2ae] text-white dark:text-[#091612] font-bold ring-2 ring-[#155d53]/20"
                      : disabled
                      ? "text-[#c6d7cf] dark:text-[#2d4d42] cursor-not-allowed opacity-45"
                      : "text-[#111e1a] dark:text-[#eef7f3] hover:bg-[#e4f3ec] dark:hover:bg-[#1a3830] cursor-pointer"
                  }`}
                >
                  {d.day}
                </button>
              );
            })}
          </div>

          <div className="text-[10px] text-center text-[#5b6864] dark:text-[#8ea99e] mt-3 pt-2 border-t border-[#e6eae7] dark:border-[#1e3c33]">
            {tr.booking.clinicDaysNote}
          </div>
        </div>

        {/* Right: Available Time Slots (7 cols) */}
        <div className="md:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-xs font-bold text-[#111e1a] dark:text-[#eef7f3]">
                {tr.booking.availableSlots}
              </h4>
              <span className="text-[11px] font-semibold text-[#155d53] dark:text-[#52c2ae] bg-[#eef7f3] dark:bg-[#142e26] px-2.5 py-0.5 rounded border border-[#d8ebe1] dark:border-[#224d40]">
                {formatLocalizedDate(selectedDate, isAr) || "Select appointment date"}
              </span>
            </div>

            <p className="text-[11px] text-[#5b6864] dark:text-[#8ea99e] mb-3.5">
              {tr.booking.consultationSuite} {doc?.suite || "Clinical Arts Pavilion"} ({doc?.name || "Consultant Physician"})
            </p>

            {/* Slots Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {TIME_SLOTS.slice(0, 6).map((slot, sIdx) => {
                const isSelected = selectedSlot === slot;
                return (
                  <button
                    key={sIdx}
                    type="button"
                    onClick={() => onSelectSlot(slot)}
                    className={`py-2 px-2.5 rounded-lg text-xs font-semibold text-center transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? "bg-[#155d53] dark:bg-[#1b6b5f] text-white shadow-2xs font-bold"
                        : "bg-white dark:bg-[#132822] text-[#24312d] dark:text-[#cce2d9] border border-[#e2ece6] dark:border-[#1e3c33] hover:border-[#b8d5c8] dark:hover:border-[#2a5446] hover:bg-[#f8fbf9] dark:hover:bg-[#17332c]"
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    <span>{formatLocalizedSlot(slot, isAr)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Slot Duration Note */}
          <div className="mt-4 pt-3 border-t border-[#edf3ef] dark:border-[#1e3c33] flex items-center justify-between text-[11px] text-[#5b6864] dark:text-[#8ea99e]">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-[#155d53] dark:text-[#52c2ae]" />
              <span>{tr.booking.dedicatedDuration}</span>
            </span>
            <span className="font-semibold text-[#111e1a] dark:text-[#eef7f3]">
              {tr.booking.unhurriedSession}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="mt-6 pt-4 border-t border-[#edf3ef] dark:border-[#1e3c33] flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#cbe2d7] dark:border-[#244b3e] hover:border-[#155d53] dark:hover:border-[#52c2ae] hover:bg-[#f0faf5] dark:hover:bg-[#142e26] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] transition-colors cursor-pointer velora-btn-tactile"
        >
          <ChevronLeft className={`w-3.5 h-3.5 ${isAr ? "rotate-180" : ""}`} />
          <span>{tr.booking.backToStep1}</span>
        </button>

        <button
          type="button"
          onClick={onContinue}
          disabled={!selectedDate || !selectedSlot}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#155d53] hover:bg-[#104840] dark:bg-[#1b6b5f] dark:hover:bg-[#14544a] text-white text-xs font-bold shadow-xs disabled:opacity-50 cursor-pointer velora-btn-tactile"
        >
          <span>{tr.booking.continueToStep3}</span>
        </button>
      </div>
    </div>
  );
}
