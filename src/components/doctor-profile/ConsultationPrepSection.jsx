"use client";

import React from "react";
import {
  FileText,
  Pill,
  HelpCircle,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function ConsultationPrepSection({ guidelines = [] }) {
  const { isAr } = useApp();

  const getPrepIcon = (iconName) => {
    switch (iconName) {
      case "FileText":
        return <FileText className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      case "Pill":
        return <Pill className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      case "HelpCircle":
        return <HelpCircle className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
    }
  };

  const guides = guidelines || [];

  return (
    <section id="preparation" className="py-14 sm:py-16 bg-[#eefdf6] dark:bg-[#091612] border-t border-[#d8ebe1] dark:border-[#1e3c33] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] dark:bg-[#15342a] border border-[#c4e3d3] dark:border-[#1e483a] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] tracking-wider uppercase mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae]" />
            <span>{isAr ? "إرشادات الاستعداد للزيارة الطبية" : "PATIENT READINESS GUIDELINES"}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-[#111e1a] dark:text-white tracking-tight leading-snug">
            {isAr ? "الاستعداد لجلسة الاستشارة الطبية" : "Preparing for Your Consultation"}
          </h2>

          <p className="text-sm text-[#3f4946] dark:text-[#a3b8b0] mt-2 leading-relaxed">
            {isAr
              ? "تستغرق جلسات الاستشارة الأولى وقتاً كافياً ومريحاً (30-45 دقيقة). لتحقيق أقصى استفادة من جلستك، يُرجى الاطلاع على التوصيات والتحضيرات التالية:"
              : "Initial consultations are unhurried (45 minutes minimum). To make the most of your session, please review the following preparatory recommendations:"}
          </p>
        </div>

        {/* 3 Preparation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {guides.map((guide, idx) => (
            <div
              key={guide.id || idx}
              className="bg-white dark:bg-[#0f221c] rounded-2xl p-6 border border-[#e2ece6] dark:border-[#1e3c33] hover:border-[#b8d5c8] dark:hover:border-[#52c2ae] hover:shadow-xs transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#e4f3ec] dark:bg-[#15342a] flex items-center justify-center mb-4 shrink-0">
                  {getPrepIcon(guide.icon)}
                </div>

                <h3 className="text-base font-bold text-[#111e1a] dark:text-white mb-2 leading-snug">
                  {guide.title}
                </h3>

                <p className="text-xs text-[#5b6864] dark:text-[#a3b8b0] leading-relaxed">
                  {guide.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Chaperone Advisory Notice */}
        <div className="bg-[#f0faf5] dark:bg-[#0f221c] rounded-xl p-4 border border-[#cbe2d7] dark:border-[#1e3c33] flex items-start sm:items-center gap-3 text-xs text-[#3f4946] dark:text-[#a3b8b0]">
          <div className="w-7 h-7 rounded-lg bg-white dark:bg-[#15342a] text-[#155d53] dark:text-[#52c2ae] flex items-center justify-center shrink-0 border border-[#d6e7de] dark:border-[#1e483a]">
            <ShieldCheck className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />
          </div>
          <div>
            <span className="font-bold text-[#155d53] dark:text-[#52c2ae]">
              {isAr ? "سياسة المرافقة التمريضية:" : "Chaperone Policy:"}
            </span>{" "}
            {isAr
              ? "تُجرى كافة الفحوصات السريرية في خصوصية تامة مع وجود مرافقة تمريضية معتمدة وفقاً لمعايير الجودة الدولية JCI ولائحة آداب المهنة الطبية."
              : "All physical examinations are conducted in absolute privacy with a certified female nurse chaperone present in accordance with JCI and Egyptian Syndicate medical ethics standards."}
          </div>
        </div>
      </div>
    </section>
  );
}
