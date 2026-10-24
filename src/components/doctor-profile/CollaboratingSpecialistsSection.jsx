"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Users, ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function CollaboratingSpecialistsSection({ doctors = [], onSelectDoctor }) {
  const { isAr } = useApp();
  const doctorList = doctors || [];

  if (doctorList.length === 0) return null;

  return (
    <section className="py-14 sm:py-16 bg-[#eefdf6] dark:bg-[#091612] border-t border-[#d8ebe1] dark:border-[#1e3c33] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] dark:bg-[#15342a] border border-[#c4e3d3] dark:border-[#1e483a] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] tracking-wider uppercase mb-3">
            <Users className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae]" />
            <span>{isAr ? "فريق طبي متكامل ومتعدد التخصصات" : "INTEGRATED MULTIDISCIPLINARY TEAM"}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-[#111e1a] dark:text-white tracking-tight leading-snug">
            {isAr ? "الاستشاريون المتعاونون في فيلورا" : "Collaborating Specialists at VELORA Health"}
          </h2>

          <p className="text-sm text-[#3f4946] dark:text-[#a3b8b0] mt-2 leading-relaxed">
            {isAr
              ? "تتكامل الحالات السريرية المعقدة بانتظام مع نخبة استشاريي فيلورا في طب الأطفال، وجراحة الفم والأسنان، وأمراض القلب، والأمراض الجلدية، والجراحة التجميلية والترميمية."
              : "Complex clinical treatments frequently coordinate with senior VELORA consultants across pediatrics, dentistry, cardiology, dermatology, and reconstructive surgery."}
          </p>
        </div>

        {/* Doctor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {doctorList.map((doc) => (
            <Link
              key={doc.id || doc.slug}
              href={`/doctors/${doc.slug || doc.id}`}
              className="bg-white dark:bg-[#0f221c] rounded-2xl p-4 border border-[#e2ece6] dark:border-[#1e3c33] hover:border-[#155d53] dark:hover:border-[#52c2ae] hover:shadow-sm transition-all duration-200 flex items-center gap-4 group"
            >
              <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-[#d8ebe1] dark:border-[#1e3c33] bg-[#f0faf5] dark:bg-[#15342a]">
                <Image
                  src={doc.image || "/images/doctor-sarah.jpg"}
                  alt={doc.name}
                  fill
                  className="object-cover object-top transition-transform group-hover:scale-105"
                  sizes="56px"
                />
              </div>

              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-semibold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wider block truncate">
                  {doc.department}
                </span>
                <h3 className="text-sm font-bold text-[#111e1a] dark:text-white truncate group-hover:text-[#155d53] dark:group-hover:text-[#52c2ae] transition-colors">
                  {doc.name}
                </h3>
                <p className="text-[11px] text-[#5b6864] dark:text-[#a3b8b0] truncate">
                  {doc.title}
                </p>
              </div>

              <ArrowRight className="w-4 h-4 text-[#9ab3a7] group-hover:text-[#155d53] dark:group-hover:text-[#52c2ae] group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5 transition-all shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
