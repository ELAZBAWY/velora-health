"use client";

import React from "react";
import Image from "next/image";
import {
  MapPin,
  Calendar,
  Award,
  Phone,
  Clock,
  Sparkles,
  Building2,
  CheckCircle2,
} from "lucide-react";

export default function MariamOverviewHeader({ doctor, onBookAppointment }) {
  return (
    <section className="pt-6 pb-10 bg-[#eefdf6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Doctor Profile Card (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-7 border border-[#e2ece6] shadow-xs">
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              {/* Doctor Portrait */}
              <div className="relative w-full sm:w-44 h-56 sm:h-60 rounded-2xl overflow-hidden shrink-0 border-2 border-white shadow-sm bg-[#e8f5ee]">
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 100vw, 180px"
                />

                {/* Bottom pill badge on portrait */}
                <div className="absolute bottom-2.5 left-2 right-2 bg-white/95 backdrop-blur-md rounded-lg py-1 px-2 border border-[#d6e7de] text-center shadow-xs">
                  <span className="text-[10px] font-bold text-[#155d53] flex items-center justify-center gap-1">
                    <Award className="w-3 h-3 text-[#155d53]" />
                    JCI Accredited Specialist
                  </span>
                </div>
              </div>

              {/* Profile Details */}
              <div className="flex-1 min-w-0">
                {/* 3 Top Badges */}
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  <span className="inline-flex items-center text-[11px] font-semibold text-[#155d53] bg-[#d5eae0] border border-[#bdddc9] px-2.5 py-0.5 rounded-full">
                    Senior Dental Consultant
                  </span>
                  <span className="inline-flex items-center text-[11px] font-medium text-[#496459] bg-[#eef7f3] border border-[#d8ebe1] px-2.5 py-0.5 rounded-full">
                    FDSRCS (England)
                  </span>
                  <span className="inline-flex items-center text-[11px] font-medium text-[#496459] bg-[#eef7f3] border border-[#d8ebe1] px-2.5 py-0.5 rounded-full">
                    12+ Years Exp.
                  </span>
                </div>

                {/* Doctor Name */}
                <h1 className="text-2xl sm:text-3xl font-bold text-[#111e1a] tracking-tight leading-tight">
                  {doctor.name}
                </h1>

                {/* Role / Subtitle */}
                <p className="text-xs sm:text-[13px] font-semibold text-[#155d53] mt-1 leading-snug">
                  {doctor.title}
                </p>

                {/* Department & Suite Pin */}
                <div className="flex items-start gap-1.5 text-xs text-[#5b6864] mt-2.5 pt-2.5 border-t border-[#edf3ef]">
                  <Building2 className="w-3.5 h-3.5 text-[#155d53] shrink-0 mt-0.5" />
                  <span className="leading-snug">{doctor.location}</span>
                </div>

                {/* Bio snippet */}
                <p className="text-xs text-[#4d5e57] mt-2 leading-relaxed">
                  {doctor.shortBio}
                </p>

                {/* 3 Metrics Cards */}
                <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-[#edf3ef]">
                  <div className="bg-[#f8fbf9] rounded-xl p-2 text-center border border-[#e4ede7]">
                    <div className="text-base sm:text-lg font-bold text-[#111e1a]">
                      {doctor.yearsActive}
                    </div>
                    <div className="text-[10px] text-[#5b6864] font-medium leading-tight">
                      Years Practice
                    </div>
                  </div>

                  <div className="bg-[#f8fbf9] rounded-xl p-2 text-center border border-[#e4ede7]">
                    <div className="text-base sm:text-lg font-bold text-[#111e1a]">
                      {doctor.appointmentsDone}
                    </div>
                    <div className="text-[10px] text-[#5b6864] font-medium leading-tight">
                      Appointments Done
                    </div>
                  </div>

                  <div className="bg-[#f8fbf9] rounded-xl p-2 text-center border border-[#e4ede7]">
                    <div className="text-base sm:text-lg font-bold text-[#155d53]">
                      Guy&apos;s
                    </div>
                    <div className="text-[10px] text-[#5b6864] font-medium leading-tight">
                      London Fellowship
                    </div>
                  </div>
                </div>

                {/* 4 Expertise Pills */}
                <div className="flex flex-wrap gap-1.5 mt-3.5">
                  {doctor.expertiseTags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-medium text-[#2d3a36] bg-[#eef7f3] border border-[#d8ebe1] px-2 py-0.5 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Consultation Panel (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-5 sm:p-6 border border-[#dcebe3] shadow-xs">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#edf3ef]">
              <div>
                <h3 className="text-xs font-bold text-[#111e1a] tracking-wider uppercase">
                  {doctor.tariff.title}
                </h3>
                <p className="text-[11px] text-[#5b6864] mt-0.5">
                  {doctor.tariff.subtitle}
                </p>
              </div>
              <span className="text-[10px] font-semibold text-[#155d53] bg-[#eef7f3] border border-[#d8ebe1] px-2 py-0.5 rounded">
                Transparent Rates
              </span>
            </div>

            {/* Tariff Rows */}
            <div className="divide-y divide-[#edf3ef] my-3">
              {doctor.tariff.items.map((item, idx) => (
                <div key={idx} className="py-2.5 flex items-center justify-between">
                  <div className="pr-3">
                    <div className="text-xs font-bold text-[#111e1a]">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-[#5b6864]">
                      {item.detail}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[10px] text-[#5b6864] mr-1">{item.currency}</span>
                    <span className="text-lg font-bold text-[#155d53]">{item.price}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Availability Box */}
            <div className="bg-[#f0faf5] rounded-xl p-3 border border-[#d6ebe0] flex items-center gap-2.5 text-xs text-[#2d3a36] mb-4">
              <Calendar className="w-4 h-4 text-[#155d53] shrink-0" />
              <div>
                <div className="text-[10px] font-bold text-[#155d53] uppercase tracking-wide">
                  Earliest Available Appointment:
                </div>
                <div className="font-semibold text-[#111e1a]">
                  {doctor.tariff.nextSlot}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2">
              <button
                onClick={onBookAppointment}
                className="w-full py-3 px-4 rounded-xl bg-[#155d53] hover:bg-[#104840] active:scale-[0.98] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-xs transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155d53]"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment with Dr. Mariam</span>
              </button>

              <a
                href={`tel:${doctor.phone.replace(/[^0-9+]/g, "")}`}
                className="w-full py-2.5 px-4 rounded-xl bg-[#e8f4ee] hover:bg-[#dcefe5] text-xs font-semibold text-[#155d53] flex items-center justify-center gap-2 transition-colors border border-[#cbe2d7]"
              >
                <Phone className="w-3.5 h-3.5 text-[#155d53]" />
                <span>Direct Reception Desk: {doctor.phone}</span>
              </a>
            </div>

            {/* Bottom Suite & Location */}
            <div className="mt-4 pt-3 border-t border-[#edf3ef] flex items-center justify-between text-[11px] text-[#5b6864]">
              <div className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#155d53]" />
                <span>{doctor.suiteAddress}</span>
              </div>
              <span className="font-semibold text-[#111e1a]">{doctor.suite}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
