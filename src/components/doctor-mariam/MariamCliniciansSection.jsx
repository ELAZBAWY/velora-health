"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Users, ArrowRight } from "lucide-react";

export default function MariamCliniciansSection({ clinicians, onSelectClinician }) {
  return (
    <section className="py-14 sm:py-16 bg-[#eefdf6] border-t border-[#d8ebe1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] border border-[#c4e3d3] text-xs font-semibold text-[#155d53] tracking-wider uppercase mb-3">
              <Users className="w-3.5 h-3.5 text-[#155d53]" />
              <span>MULTIDISCIPLINARY COLLABORATION</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#111e1a] tracking-tight leading-snug">
              Associated Clinicians & Cross-Referrals
            </h2>
          </div>

          <Link
            href="/#doctors"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#155d53] hover:text-[#104840] transition-colors group pb-1"
          >
            <span>View All Specialists</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 3 Doctor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {clinicians.map((doc) => (
            <div
              key={doc.id}
              onClick={() => onSelectClinician(doc)}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-[#e2ece6] hover:border-[#b8d5c8] hover:shadow-xs transition-all duration-200 flex items-center gap-4 cursor-pointer group"
            >
              <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-[#d8ebe1] bg-[#f0faf5]">
                <Image
                  src={doc.image}
                  alt={doc.name}
                  fill
                  className="object-cover object-top transition-transform group-hover:scale-105"
                  sizes="56px"
                />
              </div>

              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-bold text-[#155d53] uppercase tracking-wider block truncate">
                  {doc.department}
                </span>
                <h3 className="text-sm font-bold text-[#111e1a] truncate group-hover:text-[#155d53] transition-colors">
                  {doc.name}
                </h3>
                <p className="text-[11px] text-[#5b6864] truncate">
                  {doc.subspecialty}
                </p>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#155d53] mt-1 group-hover:underline">
                  View Profile <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
