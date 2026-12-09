"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Compass,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
  Building2,
} from "lucide-react";
import TopBar from "@/components/common/TopBar";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/footer/Footer";
import MotionReveal from "@/components/common/MotionReveal";
import PatientPortalModal from "@/components/modals/PatientPortalModal";
import { useApp } from "@/context/AppContext";

const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1200&q=85";
const STORY_IMAGE_URL =
  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=85";

export default function AboutPageContent() {
  const { tr, isAr } = useApp();
  const [portalModalOpen, setPortalModalOpen] = useState(false);

  const about = tr.about;

  const featureIcons = [
    CalendarCheck,
    Building2,
    Stethoscope,
    HeartHandshake,
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#091612] text-[#111e1a] dark:text-[#eef7f3] antialiased">
      <TopBar onOpenPortal={() => setPortalModalOpen(true)} />
      <Navbar onOpenPortal={() => setPortalModalOpen(true)} />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-[#091612] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Column: Text & CTAs */}
              <div className="lg:col-span-6">
                <MotionReveal variant="up" delay={40}>
                  <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#dff3ea] dark:bg-[#142e26] border border-[#c4e3d3] dark:border-[#224d40] text-[11px] font-bold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wider mb-5">
                    {about.eyebrow}
                  </span>
                </MotionReveal>

                <MotionReveal variant="up" delay={140}>
                  <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#111e1a] dark:text-white tracking-tight leading-[1.15]">
                    {about.heroTitle}
                  </h1>
                </MotionReveal>

                <MotionReveal variant="up" delay={240}>
                  <p className="mt-5 text-base sm:text-[17px] text-[#4d5e57] dark:text-[#a6c1b7] leading-relaxed max-w-xl">
                    {about.heroDesc}
                  </p>
                </MotionReveal>

                <MotionReveal variant="up-scale" delay={340}>
                  <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                    <Link
                      href="/#doctors"
                      className="inline-flex items-center justify-center rounded-xl bg-[#155d53] hover:bg-[#104840] dark:bg-[#1b6b5f] dark:hover:bg-[#14544a] text-white text-sm font-semibold px-6 py-3 shadow-sm transition-all velora-btn-tactile"
                    >
                      {about.heroPrimaryCta}
                    </Link>

                    <Link
                      href="/appointments/book"
                      className="inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold text-[#155d53] dark:text-[#52c2ae] hover:text-[#104840] dark:hover:text-[#6ee7d2] transition-colors group"
                    >
                      <span>{about.heroSecondaryCta}</span>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                          isAr ? "rotate-180 group-hover:-translate-x-1" : ""
                        }`}
                      />
                    </Link>
                  </div>
                </MotionReveal>
              </div>

              {/* Right Column: Consultation Image + Floating Trust Element */}
              <div className="lg:col-span-6">
                <div className="relative">
                  <MotionReveal variant="clip" delay={160}>
                    <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#eef7f3] dark:bg-[#0f221c] border border-[#e2ece6] dark:border-[#1e3c33] shadow-md">
                      <Image
                        src={HERO_IMAGE_URL}
                        alt={about.heroImgAlt}
                        fill
                        priority
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                  </MotionReveal>

                  <MotionReveal
                    variant="up"
                    delay={460}
                    className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-[92%] rtl:sm:left-auto rtl:sm:right-4"
                  >
                    <div className="bg-white/95 dark:bg-[#0f221c]/95 backdrop-blur-md rounded-xl px-4 py-2.5 shadow-lg border border-[#e2ece6] dark:border-[#1e3c33] flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
                      <span className="text-xs font-semibold text-[#111e1a] dark:text-[#eef7f3]">
                        {about.heroTrustBadge}
                      </span>
                    </div>
                  </MotionReveal>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Our Story Section */}
        <section className="py-16 lg:py-24 bg-[#eefdf6] dark:bg-[#0d1e18] transition-colors overflow-x-clip">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Image on Left (mirrors automatically in RTL) */}
              <MotionReveal variant={isAr ? "right" : "left"} className="lg:col-span-6" delay={80}>
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-white dark:bg-[#0f221c] border border-[#d8ebe1] dark:border-[#1e3c33] shadow-md">
                  <Image
                    src={STORY_IMAGE_URL}
                    alt={about.storyImgAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </MotionReveal>

              {/* Story Content on Right */}
              <MotionReveal variant={isAr ? "left" : "right"} className="lg:col-span-6" delay={180}>
                <span className="block text-[11px] font-bold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wider mb-3">
                  {about.storyEyebrow}
                </span>

                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#111e1a] dark:text-white tracking-tight leading-snug">
                  {about.storyTitle}
                </h2>

                <div className="mt-5 space-y-4 text-sm sm:text-base text-[#4d5e57] dark:text-[#a6c1b7] leading-relaxed">
                  <p>{about.storyP1}</p>
                  <p>{about.storyP2}</p>
                </div>
              </MotionReveal>
            </div>
          </div>
        </section>

        {/* 3. Mission & Vision Section */}
        <section className="py-16 lg:py-20 bg-white dark:bg-[#091612] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {/* Mission Card */}
              <MotionReveal variant="up-scale" delay={80} className="h-full">
                <div className="h-full rounded-2xl bg-white dark:bg-[#0f221c] border border-[#e2ece6] dark:border-[#1e3c33] p-7 sm:p-8 shadow-2xs velora-card-lift hover:shadow-md group">
                  <div className="w-10 h-10 rounded-xl bg-[#eefdf6] dark:bg-[#142e26] border border-[#d8ebe1] dark:border-[#224d40] text-[#155d53] dark:text-[#52c2ae] flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-[#111e1a] dark:text-white mb-3">
                    {about.missionTitle}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#4d5e57] dark:text-[#a6c1b7] leading-relaxed">
                    {about.missionDesc}
                  </p>
                </div>
              </MotionReveal>

              {/* Vision Card */}
              <MotionReveal variant="up-scale" delay={220} className="h-full">
                <div className="h-full rounded-2xl bg-[#eefdf6] dark:bg-[#112720] border border-[#d8ebe1] dark:border-[#1e3c33] p-7 sm:p-8 shadow-2xs velora-card-lift hover:shadow-md group">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#142e26] border border-[#d8ebe1] dark:border-[#224d40] text-[#155d53] dark:text-[#52c2ae] flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110">
                    <Eye className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-[#111e1a] dark:text-white mb-3">
                    {about.visionTitle}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#4d5e57] dark:text-[#a6c1b7] leading-relaxed">
                    {about.visionDesc}
                  </p>
                </div>
              </MotionReveal>
            </div>
          </div>
        </section>

        {/* 4. Why Choose VELORA Section */}
        <section className="py-16 lg:py-24 bg-[#eefdf6] dark:bg-[#0d1e18] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <MotionReveal variant="up" delay={60}>
              <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#111e1a] dark:text-white tracking-tight leading-snug">
                  {about.whyTitle}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#4d5e57] dark:text-[#a6c1b7] leading-relaxed">
                  {about.whySubtitle}
                </p>
              </div>
            </MotionReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
              {about.whyCards.map((card, idx) => {
                const Icon = featureIcons[idx] || ShieldCheck;
                return (
                  <MotionReveal key={card.title} variant="up-scale" delay={idx * 120} className="h-full">
                    <div className="h-full rounded-2xl bg-white dark:bg-[#0f221c] border border-[#e2ece6] dark:border-[#1e3c33] p-6 shadow-2xs velora-card-lift hover:shadow-md group">
                      <div className="w-10 h-10 rounded-xl bg-[#eefdf6] dark:bg-[#142e26] border border-[#d8ebe1] dark:border-[#224d40] text-[#155d53] dark:text-[#52c2ae] flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-[#111e1a] dark:text-white mb-2 leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#4d5e57] dark:text-[#a6c1b7] leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Closing CTA Section */}
        <section className="py-14 lg:py-20 bg-white dark:bg-[#091612] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <MotionReveal variant="scale" delay={60}>
              <div className="rounded-3xl bg-[#1e5c52] dark:bg-[#143d36] border border-[#194e45] dark:border-[#1f574d] p-8 sm:p-12 lg:p-14 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-lg">
                <div className="max-w-xl">
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug text-white">
                    {about.ctaTitle}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#d8ebe3] leading-relaxed">
                    {about.ctaDesc}
                  </p>
                </div>

                <MotionReveal variant="up-scale" delay={220} className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
                  <Link
                    href="/appointments/book"
                    className="inline-flex items-center justify-center rounded-xl bg-white hover:bg-[#eefdf6] text-[#155d53] text-sm font-semibold px-6 py-3 shadow-xs transition-all velora-btn-tactile"
                  >
                    {about.ctaPrimaryBtn}
                  </Link>

                  <Link
                    href="/#doctors"
                    className="inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold text-white hover:text-[#c9e6d9] transition-colors group"
                  >
                    <span>{about.ctaSecondaryBtn}</span>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                        isAr ? "rotate-180 group-hover:-translate-x-1" : ""
                      }`}
                    />
                  </Link>
                </MotionReveal>
              </div>
            </MotionReveal>
          </div>
        </section>
      </main>

      {/* 6. Global Footer */}
      <Footer />

      <PatientPortalModal
        isOpen={portalModalOpen}
        onClose={() => setPortalModalOpen(false)}
      />
    </div>
  );
}
