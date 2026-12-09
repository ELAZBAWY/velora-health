"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Search, Calendar, Menu, X, ChevronRight, Phone } from "lucide-react";
import VeloraLogo from "./VeloraLogo";
import { useApp } from "@/context/AppContext";

export default function Navbar({ onBookAppointment, onFindDoctor, onOpenPortal }) {
  const router = useRouter();
  const pathname = usePathname();
  const { tr, isAr } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleBookingClick = () => {
    router.push("/appointments/book");
  };

  const handleFindDoctorClick = () => {
    if (onFindDoctor) {
      onFindDoctor();
    } else {
      router.push("/#doctors");
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: tr.navbar.home, href: "/", active: pathname === "/" },
    { label: tr.navbar.specialties, href: "/#specialties", active: false },
    { label: tr.navbar.ourDoctors, href: "/#doctors", active: pathname.startsWith("/doctors") },
    { label: tr.navbar.about, href: "/about", active: pathname === "/about" },
    { label: tr.navbar.contact, href: "/contact", active: pathname === "/contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        isScrolled
          ? "bg-[#eefdf6]/95 dark:bg-[#091612]/95 backdrop-blur-md shadow-xs border-b border-[#dcebe3] dark:border-[#1e3c33]"
          : "bg-[#eefdf6] dark:bg-[#091612] border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-18 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155d53] rounded-lg"
        >
          <VeloraLogo />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#2d3a36] dark:text-[#cce2d9]">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`transition-colors duration-180 py-1.5 px-0.5 relative group ${
                link.active
                  ? "text-[#155d53] dark:text-[#52c2ae] font-semibold"
                  : "text-[#3f4946] dark:text-[#a6c1b7] hover:text-[#155d53] dark:hover:text-[#52c2ae]"
              }`}
            >
              {link.label}
              {link.active ? (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#155d53] dark:bg-[#52c2ae] rounded-full transition-all duration-200" />
              ) : (
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#155d53]/40 dark:bg-[#52c2ae]/40 rounded-full transition-all duration-200 group-hover:w-full" />
              )}
            </Link>
          ))}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-4">
          {/* Find a Doctor link */}
          <button
            onClick={handleFindDoctorClick}
            className="flex items-center gap-1.5 text-sm font-medium text-[#24312d] dark:text-[#cce2d9] hover:text-[#155d53] dark:hover:text-[#52c2ae] transition-colors py-1.5 px-2 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155d53] cursor-pointer velora-btn-tactile"
          >
            <Search className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />
            <span>{tr.common.findDoctor}</span>
          </button>

          {/* Book an Appointment primary button */}
          <button
            onClick={handleBookingClick}
            className="inline-flex items-center justify-center rounded-lg bg-[#155d53] hover:bg-[#104840] dark:bg-[#1b6b5f] dark:hover:bg-[#14544a] velora-btn-tactile text-white text-sm font-medium px-4 py-2.2 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155d53] focus-visible:ring-offset-2 cursor-pointer"
          >
            {tr.common.bookAppointment}
          </button>

          {/* Profile / Account icon button */}
          <button
            onClick={onOpenPortal}
            title={tr.common.patientPortal}
            aria-label={tr.common.patientPortal}
            className="relative w-8 h-8 rounded-full overflow-hidden border border-[#b8d5c8] dark:border-[#2a4d42] hover:border-[#155d53] dark:hover:border-[#52c2ae] transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155d53] cursor-pointer velora-btn-tactile"
          >
            <Image
              src="/images/user-avatar.png"
              alt="Patient account"
              fill
              className="object-cover"
              sizes="32px"
            />
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={handleBookingClick}
            className="rounded-lg bg-[#155d53] text-white text-xs font-medium px-3 py-1.5 cursor-pointer velora-btn-tactile"
          >
            {tr.navbar.bookShort}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#2d3a36] dark:text-[#cce2d9] hover:text-[#155d53] dark:hover:text-[#52c2ae] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#155d53] rounded-md cursor-pointer transition-colors"
            aria-label={tr.navbar.menuAria}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-[#0f221c] border-b border-[#e2ede7] dark:border-[#1e3c33] px-4 pt-3 pb-6 shadow-lg velora-animate-drawer">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between text-base py-2 px-2 rounded-md ${
                  link.active
                    ? "font-semibold text-[#155d53] dark:text-[#52c2ae] bg-[#eefdf6] dark:bg-[#142e26]"
                    : "text-[#2d3a36] dark:text-[#cce2d9] hover:bg-[#f7fbf9] dark:hover:bg-[#142e26]"
                }`}
              >
                <span>{link.label}</span>
                <ChevronRight className={`w-4 h-4 text-[#8a9b94] dark:text-[#6f8c81] ${isAr ? "rotate-180" : ""}`} />
              </Link>
            ))}

            <div className="pt-2 border-t border-[#edf3f0] dark:border-[#1e3c33] flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleFindDoctorClick();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-[#cbe2d7] dark:border-[#244b3e] text-sm font-medium text-[#155d53] dark:text-[#52c2ae] bg-[#f0faf5] dark:bg-[#142e26] cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>{tr.common.findDoctor}</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleBookingClick();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#155d53] text-white text-sm font-medium shadow-sm cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>{tr.common.bookAppointment}</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPortal?.();
                }}
                className="w-full flex items-center justify-center gap-2 py-2 px-4 text-xs font-medium text-[#5c6e67] dark:text-[#8ea99e] cursor-pointer"
              >
                <span>{tr.navbar.accessPortal}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
