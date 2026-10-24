"use client";

import React from "react";
import Image from "next/image";
import { Eye, Sparkles, Headphones, Building2 } from "lucide-react";

export default function MariamFacilitySection({ features, images }) {
  const getFeatureIcon = (iconName) => {
    switch (iconName) {
      case "Eye":
        return <Eye className="w-4 h-4 text-[#155d53]" />;
      case "Sparkles":
        return <Sparkles className="w-4 h-4 text-[#155d53]" />;
      case "Headphones":
        return <Headphones className="w-4 h-4 text-[#155d53]" />;
      default:
        return <Building2 className="w-4 h-4 text-[#155d53]" />;
    }
  };

  return (
    <section id="technology" className="py-14 sm:py-16 bg-[#eefdf6] border-t border-[#d8ebe1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Suite Features (6 cols) */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] border border-[#c4e3d3] text-xs font-semibold text-[#155d53] tracking-wider uppercase mb-3">
              <Building2 className="w-3.5 h-3.5 text-[#155d53]" />
              <span>CLINICAL FACILITY</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#111e1a] tracking-tight leading-snug mb-4">
              Suite 405: Diagnostic Precision Meets Hospitality Comfort
            </h2>

            <p className="text-sm text-[#3f4946] leading-relaxed mb-8">
              Constructed according to international hygiene standards, Suite 405
              within the New Cairo Flagship Center eliminates traditional dental
              anxiety through ambient acoustic control and non-invasive digital
              diagnostic equipment.
            </p>

            {/* 3 Benefit Items */}
            <div className="space-y-4">
              {features.map((feat, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl p-4 border border-[#e2ece6] flex items-start gap-3.5 shadow-2xs"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#e4f3ec] text-[#155d53] flex items-center justify-center shrink-0 mt-0.5">
                    {getFeatureIcon(feat.icon)}
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-[#111e1a]">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-[#5b6864] mt-1 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: 2 Clinical Suite Images (6 cols) */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {images.map((img, idx) => (
                <div
                  key={idx}
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#d8ebe1] shadow-2xs group"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 300px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-black/60 backdrop-blur-xs text-white text-[10px] font-medium py-1 px-2 rounded-md truncate">
                    {img.caption}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
