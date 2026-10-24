"use client";

import React from "react";
import { FileText, Pill, Utensils, CheckCircle2 } from "lucide-react";

export default function MariamPreparationSection({ guidelines }) {
  const getPrepIcon = (iconName) => {
    switch (iconName) {
      case "FileText":
        return <FileText className="w-5 h-5 text-[#155d53]" />;
      case "Pill":
        return <Pill className="w-5 h-5 text-[#155d53]" />;
      case "Utensils":
        return <Utensils className="w-5 h-5 text-[#155d53]" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-[#155d53]" />;
    }
  };

  return (
    <section id="preparation" className="py-14 sm:py-16 bg-[#eefdf6] border-t border-[#d8ebe1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#dcebe3] shadow-xs">
          {/* Header */}
          <div className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] border border-[#c4e3d3] text-xs font-semibold text-[#155d53] tracking-wider uppercase mb-3">
              <span>BEFORE YOUR VISIT</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#111e1a] tracking-tight leading-snug">
              Consultation Preparation & Clinical Guidelines
            </h2>

            <p className="text-sm text-[#3f4946] mt-2 leading-relaxed">
              To maximize diagnostic thoroughness and clinical efficiency during
              your appointment with Dr. Mariam:
            </p>
          </div>

          {/* 3 Guidelines Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {guidelines.map((guide, idx) => (
              <div
                key={idx}
                className="bg-[#f0faf5] rounded-2xl p-5 sm:p-6 border border-[#cbe2d7] flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white text-[#155d53] flex items-center justify-center mb-4 shrink-0 border border-[#d6e7de]">
                    {getPrepIcon(guide.icon)}
                  </div>

                  <h3 className="text-sm font-bold text-[#111e1a] mb-2 leading-snug">
                    {guide.title}
                  </h3>

                  <p className="text-xs text-[#5b6864] leading-relaxed">
                    {guide.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
