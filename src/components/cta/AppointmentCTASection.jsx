"use client";

import React from "react";
import Link from "next/link";
import { Calendar, PhoneCall, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import MotionReveal from "@/components/common/MotionReveal";

export default function AppointmentCTASection({ onBookAppointment }) {
  const { tr, isAr } = useApp();

  return (
    <section className="pt-2 pb-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <MotionReveal delay={40}>
          <div className="relative overflow-hidden rounded-3xl bg-[#134e44] dark:bg-[#0d342d] text-white p-8 sm:p-10 lg:p-14 shadow-lg border border-[#1b6357] dark:border-[#17483e] velora-card-lift">
            {/* Subtle decorative concentric organic background waves */}
            <div className="absolute inset-0 pointer-events-none opacity-10">
              <svg
                viewBox="0 0 1000 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full object-cover"
                aria-hidden="true"
              >
                <circle cx="900" cy="200" r="350" stroke="#ffffff" strokeWidth="2" />
                <circle cx="900" cy="200" r="260" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="900" cy="200" r="170" stroke="#ffffff" strokeWidth="1" />
                <path
                  d="M-50 300 Q 250 150 600 350 T 1100 250"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
              {/* Left Content */}
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1e6659] border border-[#2b796b] text-xs font-semibold text-[#acf0e0] tracking-wide mb-4">
                  <Sparkles className="w-3.5 h-3.5 text-[#acf0e0]" />
                  <span>{tr.cta.badge}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight mb-3">
                  {tr.cta.title}
                </h2>

                <p className="text-sm sm:text-base text-[#cce8dc] leading-relaxed max-w-xl">
                  {tr.cta.subtitle}
                </p>
              </div>

              {/* Right Stacked CTA Buttons */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3.5 sm:w-auto w-full shrink-0">
                {/* Primary Peach Button */}
                <Link
                  href="/appointments/book"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#fcdbc6] hover:bg-[#fad0b5] velora-btn-tactile text-[#24312d] text-sm sm:text-base font-bold px-7 py-3.5 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fcdbc6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#134e44] cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#24312d]" />
                  <span>{tr.common.bookAppointment}</span>
                </Link>

                {/* Secondary Call Helpline Button */}
                <a
                  href="tel:19820"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#1c5d52]/70 hover:bg-[#1c5d52] border border-[#2d796c] velora-btn-tactile text-[#ffffff] text-sm font-semibold px-6 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#acf0e0] cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-[#acf0e0]" />
                  <span>{isAr ? "الخط الساخن المباشر 19820" : "Call Urgent Helpline 19820"}</span>
                </a>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
