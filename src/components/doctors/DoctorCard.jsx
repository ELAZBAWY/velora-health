"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Calendar, Star } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getLocalizedDoctor } from "@/lib/localeHelpers";

export default function DoctorCard({ doctor }) {
  const { tr, isAr } = useApp();
  const doc = getLocalizedDoctor(doctor, isAr);

  const profileUrl = `/doctors/${doctor.slug || doctor.id}`;
  const bookingUrl = `/appointments/book?doctor=${doctor.slug || doctor.id}`;

  return (
    <div className="bg-white dark:bg-[#0f221c] rounded-2xl overflow-hidden border border-[#e2ece6] dark:border-[#1e3c33] hover:border-[#b8d5c8] dark:hover:border-[#2a5446] hover:shadow-lg transition-all duration-200 flex flex-col justify-between group velora-card-lift">
      <div>
        {/* Doctor Image Container */}
        <Link href={profileUrl} className="block relative w-full aspect-[4/3] bg-[#eef7f3] dark:bg-[#122822] overflow-hidden">
          <Image
            src={doc.image}
            alt={doc.name}
            fill
            className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.025]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 380px"
          />

          {/* Department Badge */}
          <div className="absolute top-3 left-3 rtl:left-auto rtl:right-3">
            <span className="inline-flex items-center text-[11px] font-semibold text-[#155d53] dark:text-[#52c2ae] bg-white/95 dark:bg-[#0f221c]/95 backdrop-blur-md px-2.5 py-1 rounded-full shadow-xs border border-[#e4ede7] dark:border-[#1e3c33]">
              {doc.department}
            </span>
          </div>

          {/* Rating Badge */}
          <div className="absolute bottom-3 right-3 rtl:right-auto rtl:left-3">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#111e1a] dark:text-[#eef7f3] bg-white/95 dark:bg-[#0f221c]/95 backdrop-blur-md px-2 py-0.5 rounded-full shadow-xs border border-[#e4ede7] dark:border-[#1e3c33]">
              <Star className="w-3 h-3 fill-[#d9a67b] text-[#d9a67b]" />
              <span>{doc.rating ? doc.rating.toFixed(2) : "4.98"}</span>
            </span>
          </div>
        </Link>

        {/* Doctor Bio and Info */}
        <div className="p-5 sm:p-6 pb-2">
          {/* Doctor Name */}
          <h3 className="text-lg sm:text-[19px] font-bold text-[#111e1a] dark:text-[#eef7f3] leading-tight group-hover:text-[#155d53] dark:group-hover:text-[#52c2ae] transition-colors">
            <Link href={profileUrl}>
              {doc.name}
            </Link>
          </h3>

          {/* Title / Role */}
          <p className="text-xs sm:text-[13px] font-medium text-[#155d53] dark:text-[#52c2ae] mt-1 leading-snug">
            {doc.title}
          </p>

          {/* Qualifications & Credentials */}
          <p className="text-xs text-[#5b6864] dark:text-[#8ea99e] mt-2 line-clamp-2 leading-relaxed min-h-[34px]">
            {doc.credentials}
          </p>

          {/* Location info */}
          <div className="mt-4 pt-3 border-t border-[#f0f5f2] dark:border-[#1e3c33] flex items-center gap-1.5 text-xs text-[#496459] dark:text-[#8ea99e]">
            <MapPin className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
            <span className="truncate">{doc.location}</span>
          </div>

          {/* Next Available Pill Box */}
          <div className="mt-2.5 bg-[#f0faf5] dark:bg-[#132d25] border border-[#d8ebe1] dark:border-[#1f4a3d] rounded-lg px-2.5 py-1.5 flex items-center gap-1.5 text-[11px] font-medium text-[#155d53] dark:text-[#52c2ae]">
            <Calendar className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
            <span className="truncate">{tr.doctors.nextAvailable} {doc.nextAvailable}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-5 sm:p-6 pt-3">
        <div className="grid grid-cols-2 gap-2.5">
          <Link
            href={profileUrl}
            className="w-full py-2 px-3 rounded-lg border border-[#cce4d8] dark:border-[#244b3e] hover:border-[#155d53] dark:hover:border-[#52c2ae] hover:bg-[#f2faf6] dark:hover:bg-[#16362c] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] text-center flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155d53] velora-btn-tactile"
          >
            {tr.doctors.viewProfile}
          </Link>

          <Link
            href={bookingUrl}
            className="w-full py-2 px-3 rounded-lg bg-[#155d53] hover:bg-[#104840] dark:bg-[#1b6b5f] dark:hover:bg-[#14544a] text-white text-xs font-semibold shadow-2xs text-center flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155d53] velora-btn-tactile"
          >
            {tr.doctors.bookConsultation}
          </Link>
        </div>
      </div>
    </div>
  );
}
