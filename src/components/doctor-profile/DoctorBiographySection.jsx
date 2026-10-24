"use client";

import React from "react";
import { Award, CheckCircle2, Sparkles, Stethoscope, Quote } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function DoctorBiographySection({ doctor }) {
  const { isAr } = useApp();

  const bioParagraphs = Array.isArray(doctor.fullBio)
    ? doctor.fullBio
    : typeof doctor.fullBio === "string"
    ? [doctor.fullBio]
    : [doctor.shortBio || ""];

  const focusList = doctor.focusAreas || doctor.expertiseTags || [];
  const degreesList = doctor.degreesAndCertifications || doctor.academicBackground || [];
  const fellowshipsList = doctor.societyFellowships || doctor.activeAffiliations || [];

  return (
    <section id="about" className="py-14 sm:py-16 bg-[#eefdf6] dark:bg-[#091612] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Narrative & Quotation (7 cols) */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] dark:bg-[#15342a] border border-[#c4e3d3] dark:border-[#1e483a] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] tracking-wider uppercase mb-3">
              <Stethoscope className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae]" />
              <span>{isAr ? "الرؤية السريرية والمنهج الطبي" : "CLINICAL PERSPECTIVE & MEDICAL ETHOS"}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#111e1a] dark:text-white tracking-tight leading-snug mb-5">
              {doctor.philosophyHeadline || (isAr ? "تميز سريري قائم على أحدث الأدلة الطبية والرعاية الإنسانية الراقية" : "Dedicated to Compassionate, Evidence-Based Clinical Excellence")}
            </h2>

            <div className="space-y-4 text-sm text-[#3f4946] dark:text-[#a3b8b0] leading-relaxed">
              {bioParagraphs.slice(0, 2).map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}
            </div>

            {/* Highlight Quotation Box */}
            {doctor.quote && (
              <div className="my-6 p-5 sm:p-6 rounded-2xl bg-[#f0faf5] dark:bg-[#0f221c] border border-[#cbe2d7] dark:border-[#1e3c33] relative">
                <Quote className="w-8 h-8 text-[#9fc7b6] dark:text-[#1e483a] absolute top-4 right-4 rtl:right-auto rtl:left-4 opacity-50 pointer-events-none" />
                <p className="text-xs sm:text-sm italic font-medium text-[#155d53] dark:text-[#52c2ae] leading-relaxed">
                  &ldquo;{doctor.quote}&rdquo;
                </p>
              </div>
            )}

            {bioParagraphs.length > 2 && (
              <div className="space-y-4 text-sm text-[#3f4946] dark:text-[#a3b8b0] leading-relaxed mb-6">
                {bioParagraphs.slice(2).map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>
            )}

            {/* Primary Areas of Clinical Focus */}
            {focusList.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xs font-bold text-[#111e1a] dark:text-white uppercase tracking-wider mb-2.5">
                  {isAr ? "مجالات التركيز السريري الرئيسية" : "Primary Areas of Clinical Focus"}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {focusList.map((area, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center text-xs font-medium text-[#155d53] dark:text-[#52c2ae] bg-white dark:bg-[#0f221c] border border-[#cde2d7] dark:border-[#1e3c33] px-3 py-1.5 rounded-lg shadow-2xs hover:bg-[#f2f9f5] dark:hover:bg-[#15342a] transition-colors"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Degrees & Board Certifications (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white dark:bg-[#0f221c] rounded-2xl p-6 border border-[#dcebe3] dark:border-[#1e3c33] shadow-xs">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#edf3ef] dark:border-[#1e3c33]">
                <Award className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />
                <h3 className="text-sm font-bold text-[#111e1a] dark:text-white uppercase tracking-wider">
                  {isAr ? "الدرجات العلمية وشهادات البورد" : "Degrees & Board Certifications"}
                </h3>
              </div>

              {/* Degrees List */}
              <ul className="space-y-4 text-xs">
                {degreesList.map((item, idx) => {
                  const isObj = typeof item === "object" && item !== null;
                  const title = isObj ? item.title : item.includes("—") ? item.split("—")[0].trim() : item;
                  const institution = isObj
                    ? item.institution
                    : item.includes("—")
                    ? item.split("—")[1].trim()
                    : (isAr ? "كلية طبية معتمدة" : "Accredited Clinical Faculty");

                  return (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-[#111e1a] dark:text-white leading-snug">
                          {title}
                        </div>
                        <div className="text-[11px] text-[#5b6864] dark:text-[#a3b8b0] mt-0.5">
                          {institution}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Society Fellowships */}
              {fellowshipsList.length > 0 && (
                <div className="mt-6 pt-4 border-t border-[#edf3ef] dark:border-[#1e3c33]">
                  <h4 className="text-[11px] font-bold text-[#5b6864] dark:text-[#a3b8b0] uppercase tracking-wider mb-2.5">
                    {isAr ? "الزمالات والعضويات في الجمعيات الطبية" : "Professional Society Fellowships"}
                  </h4>
                  <ul className="space-y-2 text-xs text-[#2d3a36] dark:text-[#c5ded4]">
                    {fellowshipsList.map((fellowship, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#155d53] dark:bg-[#52c2ae]" />
                        <span>{typeof fellowship === "object" ? fellowship.name || fellowship.title : fellowship}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Optional Innovation Feature Card */}
            {doctor.innovationFeature && (
              <div className="bg-[#daf0e5] dark:bg-[#15342a] rounded-2xl p-5 border border-[#c4e3d3] dark:border-[#1e483a] shadow-2xs flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-white dark:bg-[#0f221c] text-[#155d53] dark:text-[#52c2ae] flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#111e1a] dark:text-white leading-tight">
                    {doctor.innovationFeature.title}
                  </h4>
                  <p className="text-xs text-[#445b53] dark:text-[#a3b8b0] mt-1 leading-relaxed">
                    {doctor.innovationFeature.description}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
