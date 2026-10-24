"use client";

import React from "react";
import { X, Clock, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function ProtocolDetailModal({
  protocol,
  doctorName,
  isOpen,
  onClose,
  onBookConsult,
}) {
  const { isAr } = useApp();

  if (!isOpen || !protocol) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs velora-animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-lg bg-white dark:bg-[#0f221c] rounded-2xl shadow-2xl border border-[#d6e7de] dark:border-[#1e3c33] overflow-hidden velora-animate-scale-in">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#e6eae7] dark:border-[#1e3c33] bg-[#f8fbf9] dark:bg-[#152e26] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wider bg-[#d5eae0] dark:bg-[#15342a] px-2 py-0.5 rounded">
              {isAr ? `بروتوكول رقم ${protocol.number}` : `Protocol #${protocol.number}`}
            </span>
            <span className="text-xs font-bold text-[#111e1a] dark:text-white">
              {isAr ? "المسار السريري والمواصفات الجراحية" : "Surgical Specimen & Pathway"}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#5b6864] dark:text-[#a3b8b0] hover:text-[#111e1a] dark:hover:text-white hover:bg-[#eef5f1] dark:hover:bg-[#19382f] transition-colors"
            aria-label="Close protocol modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <h3 className="text-lg font-bold text-[#111e1a] dark:text-white leading-snug">
            {protocol.title}
          </h3>

          <p className="text-xs sm:text-sm text-[#3f4946] dark:text-[#a3b8b0] leading-relaxed">
            {protocol.description}
          </p>

          <div className="bg-[#f0faf5] dark:bg-[#132c24] rounded-xl p-4 border border-[#cbe2d7] dark:border-[#1e3c33] space-y-2 text-xs">
            <div className="font-bold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wider">
              {isAr ? "المواصفات والبيئة السريرية" : "Operative Specifications"}
            </div>
            <div className="space-y-1.5 text-[#2d3a36] dark:text-[#c5ded4]">
              <div className="flex items-center justify-between">
                <span className="text-[#5b6864] dark:text-[#a3b8b0]">{isAr ? "النافذة الزمنية المتوقعة:" : "Estimated Operative Window:"}</span>
                <span className="font-semibold text-[#111e1a] dark:text-white">{protocol.duration}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#5b6864] dark:text-[#a3b8b0]">{isAr ? "البيئة ونوع التخدير:" : "Anesthesia & Environment:"}</span>
                <span className="font-semibold text-[#155d53] dark:text-[#52c2ae]">{protocol.badge}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#5b6864] dark:text-[#a3b8b0]">{isAr ? "معايير التوجيه الجراحي:" : "Surgical Guide Protocol:"}</span>
                <span className="font-semibold text-[#111e1a] dark:text-white">
                  {isAr ? "تصوير مجسم ثلاثي الأبعاد عالي الدقة" : "3D Virtual Stereophotogrammetry"}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[#d6e7de] dark:border-[#1e3c33] text-xs font-semibold text-[#5b6864] dark:text-[#a3b8b0] hover:bg-[#f7fbf9] dark:hover:bg-[#15342a] transition-colors"
            >
              {isAr ? "إغلاق" : "Close"}
            </button>
            <button
              onClick={() => {
                onClose();
                onBookConsult();
              }}
              className="px-5 py-2 rounded-lg bg-[#155d53] hover:bg-[#104840] text-white text-xs font-bold transition-all shadow-xs"
            >
              {isAr ? `استشارة ${doctorName || "الاستشاري"} حول هذا البروتوكول` : `Consult ${doctorName || "Doctor"} on this Protocol`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
