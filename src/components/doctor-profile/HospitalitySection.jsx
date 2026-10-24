"use client";

import React from "react";
import Image from "next/image";
import { ShieldCheck, Sparkles, Building2 } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function HospitalitySection({
  features = [],
  galleryImages = [],
  doctorName,
}) {
  const { isAr } = useApp();

  const images =
    galleryImages.length > 0
      ? galleryImages
      : [
          "/images/consultation-lounge.jpg",
          "/images/3d-virtual-suite.jpg",
          "/images/private-recovery-room.jpg",
        ];

  return (
    <section id="environment" className="py-14 sm:py-16 bg-[#eefdf6] dark:bg-[#091612] border-t border-[#d8ebe1] dark:border-[#1e3c33] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Hospitality Principles (6 cols) */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] dark:bg-[#15342a] border border-[#c4e3d3] dark:border-[#1e483a] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] tracking-wider uppercase mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae]" />
              <span>{isAr ? "بيئة العيادة · الثقة والخصوصية المطلقة" : "PRACTICE ENVIRONMENT · TRUST & DIGNITY"}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#111e1a] dark:text-white tracking-tight leading-snug mb-4">
              {isAr ? "خصوصية طبية رفيعة المستوى وأجواء فندقية مريحة" : "Clinical Dignity and Hospitality-Grade Confidentiality"}
            </h2>

            <p className="text-sm text-[#3f4946] dark:text-[#a3b8b0] leading-relaxed mb-8">
              {isAr
                ? "صُممت أجنحة الاستشارة الطبية في مركز فيلورا بالقاهرة الجديدة بعناية فائقة للتخلص من كل مظاهر التوتر المرتبطة بالبيئة الطبية التقليدية. أجنحة خاصة، ومداخل مستقلة، ورعاية متميزة بدون أي استعجال."
                : `${doctorName || "VELORA"}'s consultation suites at the New Cairo Flagship Center are designed intentionally to eliminate the sensory triggers of institutional medicine. Dedicated private suites, discrete entrance, and unhurried personalized care.`}
            </p>

            {/* Benefit Items */}
            <div className="space-y-4">
              {features.map((feat, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-[#0f221c] rounded-xl p-4 border border-[#e2ece6] dark:border-[#1e3c33] flex items-start gap-3.5 shadow-2xs"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#e4f3ec] dark:bg-[#15342a] text-[#155d53] dark:text-[#52c2ae] flex items-center justify-center shrink-0 mt-0.5">
                    {idx === 0 && <ShieldCheck className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />}
                    {idx === 1 && <Sparkles className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />}
                    {idx >= 2 && <Building2 className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />}
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[#111e1a] dark:text-white">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-[#5b6864] dark:text-[#a3b8b0] mt-1 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Multi-Image Hospitality Gallery (6 cols) */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-3.5">
              {/* Top Left Image */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#d8ebe1] dark:border-[#1e3c33] shadow-2xs group">
                <Image
                  src={images[0] || "/images/consultation-lounge.jpg"}
                  alt="Clinical Consultation Lounge"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 300px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
                <span className="absolute bottom-2.5 left-2.5 rtl:left-auto rtl:right-2.5 text-[10px] font-semibold text-white bg-black/50 backdrop-blur-xs px-2 py-0.5 rounded">
                  {isAr ? "ردهة الاستشارة الطبية" : "Consultation Lounge"}
                </span>
              </div>

              {/* Top Right Image */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#d8ebe1] dark:border-[#1e3c33] shadow-2xs group">
                <Image
                  src={images[1] || "/images/3d-virtual-suite.jpg"}
                  alt="Diagnostic Imaging Suite"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 300px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
                <span className="absolute bottom-2.5 left-2.5 rtl:left-auto rtl:right-2.5 text-[10px] font-semibold text-white bg-black/50 backdrop-blur-xs px-2 py-0.5 rounded">
                  {isAr ? "جناح الفحص السريري المتطور" : "Clinical Examination Suite"}
                </span>
              </div>

              {/* Bottom Spanning Image */}
              <div className="col-span-2 relative aspect-[21/9] rounded-2xl overflow-hidden border border-[#d8ebe1] dark:border-[#1e3c33] shadow-2xs group">
                <Image
                  src={images[2] || "/images/private-recovery-room.jpg"}
                  alt="Private Recovery Lounge"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                <span className="absolute bottom-3 left-3 rtl:left-auto rtl:right-3 text-[11px] font-semibold text-white bg-black/50 backdrop-blur-xs px-2.5 py-1 rounded">
                  {isAr ? "أجنحة النقاهة والتعافي الخاصة" : "Private Patient Recovery Quarters"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
