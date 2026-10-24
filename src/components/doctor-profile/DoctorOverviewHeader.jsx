"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Calendar,
  Star,
  Award,
  ShieldCheck,
  Clock,
  Phone,
  CheckCircle2,
  Sparkles,
  Zap,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function DoctorOverviewHeader({ doctor, onBookAppointment }) {
  const { isAr } = useApp();

  return (
    <section className="pt-6 pb-10 bg-[#eefdf6] dark:bg-[#091612] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Doctor Profile & Credentials (7 cols) */}
          <div className="lg:col-span-7 flex flex-col md:flex-row gap-6 items-start">
            {/* Doctor Portrait */}
            <div className="relative w-full md:w-52 md:h-64 sm:w-48 sm:h-60 h-72 rounded-2xl overflow-hidden shrink-0 border-2 border-white dark:border-[#1e3c33] shadow-md bg-[#e3f2ea] dark:bg-[#132c24]">
              <Image
                src={doctor.image}
                alt={doctor.name}
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 240px"
              />

              {/* Bottom pill badge on portrait */}
              <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-white/95 dark:bg-[#0f221c]/95 backdrop-blur-md rounded-lg py-1 px-2 border border-[#d6e7de] dark:border-[#1e3c33] text-center shadow-xs">
                <span className="text-[10px] font-bold text-[#155d53] dark:text-[#52c2ae] flex items-center justify-center gap-1">
                  <Award className="w-3 h-3 text-[#155d53] dark:text-[#52c2ae]" />
                  {isAr ? "استشاري معتمد دولياً (JCI)" : "JCI Accredited Consultant"}
                </span>
              </div>
            </div>

            {/* Doctor Info & Metrics */}
            <div className="flex-1 min-w-0">
              {/* Badges row */}
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#d5eae0] dark:bg-[#15342a] border border-[#bdddc9] dark:border-[#1e483a] text-[11px] font-bold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wide">
                  <Sparkles className="w-3 h-3 text-[#155d53] dark:text-[#52c2ae]" />
                  {doctor.facultyBadge || (isAr ? "عضو هيئة التدريس واستشاري أول" : "FACULTY & CONSULTANT SPECIALIST")}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white dark:bg-[#0f221c] border border-[#cbe2d7] dark:border-[#1e3c33] text-[11px] font-medium text-[#496459] dark:text-[#a3b8b0]">
                  {isAr ? "معتمد من JCI" : "JCI Accredited"}
                </span>
              </div>

              {/* Specialty Pill */}
              <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#155d53] dark:text-[#52c2ae] bg-[#e6f4ed] dark:bg-[#15342a] px-2.5 py-0.5 rounded-md mb-2">
                {(doctor.department || "CLINICAL MEDICINE").toUpperCase()}
              </div>

              {/* Doctor Name */}
              <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#111e1a] dark:text-white tracking-tight leading-tight">
                {doctor.name}
              </h1>

              {/* Subtitle / Credentials */}
              <p className="text-xs sm:text-[13px] font-semibold text-[#155d53] dark:text-[#52c2ae] mt-1 leading-snug">
                {doctor.credentials}
              </p>

              {/* Scope narrative */}
              <p className="text-xs text-[#4d5e57] dark:text-[#a3b8b0] mt-2.5 leading-relaxed">
                {doctor.shortBio}
              </p>

              {/* Location pin */}
              <div className="flex items-center gap-1.5 text-xs text-[#3f4946] dark:text-[#a3b8b0] mt-3.5 pt-3 border-t border-[#d8ebe1] dark:border-[#1e3c33]">
                <MapPin className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
                <span className="truncate">{doctor.location}</span>
              </div>

              {/* 3 Metrics Cards */}
              <div className="grid grid-cols-3 gap-2.5 mt-4">
                <div className="bg-white dark:bg-[#0f221c] rounded-xl p-2.5 text-center border border-[#e2ece6] dark:border-[#1e3c33] shadow-2xs">
                  <div className="text-base sm:text-lg font-bold text-[#111e1a] dark:text-white">
                    {doctor.yearsActive}
                  </div>
                  <div className="text-[10px] text-[#5b6864] dark:text-[#a3b8b0] font-medium leading-tight mt-0.5">
                    {isAr ? "سنوات خبرة سريرية" : "Years Active Practice"}
                  </div>
                </div>

                <div className="bg-white dark:bg-[#0f221c] rounded-xl p-2.5 text-center border border-[#e2ece6] dark:border-[#1e3c33] shadow-2xs">
                  <div className="text-base sm:text-lg font-bold text-[#111e1a] dark:text-white flex items-center justify-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-[#d9a67b] text-[#d9a67b]" />
                    <span>{doctor.rating.toFixed(2)}</span>
                  </div>
                  <div className="text-[10px] text-[#5b6864] dark:text-[#a3b8b0] font-medium leading-tight mt-0.5">
                    {isAr ? `${doctor.reviewsCount}+ تقييم موثق` : `${doctor.reviewsCount}+ Verified Reviews`}
                  </div>
                </div>

                <div className="bg-white dark:bg-[#0f221c] rounded-xl p-2.5 text-center border border-[#e2ece6] dark:border-[#1e3c33] shadow-2xs">
                  <div className="text-base sm:text-lg font-bold text-[#111e1a] dark:text-white">
                    {doctor.patientSatisfaction || "99.4%"}
                  </div>
                  <div className="text-[10px] text-[#5b6864] dark:text-[#a3b8b0] font-medium leading-tight mt-0.5">
                    {isAr ? "نسبة رضا المرضى" : "Patient Satisfaction"}
                  </div>
                </div>
              </div>

              {/* 3 Specialty Tags */}
              <div className="flex flex-wrap gap-1.5 mt-3.5">
                {(doctor.focusAreas || doctor.expertiseTags || [
                  "Comprehensive Diagnostics",
                  "Consultant Level Care",
                  "Personalized Protocol"
                ]).slice(0, 3).map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[10px] font-medium text-[#2d3a36] dark:text-[#c5ded4] bg-[#eef7f3] dark:bg-[#132c24] border border-[#d8ebe1] dark:border-[#1e3c33] px-2 py-0.5 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Appointment Booking Panel (5 cols) */}
          <div className="lg:col-span-5">
            <div className="bg-white dark:bg-[#0f221c] rounded-2xl p-5 sm:p-6 border border-[#dcebe3] dark:border-[#1e3c33] shadow-[0_10px_30px_-8px_rgba(20,80,68,0.07)]">
              {/* Header status */}
              <div className="flex items-center justify-between pb-3.5 border-b border-[#edf3ef] dark:border-[#1e3c33]">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
                  </span>
                  <span className="text-xs font-semibold text-[#111e1a] dark:text-white">
                    {isAr ? "نستقبل المرضى الجدد" : "Accepting New Patients"}
                  </span>
                </div>
                <span className="text-[11px] font-medium text-[#155d53] dark:text-[#52c2ae] bg-[#eef7f3] dark:bg-[#15342a] px-2 py-0.5 rounded-md border border-[#d6ebe0] dark:border-[#1e483a]">
                  {isAr ? "حضوري واستشارة عن بُعد" : "In-Person & Telehealth"}
                </span>
              </div>

              {/* Consultation Fee & Details Box */}
              <div className="mt-4 p-3.5 rounded-xl bg-[#f8fbf9] dark:bg-[#132c24] border border-[#e4ede7] dark:border-[#1e3c33] flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#111e1a] dark:text-white">
                    {doctor.consultationDuration}
                  </div>
                  <div className="text-[11px] text-[#5b6864] dark:text-[#a3b8b0] mt-0.5">
                    {isAr ? "تشخيص شامل وخطة علاجية" : "Comprehensive Diagnostics & Plan"}
                  </div>
                  <div className="text-[10px] font-medium text-[#155d53] dark:text-[#52c2ae] mt-1 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-[#155d53] dark:text-[#52c2ae]" />
                    {doctor.includesFeature || (isAr ? "يشمل التقييم السريري الشامل" : "Clinical Assessment Included")}
                  </div>
                </div>

                <div className="text-right rtl:text-left">
                  <div className="text-xl sm:text-2xl font-bold text-[#155d53] dark:text-[#52c2ae]">
                    {doctor.consultationFee}
                  </div>
                  <div className="text-[10px] text-[#6d7e77] dark:text-[#8ba298]">
                    {isAr ? "كشف استشاري معتمد" : "Standard Consultation"}
                  </div>
                </div>
              </div>

              {/* Timing & Urgent Note */}
              <div className="mt-3.5 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-[#2d3a36] dark:text-[#c5ded4]">
                  <Calendar className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
                  <span className="font-semibold text-[#111e1a] dark:text-white">
                    {isAr ? "أقرب موعد متاح:" : "Next Available:"}
                  </span>
                  <span className="text-[#155d53] dark:text-[#52c2ae] font-medium">{doctor.nextAvailable}</span>
                </div>

                <div className="flex items-start gap-2 text-[11px] text-[#4d5e57] dark:text-[#c5ded4] bg-[#f0faf5] dark:bg-[#15342a] p-2 rounded-lg border border-[#d8ebe1] dark:border-[#1e483a]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0 mt-0.5" />
                  <span>{doctor.urgentNotice}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-4 space-y-2">
                <Link
                  href={`/appointments/book?doctor=${doctor.slug || doctor.id}`}
                  className="w-full py-3 px-4 rounded-xl bg-[#155d53] hover:bg-[#104840] active:scale-[0.98] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-xs transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155d53]"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{isAr ? `حجز استشارة مع ${doctor.name}` : `Book Consultation with ${doctor.name}`}</span>
                </Link>

                <a
                  href={`tel:${doctor.phone.replace(/\s+/g, "")}`}
                  className="w-full py-2.5 px-4 rounded-xl border border-[#cce2d7] dark:border-[#1e3c33] hover:border-[#155d53] dark:hover:border-[#52c2ae] hover:bg-[#f0faf5] dark:hover:bg-[#15342a] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{isAr ? `الاتصال بمنسق العيادة · ${doctor.phone}` : `Call Clinic Coordinator · ${doctor.phone}`}</span>
                </a>
              </div>

              {/* Location Schedule & Mini Map preview */}
              <div className="mt-4 pt-3.5 border-t border-[#edf3ef] dark:border-[#1e3c33]">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-semibold text-[#111e1a] dark:text-white">
                    {isAr ? "جدول الفروع:" : "Location Schedule:"}
                  </span>
                  <span className="text-[11px] text-[#5b6864] dark:text-[#a3b8b0]">
                    {doctor.locationSchedule || (isAr ? "القاهرة الجديدة · الشيخ زايد" : "New Cairo · Sheikh Zayed")}
                  </span>
                </div>

                {/* Architectural Mini Map graphic */}
                <div className="relative w-full h-20 rounded-xl overflow-hidden border border-[#d8ebe1] dark:border-[#1e3c33] bg-[#eaf4ef] dark:bg-[#0c1a15] flex items-center justify-center p-2">
                  <svg
                    viewBox="0 0 300 80"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute inset-0 w-full h-full opacity-40"
                    aria-hidden="true"
                  >
                    <path d="M0 20 H300 M0 50 H300 M50 0 V80 M150 0 V80 M240 0 V80" stroke="#b8d5c8" strokeWidth="1" />
                    <path d="M-10 70 Q 100 20 200 60 T 310 10" stroke="#8cb8a3" strokeWidth="2.5" />
                  </svg>
                  <div className="relative z-10 bg-white/95 dark:bg-[#0f221c]/95 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#cce2d7] dark:border-[#1e3c33] shadow-xs flex items-center gap-2 text-center">
                    <MapPin className="w-3.5 h-3.5 text-[#ba1a1a] shrink-0" />
                    <span className="text-[11px] font-semibold text-[#111e1a] dark:text-white">
                      {doctor.suiteAddress || (isAr ? "قطعة 77، شارع التسعين الشمالي، القاهرة الجديدة" : "Plot 77, North 90th St, New Cairo")} ({doctor.suite || (isAr ? "جناح 304" : "Suite 304")})
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
