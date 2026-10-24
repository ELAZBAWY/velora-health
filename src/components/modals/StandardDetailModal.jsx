"use client";

import React from "react";
import { X, CheckCircle2, ShieldCheck, Clock, Microscope, FileText } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function StandardDetailModal({ feature, isOpen, onClose, onBookAppointment }) {
  const { isAr } = useApp();

  if (!isOpen || !feature) return null;

  const getFeatureIcon = (iconName) => {
    switch (iconName) {
      case "Clock":
        return <Clock className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      case "Microscope":
        return <Microscope className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      case "FileText":
        return <FileText className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
    }
  };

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
            <div className="w-7 h-7 rounded-lg bg-[#e4f3ec] dark:bg-[#15342a] flex items-center justify-center">
              {getFeatureIcon(feature.icon)}
            </div>
            <span className="text-xs font-bold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wider">
              {isAr ? "معايير فيلورا الطبية" : "The VELORA Standard"}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#5b6864] dark:text-[#a3b8b0] hover:text-[#111e1a] dark:hover:text-white hover:bg-[#eef5f1] dark:hover:bg-[#19382f] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <h3 className="text-xl font-bold text-[#111e1a] dark:text-white">
            {feature.title}
          </h3>

          <p className="text-sm text-[#3f4946] dark:text-[#a3b8b0] leading-relaxed">
            {feature.description}
          </p>

          <div className="bg-[#f0faf5] dark:bg-[#132c24] rounded-xl p-4 border border-[#cbe2d7] dark:border-[#1e3c33] space-y-2 text-xs">
            <div className="font-bold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wider">
              {isAr ? "التزامنا برعاية المريض" : "Patient Care Commitment"}
            </div>
            <ul className="space-y-1.5 text-[#2d3a36] dark:text-[#c5ded4]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
                <span>{isAr ? "تركيز سريري مخصص بدون حجز مزدوج للمواعيد" : "Dedicated clinician focus without artificial double-booking"}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
                <span>{isAr ? "تقرير كتابي مفصل وخطة متابعة شخصية متكاملة" : "Complete written care summary and personalized follow-up instructions"}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
                <span>{isAr ? "تنسيق سريري سلس بين فرعي القاهرة الجديدة والشيخ زايد" : "Seamless triage communication between clinic hubs"}</span>
              </li>
            </ul>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[#d6e7de] dark:border-[#1e3c33] text-xs font-semibold text-[#5b6864] dark:text-[#a3b8b0] hover:bg-[#f7fbf9] dark:hover:bg-[#15342a] transition-colors cursor-pointer"
            >
              {isAr ? "إغلاق" : "Close"}
            </button>
            <button
              onClick={() => {
                onClose();
                onBookAppointment();
              }}
              className="px-5 py-2 rounded-lg bg-[#155d53] hover:bg-[#104840] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              {isAr ? "تجربة هذه الرعاية" : "Experience This Care"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
