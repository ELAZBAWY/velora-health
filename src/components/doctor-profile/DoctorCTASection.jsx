"use client";

import React from "react";
import Link from "next/link";
import { Calendar, PhoneCall, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function DoctorCTASection({ doctor, onBookAppointment }) {
  const { isAr } = useApp();
  const doctorSlug = doctor?.slug || doctor?.id || "layla-mostafa";
  const doctorName = doctor?.name || (isAr ? "استشاري أول" : "Senior Consultant");
  const doctorPhone = doctor?.phone || "+20 2 2480 1982";

  return (
    <section className="py-14 sm:py-16 bg-[#eefdf6] dark:bg-[#091612] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="relative overflow-hidden rounded-3xl bg-[#134e44] dark:bg-[#0f342d] text-white p-8 sm:p-10 lg:p-12 shadow-lg border border-[#1b6357] dark:border-[#1e4e44]">
          {/* Subtle decorative concentric organic background waves */}
          <div className="absolute inset-0 pointer-events-none opacity-10">
            <svg
              viewBox="0 0 1000 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full object-cover"
              aria-hidden="true"
            >
              <circle cx="920" cy="200" r="320" stroke="#ffffff" strokeWidth="2" />
              <circle cx="920" cy="200" r="220" stroke="#ffffff" strokeWidth="1.5" />
              <circle cx="920" cy="200" r="140" stroke="#ffffff" strokeWidth="1" />
            </svg>
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1e6659] dark:bg-[#15463d] border border-[#2b796b] text-xs font-semibold text-[#acf0e0] tracking-wide mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[#acf0e0]" />
                <span>{isAr ? "جدول المواعيد السريرية النشط 2026" : "ACTIVE CLINICAL SCHEDULE 2026"}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-white leading-tight mb-3">
                {isAr ? `احجز جلسة استشارة متأنية مع ${doctorName}` : `Schedule an Unhurried Consultation with ${doctorName}`}
              </h2>

              <p className="text-sm sm:text-base text-[#cce8dc] leading-relaxed max-w-xl">
                {isAr
                  ? "تشخيص تخصصي شامل وتقييم سريري مخصص ورعاية إنسانية راقية متوافقة مع أعلى معايير الجودة الدولية JCI."
                  : "Comprehensive specialized diagnostics, tailored evaluation, and compassionate care aligned with international JCI clinical standards."}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3.5 sm:w-auto w-full shrink-0">
              <Link
                href={`/appointments/book?doctor=${doctorSlug}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#fcdbc6] hover:bg-[#fad0b5] active:scale-[0.98] text-[#24312d] text-sm sm:text-base font-bold px-7 py-3.5 shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fcdbc6]"
              >
                <Calendar className="w-4 h-4 text-[#24312d]" />
                <span>{isAr ? "احجز موعدك الآن" : "Book Appointment Now"}</span>
              </Link>

              <a
                href={`tel:${doctorPhone.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#1c5d52]/70 hover:bg-[#1c5d52] border border-[#2d796c] active:scale-[0.98] text-white text-sm font-semibold px-6 py-3 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#acf0e0]"
              >
                <PhoneCall className="w-4 h-4 text-[#acf0e0]" />
                <span>{isAr ? `الاتصال بمنسق العيادة · ${doctorPhone}` : `Call Clinic Coordinator · ${doctorPhone}`}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
