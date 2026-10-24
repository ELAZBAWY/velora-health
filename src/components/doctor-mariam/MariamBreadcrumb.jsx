"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, Home, Phone } from "lucide-react";

export default function MariamBreadcrumb({ doctorName, department, phone }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="w-full bg-[#eefdf6] border-b border-[#e2ede7] py-2.5 px-4 sm:px-6 lg:px-12 text-xs text-[#5b6864]"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
        {/* Left: Breadcrumbs */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <Link
            href="/"
            className="flex items-center gap-1 hover:text-[#155d53] transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>

          <ChevronRight className="w-3 h-3 text-[#9ab3a7]" aria-hidden="true" />

          <Link
            href="/#doctors"
            className="hover:text-[#155d53] transition-colors"
          >
            Our Doctors
          </Link>

          <ChevronRight className="w-3 h-3 text-[#9ab3a7]" aria-hidden="true" />

          <Link
            href="/#specialties"
            className="hover:text-[#155d53] transition-colors"
          >
            {department || "Dentistry & Oral Health"}
          </Link>

          <ChevronRight className="w-3 h-3 text-[#9ab3a7]" aria-hidden="true" />

          <span className="font-semibold text-[#155d53] truncate">
            {doctorName || "Dr. Mariam Adel"}
          </span>
        </div>

        {/* Right: Accepting New Patients & Phone */}
        <div className="hidden sm:flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#155d53] bg-[#d5eae0] px-2.5 py-0.5 rounded-full border border-[#bdddc9]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#155d53]" />
            Accepting New Patients
          </span>

          <a
            href={`tel:${(phone || "+20 (2) 2810 5000").replace(/[^0-9+]/g, "")}`}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2d3a36] hover:text-[#155d53] transition-colors"
          >
            <Phone className="w-3 h-3 text-[#155d53]" />
            <span>{phone || "+20 (2) 2810 5000"}</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
