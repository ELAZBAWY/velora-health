"use client";

import React from "react";
import { Award, CheckCircle2, Sparkles, Smile, ShieldCheck } from "lucide-react";

export default function MariamBiographySection({ doctor }) {
  return (
    <section id="about" className="py-14 sm:py-16 bg-[#eefdf6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Narrative & 2 Feature Cards (7 cols) */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] border border-[#c4e3d3] text-xs font-semibold text-[#155d53] tracking-wider uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#155d53]" />
              <span>CLINICAL PHILOSOPHY</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#111e1a] tracking-tight leading-snug mb-5">
              Biomimetic Harmony, Modern Precision & Calm Patient Care
            </h2>

            <div className="space-y-4 text-sm text-[#3f4946] leading-relaxed mb-6">
              <p>{doctor.fullBio[0]}</p>
              <p>{doctor.fullBio[1]}</p>
            </div>

            {/* 2 Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              {doctor.biomimeticFeatures.map((feat, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-4 sm:p-5 border border-[#e2ece6] shadow-2xs flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#e4f3ec] text-[#155d53] flex items-center justify-center shrink-0 mt-0.5">
                    {idx === 0 ? (
                      <Sparkles className="w-4 h-4 text-[#155d53]" />
                    ) : (
                      <Smile className="w-4 h-4 text-[#155d53]" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[#111e1a]">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-[#5b6864] mt-1 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Academic Background & Fellowships (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-[#dcebe3] shadow-xs">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#edf3ef]">
              <Award className="w-4 h-4 text-[#155d53]" />
              <h3 className="text-sm font-bold text-[#111e1a] uppercase tracking-wider">
                Academic Background & Fellowships
              </h3>
            </div>

            {/* Qualifications List */}
            <ul className="space-y-4 text-xs">
              {doctor.academicBackground.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#155d53] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#111e1a] leading-snug">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-[#5b6864] mt-0.5">
                      {item.institution}
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Active Dental Affiliations */}
            <div className="mt-6 pt-4 border-t border-[#edf3ef]">
              <h4 className="text-[11px] font-bold text-[#5b6864] uppercase tracking-wider mb-2.5">
                Active Dental Affiliations
              </h4>
              <ul className="space-y-2 text-xs text-[#2d3a36]">
                {doctor.activeAffiliations.map((affil, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#155d53]" />
                    <span>{affil}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
