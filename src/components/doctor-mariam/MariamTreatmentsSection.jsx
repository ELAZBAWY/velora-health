"use client";

import React from "react";
import {
  Sparkles,
  ArrowRight,
  Anchor,
  Microscope,
  Layers,
  Sun,
  ShieldCheck,
  Activity,
} from "lucide-react";

export default function MariamTreatmentsSection({ treatments, onSelectTreatment }) {
  const getTreatmentIcon = (iconName) => {
    switch (iconName) {
      case "Sparkles":
        return <Sparkles className="w-5 h-5 text-[#155d53]" />;
      case "Anchor":
        return <Anchor className="w-5 h-5 text-[#155d53]" />;
      case "Microscope":
        return <Microscope className="w-5 h-5 text-[#155d53]" />;
      case "Layers":
        return <Layers className="w-5 h-5 text-[#155d53]" />;
      case "Sun":
        return <Sun className="w-5 h-5 text-[#155d53]" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-5 h-5 text-[#155d53]" />;
      default:
        return <Activity className="w-5 h-5 text-[#155d53]" />;
    }
  };

  return (
    <section id="specializations" className="py-14 sm:py-16 bg-[#eefdf6] border-t border-[#d8ebe1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] border border-[#c4e3d3] text-xs font-semibold text-[#155d53] tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#155d53]" />
            <span>CLINICAL PROCEDURES</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-[#111e1a] tracking-tight leading-snug">
            Specialized Dental Treatments
          </h2>

          <p className="text-sm text-[#3f4946] mt-2 leading-relaxed">
            Comprehensive clinical services leveraging guided 3D software and
            microscopic visualization for pristine oral health.
          </p>
        </div>

        {/* 6 Treatment Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {treatments.map((treatment) => (
            <div
              key={treatment.id}
              className="bg-white rounded-2xl p-6 border border-[#e2ece6] hover:border-[#b8d5c8] hover:shadow-xs transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                {/* Icon in pale mint rounded container */}
                <div className="w-10 h-10 rounded-xl bg-[#e4f3ec] group-hover:bg-[#d5eae0] flex items-center justify-center mb-4 shrink-0 transition-colors">
                  {getTreatmentIcon(treatment.icon)}
                </div>

                {/* Treatment Title */}
                <h3 className="text-base font-bold text-[#111e1a] mb-2 leading-snug group-hover:text-[#155d53] transition-colors">
                  {treatment.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-[#5b6864] leading-relaxed mb-6">
                  {treatment.description}
                </p>
              </div>

              {/* Action Link */}
              <button
                onClick={() => onSelectTreatment(treatment)}
                className="w-full inline-flex items-center justify-between text-xs font-semibold text-[#155d53] hover:text-[#104840] pt-3 border-t border-[#f0f5f2] group/btn"
              >
                <span>{treatment.actionText}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
