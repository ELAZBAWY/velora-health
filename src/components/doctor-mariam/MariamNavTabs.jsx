"use client";

import React, { useState, useEffect } from "react";

const NAV_TABS = [
  { id: "about", label: "About & Biography", href: "#about" },
  { id: "specializations", label: "Clinical Specializations", href: "#specializations" },
  { id: "schedule", label: "Weekly Schedule", href: "#schedule" },
  { id: "technology", label: "Suite 405 Technology", href: "#technology" },
  { id: "preparation", label: "Patient Preparation", href: "#preparation" },
  { id: "testimonials", label: "Patient Testimonials", href: "#testimonials" },
];

export default function MariamNavTabs() {
  const [activeTab, setActiveTab] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      NAV_TABS.forEach((tab) => {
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
  }, []);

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
    <div className="sticky top-18 z-30 w-full bg-[#f4fcf8]/95 backdrop-blur-md border-y border-[#d8ebe1] py-2 px-4 sm:px-6 lg:px-12 transition-all">
      <div className="max-w-7xl mx-auto flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth">
        {NAV_TABS.map((tab) => (
          <a
            key={tab.id}
            href={tab.href}
            onClick={(e) => handleTabClick(e, tab.href, tab.id)}
            className={`whitespace-nowrap px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 shrink-0 velora-btn-tactile ${
              activeTab === tab.id
                ? "bg-[#155d53] text-white shadow-2xs font-bold"
                : "text-[#3f4946] hover:text-[#155d53] hover:bg-[#e4f3eb]"
            }`}
          >
            {tab.label}
          </a>
        ))}
      </div>
    </div>
  );
}
