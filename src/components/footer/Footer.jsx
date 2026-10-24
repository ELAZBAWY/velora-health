"use client";

import React from "react";
import Link from "next/link";
import { Award, Phone, Clock, ChevronRight, ShieldCheck } from "lucide-react";
import VeloraLogo from "../common/VeloraLogo";
import { useApp } from "@/context/AppContext";

export default function Footer({ onSelectSpecialty }) {
  const { tr, isAr } = useApp();

  const specialtiesList = [
    {
      href: "/doctors/nour-el-din-hassan",
      en: "Pediatrics (Dr. Nour El-Din Hassan)",
      ar: "طب الأطفال (د. نور الدين حسن)",
    },
    {
      href: "/doctors/mariam-adel",
      en: "Dentistry (Dr. Mariam Adel)",
      ar: "طب الأسنان (د. مريم عادل)",
    },
    {
      href: "/doctors/tarek-mansour",
      en: "Cardiology (Dr. Tarek Mansour)",
      ar: "أمراض القلب (د. طارق منصور)",
    },
    {
      href: "/doctors/sarah-ahmed",
      en: "Dermatology (Dr. Sarah Ahmed)",
      ar: "الجلدية والليزر (د. سارة أحمد)",
    },
    {
      href: "/doctors/layla-mostafa",
      en: "Plastic Surgery (Dr. Layla Mostafa)",
      ar: "جراحة التجميل (د. ليلى مصطفى)",
    },
  ];

  return (
    <footer id="footer" className="w-full bg-[#eefdf6] dark:bg-[#091612] border-t border-[#d8ebe1] dark:border-[#1e3c33] pt-14 pb-8 text-[#3f4946] dark:text-[#a6c1b7] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#d8ebe1] dark:border-[#1e3c33]">
          {/* Column 1: Brand & Accreditation (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-start pr-0 lg:pr-4 rtl:pr-0 rtl:lg:pl-4">
            <VeloraLogo className="mb-4" />

            <p className="text-xs sm:text-[13px] text-[#4d5e57] dark:text-[#94aca2] leading-relaxed mb-6">
              {tr.footer.mission}
            </p>

            {/* Accreditation Badge Box */}
            <div className="w-full rounded-xl bg-white dark:bg-[#0f221c] border border-[#d6e7de] dark:border-[#1e3c33] p-3 px-3.5 flex items-center gap-3 shadow-2xs">
              <div className="w-8 h-8 rounded-lg bg-[#e4f3ec] dark:bg-[#142e26] text-[#155d53] dark:text-[#52c2ae] flex items-center justify-center shrink-0">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#111e1a] dark:text-[#eef7f3] leading-tight">
                  {tr.footer.accreditationTitle}
                </div>
                <div className="text-[11px] text-[#5b6864] dark:text-[#8ea99e] font-medium leading-tight mt-0.5">
                  {tr.footer.accreditationDesc}
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Clinical Specialties & Doctors (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold text-[#111e1a] dark:text-white uppercase tracking-wider mb-4">
              {tr.footer.specialtiesTitle}
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px]">
              {specialtiesList.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="text-[#496459] dark:text-[#8ea99e] hover:text-[#155d53] dark:hover:text-[#52c2ae] transition-colors flex items-center gap-1.5 group text-left rtl:text-right"
                  >
                    <ChevronRight className={`w-3 h-3 text-[#94aca1] dark:text-[#526f63] group-hover:text-[#155d53] dark:group-hover:text-[#52c2ae] transition-all ${isAr ? "rotate-180" : ""}`} />
                    <span>{isAr ? item.ar : item.en}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Clinic Locations (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold text-[#111e1a] dark:text-white uppercase tracking-wider mb-4">
              {tr.footer.locationsTitle}
            </h3>
            <div className="space-y-4 text-xs sm:text-[13px]">
              <div>
                <div className="font-bold text-[#111e1a] dark:text-[#eef7f3]">
                  {isAr ? "فرع القاهرة الجديدة" : "New Cairo Center"}
                </div>
                <p className="text-[11px] text-[#5b6864] dark:text-[#8ea99e] mt-0.5 leading-snug">
                  {isAr ? "قطعة 77، شارع التسعين الشمالي، التجمع الخامس" : "Plot 77, North 90th Street, 5th Settlement"}
                </p>
              </div>

              <div>
                <div className="font-bold text-[#111e1a] dark:text-[#eef7f3]">
                  {isAr ? "مجمع الشيخ زايد الطبي" : "Sheikh Zayed Complex"}
                </div>
                <p className="text-[11px] text-[#5b6864] dark:text-[#8ea99e] mt-0.5 leading-snug">
                  {isAr ? "بروميناد كابيتال، البرج الطبي، الشيخ زايد" : "Capital Promenade Medical Tower, Zayed"}
                </p>
              </div>
            </div>
          </div>

          {/* Column 4: Working Hours & Triage (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold text-[#111e1a] dark:text-white uppercase tracking-wider mb-4">
              {tr.footer.hoursTitle}
            </h3>

            <div className="bg-white dark:bg-[#0f221c] rounded-xl border border-[#d6e7de] dark:border-[#1e3c33] p-3.5 shadow-2xs space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between text-[#2d3a36] dark:text-[#cce2d9]">
                  <span className="font-medium">{tr.footer.weekdayHours}</span>
                  <span className="font-semibold text-[#111e1a] dark:text-white">{tr.footer.weekdayTime}</span>
                </div>
                <div className="flex items-center justify-between text-[#2d3a36] dark:text-[#cce2d9]">
                  <span className="font-medium">{tr.footer.fridayHours}</span>
                  <span className="font-semibold text-[#111e1a] dark:text-white">{tr.footer.fridayTime}</span>
                </div>
              </div>

              {/* Emergency Dispatch Unit Box */}
              <div className="pt-2.5 border-t border-[#edf3ef] dark:border-[#1e3c33]">
                <div className="rounded-lg bg-[#fff4f2] dark:bg-[#281515] border border-[#ffdbd6] dark:border-[#4a2222] p-2 px-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-[#ba1a1a] dark:text-[#ff8080] uppercase tracking-wider">
                      {isAr ? "وحدة الطوارئ والتنسيق السريع" : "Emergency Dispatch Unit"}
                    </span>
                    <a
                      href="tel:19820"
                      className="text-xs font-bold text-[#ba1a1a] dark:text-[#ff8080] hover:underline"
                    >
                      19820
                    </a>
                  </div>
                  <div className="text-[10px] text-[#7d3935] dark:text-[#ff9999] mt-0.5">
                    {isAr ? "خط الطوارئ والإسعاف المباشر" : "Ambulance & Urgent Trauma Line"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#62776f] dark:text-[#8ea99e]">
          <div>
            {tr.footer.copyright}
          </div>

          <div className="flex items-center gap-4 text-xs">
            <a href="#about" className="hover:text-[#155d53] dark:hover:text-[#52c2ae] transition-colors">
              {tr.footer.charter}
            </a>
            <span className="text-[#cfded7] dark:text-[#2a4d42]" aria-hidden="true">
              ·
            </span>
            <a href="#about" className="hover:text-[#155d53] dark:hover:text-[#52c2ae] transition-colors">
              {tr.footer.privacy}
            </a>
            <span className="text-[#cfded7] dark:text-[#2a4d42]" aria-hidden="true">
              ·
            </span>
            <a href="#about" className="hover:text-[#155d53] dark:hover:text-[#52c2ae] transition-colors">
              {tr.footer.terms}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
