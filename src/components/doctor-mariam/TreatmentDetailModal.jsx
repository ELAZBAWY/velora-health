"use client";

import React from "react";
import { X, Sparkles, CheckCircle2, Calendar } from "lucide-react";

export default function TreatmentDetailModal({ treatment, isOpen, onClose, onBookAppointment }) {
  if (!isOpen || !treatment) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs velora-animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-[#d6e7de] overflow-hidden velora-animate-scale-in">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#e6eae7] bg-[#f8fbf9] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-[#155d53] uppercase tracking-wider bg-[#d5eae0] px-2.5 py-0.5 rounded">
              Dental Specialization
            </span>
            <span className="text-xs font-bold text-[#111e1a]">
              Clinical Protocol
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#5b6864] hover:text-[#111e1a] hover:bg-[#eef5f1] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <h3 className="text-lg font-bold text-[#111e1a] leading-snug">
            {treatment.title}
          </h3>

          <p className="text-xs sm:text-sm text-[#3f4946] leading-relaxed">
            {treatment.description}
          </p>

          <div className="bg-[#f0faf5] rounded-xl p-4 border border-[#cbe2d7] space-y-2 text-xs">
            <div className="font-bold text-[#155d53] uppercase tracking-wider">
              Suite 405 Protocol Details
            </div>
            <ul className="space-y-1.5 text-[#2d3a36]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#155d53] shrink-0" />
                <span>Non-invasive Primescan 3D digital impressions</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#155d53] shrink-0" />
                <span>Biomimetic enamel preservation standards</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#155d53] shrink-0" />
                <span>Acoustic dampening and anxiety-free patient navigation</span>
              </li>
            </ul>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[#d6e7de] text-xs font-semibold text-[#5b6864] hover:bg-[#f7fbf9]"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onBookAppointment();
              }}
              className="px-5 py-2 rounded-lg bg-[#155d53] hover:bg-[#104840] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Consultation for this Treatment</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
