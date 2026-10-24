"use client";

import React from "react";
import Image from "next/image";
import {
  X,
  Star,
  MapPin,
  Calendar,
  Languages,
  CheckCircle2,
  Award,
  Clock,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getLocalizedDoctor } from "@/lib/localeHelpers";

export default function DoctorProfileModal({ doctor, isOpen, onClose, onBookConsult }) {
  const { isAr } = useApp();

  if (!isOpen || !doctor) return null;

  const locDoctor = getLocalizedDoctor(doctor, isAr);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs velora-animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-xl bg-white dark:bg-[#0f221c] rounded-2xl shadow-2xl border border-[#d6e7de] dark:border-[#1e3c33] overflow-hidden flex flex-col max-h-[90vh] velora-animate-scale-in">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#e6eae7] dark:border-[#1e3c33] bg-[#f8fbf9] dark:bg-[#152e26] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />
            <span className="text-xs font-bold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wider">
              {isAr ? "الملف السريري · المجلس الطبي الاستشاري" : "Faculty Profile · VELORA Medical Board"}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#5b6864] dark:text-[#a3b8b0] hover:text-[#111e1a] dark:hover:text-white hover:bg-[#eef5f1] dark:hover:bg-[#19382f] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Doctor Top Row */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <div className="relative w-28 h-28 rounded-2xl overflow-hidden shrink-0 border-2 border-[#d6e7de] dark:border-[#1e3c33] shadow-sm bg-[#eaf4ef] dark:bg-[#15342a]">
              <Image
                src={locDoctor.image}
                alt={locDoctor.name}
                fill
                className="object-cover object-top"
              />
            </div>

            <div className="text-center sm:text-left rtl:sm:text-right min-w-0">
              <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#155d53] dark:text-[#52c2ae] bg-[#eef7f3] dark:bg-[#15342a] px-2.5 py-0.5 rounded-full mb-1.5 border border-[#d8ebe1] dark:border-[#1e483a]">
                {locDoctor.department}
              </div>

              <h3 className="text-xl font-bold text-[#111e1a] dark:text-white leading-tight">
                {locDoctor.name}
              </h3>

              <p className="text-xs sm:text-[13px] font-medium text-[#155d53] dark:text-[#52c2ae] mt-0.5">
                {locDoctor.title}
              </p>

              <div className="flex items-center justify-center sm:justify-start rtl:sm:justify-start gap-3 mt-3 text-xs text-[#5b6864] dark:text-[#a3b8b0]">
                <div className="flex items-center gap-1 font-bold text-[#111e1a] dark:text-white">
                  <Star className="w-3.5 h-3.5 fill-[#d9a67b] text-[#d9a67b]" />
                  <span>{locDoctor.rating.toFixed(2)}</span>
                  <span className="font-normal text-[#6d7e77] dark:text-[#a3b8b0]">
                    {isAr ? `(${locDoctor.reviewsCount} تقييم)` : `(${locDoctor.reviewsCount} reviews)`}
                  </span>
                </div>
                <span>·</span>
                <div className="flex items-center gap-1">
                  <Languages className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae]" />
                  <span>{isAr ? "العربية، الإنجليزية" : (locDoctor.languages?.join(", ") || "English, Arabic")}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Qualifications */}
          <div className="bg-[#f0faf5] dark:bg-[#132c24] rounded-xl p-4 border border-[#cbe2d7] dark:border-[#1e3c33]">
            <h4 className="text-xs font-bold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isAr ? "الشهادات والزمالات الأكاديمية" : "Credentials & Fellowships"}
            </h4>
            <p className="text-xs text-[#2d3a36] dark:text-[#c5ded4] leading-relaxed">
              {locDoctor.credentials}
            </p>
          </div>

          {/* Biography */}
          <div>
            <h4 className="text-xs font-bold text-[#111e1a] dark:text-white uppercase tracking-wider mb-2">
              {isAr ? "الخلفية السريرية ومجال التخصص" : "Clinical Background & Scope"}
            </h4>
            <p className="text-xs sm:text-[13px] text-[#4d5e57] dark:text-[#a3b8b0] leading-relaxed">
              {locDoctor.shortBio || locDoctor.bio}
            </p>
          </div>

          {/* Clinic Details & Fees */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl border border-[#e2ece6] dark:border-[#1e3c33] bg-[#fbfdfc] dark:bg-[#132c24]">
              <div className="text-[11px] text-[#5b6864] dark:text-[#a3b8b0] font-medium mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae]" />
                {isAr ? "الفرع والعيادة" : "Location"}
              </div>
              <div className="font-semibold text-[#111e1a] dark:text-white">{locDoctor.location}</div>
            </div>

            <div className="p-3 rounded-xl border border-[#e2ece6] dark:border-[#1e3c33] bg-[#fbfdfc] dark:bg-[#132c24]">
              <div className="text-[11px] text-[#5b6864] dark:text-[#a3b8b0] font-medium mb-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae]" />
                {isAr ? "أقرب موعد متاح للاستشارة" : "Next Available Consultation"}
              </div>
              <div className="font-semibold text-[#155d53] dark:text-[#52c2ae]">{locDoctor.nextAvailable}</div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-[#e6eae7] dark:border-[#1e3c33] bg-[#f8fbf9] dark:bg-[#152e26] flex items-center justify-between">
          <div className="text-xs">
            <span className="text-[#5b6864] dark:text-[#a3b8b0]">{isAr ? "قيمة الكشف: " : "Consultation: "}</span>
            <span className="font-bold text-[#155d53] dark:text-[#52c2ae] text-sm">
              {locDoctor.consultationFee}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-3.5 py-2 rounded-lg border border-[#d6e7de] dark:border-[#1e3c33] text-xs font-semibold text-[#5b6864] dark:text-[#a3b8b0] hover:bg-white dark:hover:bg-[#15342a] transition-colors cursor-pointer"
            >
              {isAr ? "إغلاق" : "Close"}
            </button>
            <button
              onClick={() => {
                onClose();
                onBookConsult(locDoctor);
              }}
              className="px-5 py-2 rounded-lg bg-[#155d53] hover:bg-[#104840] active:scale-[0.98] text-white text-xs font-bold transition-all shadow-sm cursor-pointer"
            >
              {isAr ? "حجز استشارة" : "Book Consult"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
