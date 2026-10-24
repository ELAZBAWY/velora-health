"use client";

import React from "react";
import {
  Clock,
  Microscope,
  ShieldCheck,
  FileText,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { VELORA_STANDARDS } from "@/data/veloraData";
import { useApp } from "@/context/AppContext";
import MotionReveal from "@/components/common/MotionReveal";

export default function VeloraStandardSection({ onFeatureClick }) {
  const { tr, isAr } = useApp();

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
        return <Sparkles className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
    }
  };

  const arStandards = [
    {
      id: "unhurried-consultations",
      title: "استشارات متأنية لمدة 30 دقيقة",
      description: "تشخيص إكلينيكي دقيق، واستماع طبي واعٍ، وتقييم شخصي شامل دون أي استعجال يضمن سلامتك.",
      linkText: "تشخيص إكلينيكي متأنٍ",
      icon: "Clock",
    },
    {
      id: "diagnostic-center",
      title: "مركز تشخيص ومختبر متكامل",
      description: "تحاليل مخبرية فورية في نفس اليوم، وتصوير بالموجات فوق الصوتية عالي الدقة، وأشعة رقمية متطورة.",
      linkText: "نتائج سريعة ودقيقة",
      icon: "Microscope",
    },
    {
      id: "patient-sanctuary",
      title: "ملاذ المريض الرقمي الآمن",
      description: "وصول سهل ومباشر إلى السجلات الطبية المشفرة، والروشتات الرقمية، والمتابعة العلاجية المستمرة.",
      linkText: "وصول رقمي آمن",
      icon: "ShieldCheck",
    },
    {
      id: "transparent-care",
      title: "شفافية تامة في الرعاية والرسوم",
      description: "رسوم كشف واضحة ومعلنة مسبقاً، ومسارات علاجية مبسطة، وتنسيق إداري سلس مع شركات التأمين الطبي.",
      linkText: "وضوح تام دون تكاليف خفية",
      icon: "FileText",
    },
  ];

  const standardsToDisplay = isAr ? arStandards : VELORA_STANDARDS;

  return (
    <section id="about" className="pt-4 pb-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Centered Section Header */}
        <MotionReveal delay={40}>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] dark:bg-[#142e26] border border-[#c4e3d3] dark:border-[#224d40] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] tracking-wider uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae]" />
              <span>{tr.standards.badge}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#111e1a] dark:text-white tracking-tight leading-snug">
              {tr.standards.title}
            </h2>

            <p className="text-sm sm:text-base text-[#3f4946] dark:text-[#a6c1b7] mt-2.5 leading-relaxed">
              {tr.standards.subtitle}
            </p>
          </div>
        </MotionReveal>

        {/* 4 Feature Cards in a row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {standardsToDisplay.map((feature, idx) => (
            <MotionReveal key={feature.id} delay={idx * 45} className="h-full">
              <div className="h-full bg-white dark:bg-[#0f221c] rounded-2xl p-6 border border-[#e2ece6] dark:border-[#1e3c33] hover:border-[#b8d5c8] dark:hover:border-[#2a5446] hover:shadow-md transition-all duration-200 flex flex-col justify-between group velora-card-lift">
                <div>
                  {/* Feature Icon */}
                  <div className="w-10 h-10 rounded-xl bg-[#e4f3ec] dark:bg-[#142e26] group-hover:bg-[#d5eae0] dark:group-hover:bg-[#1b3e34] flex items-center justify-center mb-5 transition-colors">
                    {getFeatureIcon(feature.icon)}
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-[#111e1a] dark:text-[#eef7f3] mb-2.5 leading-snug group-hover:text-[#155d53] dark:group-hover:text-[#52c2ae] transition-colors">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-[13px] text-[#5b6864] dark:text-[#8ea99e] leading-relaxed mb-6">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Link */}
                <button
                  onClick={() => onFeatureClick(feature)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] hover:text-[#104840] dark:hover:text-[#6ee7d2] transition-colors pt-3 border-t border-[#f0f5f2] dark:border-[#19352c] group/link cursor-pointer velora-btn-tactile"
                >
                  <span>{feature.linkText}</span>
                  <ArrowRight className={`w-3.5 h-3.5 transition-transform group-hover/link:translate-x-1 ${isAr ? "rotate-180 group-hover/link:-translate-x-1" : ""}`} />
                </button>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
