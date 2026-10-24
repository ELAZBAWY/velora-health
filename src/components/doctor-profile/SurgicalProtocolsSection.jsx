"use client";

import React from "react";
import {
  Sparkles,
  ArrowRight,
  Clock,
  ShieldCheck,
  Eye,
  Microscope,
  Activity,
  Wind,
  Hand,
  Layers,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function SurgicalProtocolsSection({
  protocols = [],
  onSelectProtocol,
  sectionTitle,
  sectionSubtitle,
  badgeLabel,
}) {
  const { isAr } = useApp();

  const getProtocolIcon = (iconName) => {
    switch (iconName) {
      case "Microscope":
        return <Microscope className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      case "Eye":
        return <Eye className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      case "Sparkles":
        return <Sparkles className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      case "Activity":
        return <Activity className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      case "Wind":
        return <Wind className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      case "Hand":
        return <Hand className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
      default:
        return <Layers className="w-5 h-5 text-[#155d53] dark:text-[#52c2ae]" />;
    }
  };

  const protocolList = protocols || [];

  return (
    <section id="protocols" className="py-14 sm:py-16 bg-[#eefdf6] dark:bg-[#091612] border-t border-[#d8ebe1] dark:border-[#1e3c33] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] dark:bg-[#15342a] border border-[#c4e3d3] dark:border-[#1e483a] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] tracking-wider uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae]" />
              <span>{badgeLabel || (isAr ? "التركيز السريري وأجنحة الإجراءات" : "CLINICAL FOCUS & PROCEDURAL SUITES")}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111e1a] dark:text-white tracking-tight leading-snug">
              {sectionTitle || (isAr ? "البروتوكولات السريرية والعلاجات التخصصية" : "Specialized Clinical Protocols & Treatments")}
            </h2>
            <p className="text-sm text-[#3f4946] dark:text-[#a3b8b0] mt-2 max-w-2xl leading-relaxed">
              {sectionSubtitle ||
                (isAr
                  ? "إجراءات مقننة قائمة على الدلائل السريرية تُنفذ داخل أجنحة فيلورا الطبية المتقدمة."
                  : "Standardized, evidence-based procedures executed within VELORA's modern clinical suites.")}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-end">
            <span className="text-[11px] font-medium text-[#496459] dark:text-[#a3b8b0] bg-[#eef7f3] dark:bg-[#15342a] border border-[#d8ebe1] dark:border-[#1e483a] px-2.5 py-1 rounded-full">
              {isAr ? "معايير بروتوكول JCI" : "JCI Standard Protocol Tier"}
            </span>
            <span className="text-[11px] font-medium text-[#155d53] dark:text-[#52c2ae] bg-[#d5eae0] dark:bg-[#15342a] border border-[#bdddc9] dark:border-[#1e483a] px-2.5 py-1 rounded-full">
              {isAr ? "مسار سريري معتمد" : "Verified Clinical Pathway"}
            </span>
          </div>
        </div>

        {/* Protocols Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {protocolList.map((protocol, pIdx) => {
            const protoNumber = protocol.number || String(pIdx + 1);
            return (
              <div
                key={protoNumber}
                className="bg-white dark:bg-[#0f221c] rounded-2xl p-6 border border-[#e2ece6] dark:border-[#1e3c33] hover:border-[#b8d5c8] dark:hover:border-[#52c2ae] hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  {/* Header row: Icon & Number Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#e4f3ec] dark:bg-[#15342a] group-hover:bg-[#d5eae0] dark:group-hover:bg-[#1e483a] flex items-center justify-center shrink-0 transition-colors">
                      {getProtocolIcon(protocol.icon)}
                    </div>

                    <span className="text-[11px] font-semibold text-[#155d53] dark:text-[#52c2ae] bg-[#eef7f3] dark:bg-[#15342a] border border-[#d8ebe1] dark:border-[#1e483a] px-2.5 py-0.5 rounded-md">
                      {isAr ? `بروتوكول رقم ${protoNumber}` : `Protocol #${protoNumber}`}
                    </span>
                  </div>

                  {/* Procedure Title */}
                  <h3 className="text-base font-bold text-[#111e1a] dark:text-white mb-2 leading-snug group-hover:text-[#155d53] dark:group-hover:text-[#52c2ae] transition-colors">
                    {protoNumber}. {protocol.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-[#5b6864] dark:text-[#a3b8b0] leading-relaxed mb-5">
                    {protocol.description}
                  </p>
                </div>

                <div>
                  {/* Duration & Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 py-3 border-t border-[#f0f5f2] dark:border-[#1e3c33] text-xs">
                    <div className="flex items-center gap-1.5 text-[#496459] dark:text-[#a3b8b0] font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae]" />
                      <span>{protocol.duration || (isAr ? "30-45 دقيقة" : "30-45 Minutes")}</span>
                    </div>

                    {protocol.badge && (
                      <span className="text-[10px] font-medium text-[#155d53] dark:text-[#52c2ae] bg-[#eef7f3] dark:bg-[#15342a] px-2 py-0.5 rounded border border-[#d8ebe1] dark:border-[#1e483a]">
                        {protocol.badge}
                      </span>
                    )}
                  </div>

                  {/* Action Link */}
                  <button
                    type="button"
                    onClick={() => onSelectProtocol(protocol)}
                    className="w-full mt-2 inline-flex items-center justify-between text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] hover:text-[#104840] dark:hover:text-[#84e0ce] pt-2 border-t border-[#edf3ef] dark:border-[#1e3c33] group/btn cursor-pointer"
                  >
                    <span>{protocol.actionText || (isAr ? "تفاصيل البروتوكول" : "Protocol Specimen")}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1 rtl:rotate-180 rtl:group-hover/btn:-translate-x-1" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
