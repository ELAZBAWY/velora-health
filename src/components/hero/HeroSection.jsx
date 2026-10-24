"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Stethoscope,
  Calendar,
  Star,
  RefreshCw,
  Users,
  Award,
  Zap,
  Building2,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function HeroSection({ onFindDoctor, onBookAppointment }) {
  const { tr, isAr } = useApp();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [scheduleStatus, setScheduleStatus] = useState("94%");

  const handleRefreshTriage = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setScheduleStatus("96%");
    }, 600);
  };

  const getIndicatorIcon = (iconName) => {
    switch (iconName) {
      case "Users":
        return <Users className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />;
      case "Award":
        return <Award className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />;
      case "Zap":
        return <Zap className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />;
      case "Building2":
        return <Building2 className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />;
      default:
        return <Users className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />;
    }
  };

  const indicators = [
    { value: "45+", label: tr.hero.statConsultants, icon: "Users" },
    { value: "JCI", label: tr.hero.statAccredited, icon: "Award" },
    { value: isAr ? "فوري" : "Instant", label: tr.hero.statConfirmation, icon: "Zap" },
    { value: isAr ? "فرعان" : "2 Hubs", label: tr.hero.statHubs, icon: "Building2" },
  ];

  return (
    <section id="hero" className="relative pt-6 pb-12 lg:pt-10 lg:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start pr-0 lg:pr-6 rtl:pr-0 rtl:lg:pl-6">
            {/* Credibility Eyebrow Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] dark:bg-[#142e26] border border-[#c4e3d3] dark:border-[#224d40] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] tracking-wide mb-5 velora-animate-fade-up">
              <Sparkles className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae]" />
              <span>{tr.hero.badge}</span>
            </div>

            {/* Main Heading H1 */}
            <h1
              className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#111e1a] dark:text-white tracking-tight leading-[1.18] mb-4 velora-animate-fade-up"
              style={{ animationDelay: "80ms" }}
            >
              {tr.hero.titlePre}
              <span className="text-[#155d53] dark:text-[#52c2ae]">{tr.hero.titleAccent}</span>
            </h1>

            {/* Supporting Paragraph */}
            <p
              className="text-base sm:text-lg text-[#3f4946] dark:text-[#a6c1b7] leading-relaxed mb-7 max-w-xl velora-animate-fade-up"
              style={{ animationDelay: "160ms" }}
            >
              {tr.hero.description}
            </p>

            {/* Dual CTAs */}
            <div
              className="flex flex-wrap items-center gap-3 sm:gap-4 mb-10 w-full sm:w-auto velora-animate-fade-up"
              style={{ animationDelay: "240ms" }}
            >
              {/* Primary CTA */}
              <button
                onClick={onFindDoctor}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#155d53] hover:bg-[#104840] dark:bg-[#1b6b5f] dark:hover:bg-[#14544a] velora-btn-tactile text-white text-sm font-semibold px-5 py-3 shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155d53] cursor-pointer"
              >
                <Stethoscope className="w-4 h-4" />
                <span>{tr.hero.primaryCta}</span>
              </button>

              {/* Secondary CTA */}
              <Link
                href="/appointments/book"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#d5eae0] dark:bg-[#16352c] hover:bg-[#c6e4d5] dark:hover:bg-[#1f473c] velora-btn-tactile text-[#155d53] dark:text-[#52c2ae] text-sm font-semibold px-5 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155d53] cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />
                <span>{tr.common.bookAppointment}</span>
              </Link>
            </div>

            {/* 4 Compact Trust Indicators */}
            <div
              className="w-full pt-6 border-t border-[#d8ebe1] dark:border-[#1e3c33] velora-animate-fade-up"
              style={{ animationDelay: "320ms" }}
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-3">
                {indicators.map((indicator, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <div className="p-1.5 rounded-md bg-[#e0f1e8] dark:bg-[#142e26] text-[#155d53] dark:text-[#52c2ae] shrink-0 mt-0.5">
                      {getIndicatorIcon(indicator.icon)}
                    </div>
                    <div>
                      <div className="font-bold text-base text-[#111e1a] dark:text-white leading-tight">
                        {indicator.value}
                      </div>
                      <div className="text-xs text-[#5b6864] dark:text-[#8ea99e] font-medium leading-tight mt-0.5">
                        {indicator.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Container */}
          <div
            className="lg:col-span-5 relative flex justify-center velora-animate-scale-in"
            style={{ animationDelay: "150ms" }}
          >
            <div className="relative w-full max-w-[480px] aspect-[4/4.2] rounded-3xl overflow-hidden border-2 border-white/80 dark:border-[#1e3c33] shadow-md transition-shadow duration-300 hover:shadow-lg">
              <Image
                src="/images/hero-doctors.jpg"
                alt="VELORA Senior Consultants consulting with digital diagnostic records"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 480px"
              />

              {/* Gradient lighting overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />

              {/* Floating Rating Panel (Top Corner) */}
              <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4 bg-white/95 dark:bg-[#0f221c]/95 backdrop-blur-md rounded-xl p-2.5 px-3.5 border border-[#e6eae7] dark:border-[#1e3c33] shadow-sm flex items-center gap-2.5 transition-transform duration-200 hover:scale-[1.02]">
                <div className="w-7 h-7 rounded-lg bg-[#fff6e8] dark:bg-[#261f14] flex items-center justify-center shrink-0">
                  <Star className="w-4 h-4 fill-[#d9a67b] text-[#d9a67b]" />
                </div>
                <div>
                  <div className="font-bold text-xs text-[#111e1a] dark:text-[#eef7f3] leading-tight flex items-center gap-1">
                    4.9 / 5.0
                  </div>
                  <div className="text-[10px] text-[#5b6864] dark:text-[#8ea99e] font-medium leading-tight">
                    {isAr ? "12,400+ تقييم موثق" : "12,400+ Verified Reviews"}
                  </div>
                </div>
              </div>

              {/* Bottom Operating Triage Availability Overlay */}
              <div className="absolute bottom-3 left-3 right-3 bg-white/95 dark:bg-[#0f221c]/95 backdrop-blur-md rounded-xl p-3 px-3.5 border border-[#e6eae7] dark:border-[#1e3c33] shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="relative flex h-2.5 w-2.5 shrink-0">
                      <span className="velora-pulse-subtle absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <div className="min-w-0">
                      <div className="text-[9px] uppercase tracking-wider font-bold text-[#155d53] dark:text-[#52c2ae]">
                        {isAr ? "نظام التنسيق الطبي المباشر" : "LIVE OPERATING TRIAGE"}
                      </div>
                      <div className="text-xs sm:text-[13px] font-semibold text-[#111e1a] dark:text-[#eef7f3] truncate">
                        {isAr
                          ? `انتظام العيادات اليوم: ${scheduleStatus}`
                          : `Today's Clinic Availability: ${scheduleStatus} on schedule`}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleRefreshTriage}
                    title="Refresh schedule status"
                    className="p-1.5 rounded-lg text-[#5b6864] dark:text-[#8ea99e] hover:text-[#155d53] dark:hover:text-[#52c2ae] hover:bg-[#eefdf6] dark:hover:bg-[#142e26] transition-colors focus:outline-none cursor-pointer velora-btn-tactile"
                    aria-label="Refresh live operating triage schedule"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 transition-transform duration-500 ${
                        isRefreshing ? "animate-spin text-[#155d53] dark:text-[#52c2ae]" : ""
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
