"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useApp } from "@/context/AppContext";

export default function DoctorNavTabs({ protocolsLabel }) {
  const { isAr } = useApp();

  const navTabs = useMemo(
    () => [
      { id: "about", label: isAr ? "نبذة عن الطبيب والرؤية" : "About & Philosophy", href: "#about" },
      { id: "protocols", label: protocolsLabel || (isAr ? "البروتوكولات والعلاجات" : "Protocols & Treatments"), href: "#protocols" },
      { id: "environment", label: isAr ? "بيئة العيادة والأجنحة" : "Suite Differentials", href: "#environment" },
      { id: "preparation", label: isAr ? "إرشادات ما قبل الكشف" : "Consultation Preparation", href: "#preparation" },
      { id: "schedule", label: isAr ? "جدول المواعيد والعمليات" : "Operating & Clinic Schedule", href: "#schedule" },
      { id: "reviews", label: isAr ? "تقييمات المرضى" : "Patient Reviews", href: "#reviews" },
    ],
    [protocolsLabel, isAr]
  );

  const [activeTab, setActiveTab] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      navTabs.forEach((tab) => {
        const el = document.getElementById(tab.id);
        if (el) {
          const top = el.offsetTop - 140;
          const height = el.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            setActiveTab(tab.id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navTabs]);

  const handleTabClick = (e, href, id) => {
    e.preventDefault();
    setActiveTab(id);
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="sticky top-18 z-30 w-full bg-[#f4fcf8]/95 dark:bg-[#11241f]/95 backdrop-blur-md border-y border-[#d8ebe1] dark:border-[#1e3c33] py-2 px-4 sm:px-6 lg:px-12 transition-all">
      <div className="max-w-7xl mx-auto flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth">
        {navTabs.map((tab) => (
          <a
            key={tab.id}
            href={tab.href}
            onClick={(e) => handleTabClick(e, tab.href, tab.id)}
            className={`whitespace-nowrap px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 shrink-0 velora-btn-tactile ${
              activeTab === tab.id
                ? "bg-[#155d53] text-white shadow-2xs font-bold"
                : "text-[#3f4946] dark:text-[#a6c1b7] hover:text-[#155d53] hover:bg-[#e4f3eb] dark:hover:bg-[#19382f]"
            }`}
          >
            {tab.label}
          </a>
        ))}
      </div>
    </div>
  );
}
