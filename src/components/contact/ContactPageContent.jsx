"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  Building2,
  Check,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RotateCcw,
  Send,
} from "lucide-react";
import TopBar from "@/components/common/TopBar";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/footer/Footer";
import MotionReveal from "@/components/common/MotionReveal";
import PatientPortalModal from "@/components/modals/PatientPortalModal";
import { useApp } from "@/context/AppContext";

const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=85";

function CustomSubjectSelect({
  id,
  value,
  onChange,
  options,
  placeholder,
  hasError,
  getInputClass,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-invalid={hasError}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`${getInputClass(hasError)} flex items-center justify-between gap-2 text-start cursor-pointer`}
      >
        <span
          className={`truncate ${
            !selectedOption ? "text-[#8a9993] dark:text-[#6f8a80]" : ""
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#5b6864] dark:text-[#8ea99e] shrink-0 transition-transform duration-200 ease-out ${
            isOpen ? "rotate-180 text-[#155d53] dark:text-[#52c2ae]" : ""
          }`}
        />
      </button>

      <div
        role="listbox"
        className={`absolute left-0 right-0 top-[calc(100%+8px)] z-50 origin-top rounded-2xl border border-[#d8ebe1] dark:border-[#1e3c33] bg-white/95 dark:bg-[#0f221c]/95 backdrop-blur-md p-1.5 shadow-[0_18px_40px_-10px_rgba(17,30,26,0.18)] dark:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.5)] transition-all duration-200 ease-out ${
          isOpen
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-95 -translate-y-1.5 pointer-events-none"
        }`}
      >
        <div className="max-h-60 overflow-y-auto space-y-0.5 pr-0.5">
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`group w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm transition-all duration-150 ease-out cursor-pointer text-start ${
                  isSelected
                    ? "bg-[#155d53] text-white font-semibold shadow-xs dark:bg-[#1b6b5f]"
                    : "text-[#111e1a] dark:text-[#dcebe4] hover:bg-[#e8f5ef] dark:hover:bg-[#17362d] hover:text-[#155d53] dark:hover:text-[#52c2ae] hover:translate-x-0.5 rtl:hover:-translate-x-0.5"
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && (
                  <Check className="w-4 h-4 text-white shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function ContactPageContent() {
  const { tr } = useApp();
  const c = tr.contact;

  const [portalModalOpen, setPortalModalOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const timersRef = useRef([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = c.errors.fullNameRequired;
    }
    if (!formData.email.trim()) {
      nextErrors.email = c.errors.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = c.errors.emailInvalid;
    }
    if (!formData.phone.trim()) {
      nextErrors.phone = c.errors.phoneRequired;
    }
    if (!formData.subject) {
      nextErrors.subject = c.errors.subjectRequired;
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = c.errors.messageRequired;
    }
    return nextErrors;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting || isSubmitted) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    const t1 = setTimeout(() => {
      setIsFadingOut(true);
      const t2 = setTimeout(() => {
        setIsSubmitted(true);
        setIsFadingOut(false);
        setIsSubmitting(false);
      }, 220);
      timersRef.current.push(t2);
    }, 450);
    timersRef.current.push(t1);
  };

  const handleResetForm = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
    setErrors({});
    setIsFadingOut(false);
    setIsSubmitting(false);
    setIsSubmitted(false);
  };

  const infoCards = [
    {
      icon: Phone,
      title: c.cards.phoneTitle,
      desc: c.cards.phoneDesc,
      value: c.cards.phoneValue,
      href: `tel:${c.cards.phoneTel}`,
    },
    {
      icon: Mail,
      title: c.cards.emailTitle,
      desc: c.cards.emailDesc,
      value: c.cards.emailValue,
      href: null,
    },
    {
      icon: MapPin,
      title: c.cards.addressTitle,
      desc: c.cards.addressDesc,
      value: c.cards.addressValue,
      href: null,
    },
    {
      icon: Clock,
      title: c.cards.hoursTitle,
      desc: c.cards.hoursDesc,
      value: c.cards.hoursValue,
      href: null,
    },
  ];

  const inputBaseClass =
    "w-full rounded-xl bg-[#f7fbf9] dark:bg-[#132822] border px-3.5 py-2.5 text-sm text-[#111e1a] dark:text-[#eef7f3] placeholder-[#8a9993] dark:placeholder-[#6f8a80] focus:outline-none focus:ring-2 transition-colors";

  const getInputClass = (hasError) =>
    `${inputBaseClass} ${
      hasError
        ? "border-[#ba1a1a] dark:border-[#ff8080] focus:border-[#ba1a1a] focus:ring-[#ba1a1a]/15"
        : "border-[#d8ebe1] dark:border-[#1e3c33] focus:border-[#155d53] dark:focus:border-[#52c2ae] focus:ring-[#155d53]/15"
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[#eefdf6] dark:bg-[#091612] text-[#111e1a] dark:text-[#eef7f3] antialiased">
      <TopBar onOpenPortal={() => setPortalModalOpen(true)} />
      <Navbar onOpenPortal={() => setPortalModalOpen(true)} />

      <main className="flex-1">
        {/* A. Hero Section */}
        <section className="py-12 sm:py-16 lg:py-20 bg-[#eefdf6] dark:bg-[#091612] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Column */}
              <div className="lg:col-span-6">
                <MotionReveal variant="up" delay={40}>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#dff3ea] dark:bg-[#142e26] border border-[#c4e3d3] dark:border-[#224d40] text-[11px] font-bold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wider mb-5">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{c.eyebrow}</span>
                  </span>
                </MotionReveal>

                <MotionReveal variant="up" delay={140}>
                  <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#111e1a] dark:text-white tracking-tight leading-[1.15]">
                    {c.heroTitle}
                  </h1>
                </MotionReveal>

                <MotionReveal variant="up" delay={240}>
                  <p className="mt-5 text-base sm:text-[17px] text-[#4d5e57] dark:text-[#a6c1b7] leading-relaxed max-w-xl">
                    {c.heroDesc}
                  </p>
                </MotionReveal>

                <MotionReveal variant="up-scale" delay={340}>
                  <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={() => scrollToSection("contact-form")}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#155d53] hover:bg-[#104840] dark:bg-[#1b6b5f] dark:hover:bg-[#14544a] text-white text-sm font-semibold px-6 py-3 shadow-sm transition-all cursor-pointer velora-btn-tactile"
                    >
                      <span>{c.heroPrimaryCta}</span>
                      <ArrowDown className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToSection("clinic-location")}
                      className="inline-flex items-center gap-2 rounded-xl bg-white dark:bg-[#0f221c] border border-[#d8ebe1] dark:border-[#1e3c33] hover:border-[#155d53] dark:hover:border-[#52c2ae] text-[#111e1a] dark:text-[#eef7f3] text-sm font-semibold px-5 py-3 shadow-2xs transition-colors cursor-pointer velora-btn-tactile"
                    >
                      <MapPin className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />
                      <span>{c.heroSecondaryCta}</span>
                    </button>
                  </div>
                </MotionReveal>
              </div>

              {/* Right Column: Clinic Reception Image */}
              <MotionReveal
                variant="clip"
                className="lg:col-span-6"
                delay={160}
              >
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-white dark:bg-[#0f221c] border border-[#d8ebe1] dark:border-[#1e3c33] shadow-md">
                  <Image
                    src={HERO_IMAGE_URL}
                    alt={c.heroImgAlt}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </MotionReveal>
            </div>
          </div>
        </section>

        {/* B. Contact Information Cards */}
        <section className="pb-12 lg:pb-16 bg-[#eefdf6] dark:bg-[#091612] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {infoCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <MotionReveal
                    key={card.title}
                    variant="up-scale"
                    delay={idx * 120}
                    className="h-full"
                  >
                    <div className="h-full rounded-2xl bg-white dark:bg-[#0f221c] border border-[#e2ece6] dark:border-[#1e3c33] p-6 shadow-2xs flex flex-col justify-between velora-card-lift hover:shadow-md group">
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-[#eefdf6] dark:bg-[#142e26] border border-[#d8ebe1] dark:border-[#224d40] text-[#155d53] dark:text-[#52c2ae] flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h2 className="text-base font-bold text-[#111e1a] dark:text-white mb-1.5">
                          {card.title}
                        </h2>
                        <p className="text-xs text-[#5b6864] dark:text-[#8ea99e] leading-relaxed mb-3">
                          {card.desc}
                        </p>
                      </div>

                      {card.href ? (
                        <a
                          href={card.href}
                          dir="ltr"
                          className="text-xs sm:text-[13px] font-semibold text-[#155d53] dark:text-[#52c2ae] hover:underline break-words inline-block text-left rtl:text-right"
                        >
                          {card.value}
                        </a>
                      ) : (
                        <p className="text-xs sm:text-[13px] font-semibold text-[#111e1a] dark:text-[#eef7f3] break-words">
                          {card.value}
                        </p>
                      )}
                    </div>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* C. Contact Form & Location Card */}
        <section className="py-12 lg:py-16 bg-[#eefdf6] dark:bg-[#0d1e18] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* LEFT: Contact Form */}
              <MotionReveal
                id="contact-form"
                variant="up"
                className="lg:col-span-7 scroll-mt-24 relative z-20"
                delay={80}
              >
                <div className="rounded-2xl bg-white dark:bg-[#0f221c] border border-[#e2ece6] dark:border-[#1e3c33] p-6 sm:p-8 shadow-2xs">
                  {isSubmitted ? (
                    <div
                      role="status"
                      aria-live="polite"
                      className="min-h-[380px] flex flex-col items-center justify-center text-center py-8 px-4 velora-success-enter"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#dff3ea] dark:bg-[#142e26] border border-[#b8dfc9] dark:border-[#224d40] text-[#155d53] dark:text-[#52c2ae] flex items-center justify-center mb-5 shadow-xs velora-check-pop">
                        <Check className="w-8 h-8 stroke-[2.5]" />
                      </div>

                      <h2 className="text-2xl font-bold text-[#111e1a] dark:text-white tracking-tight">
                        {c.success.title}
                      </h2>

                      <p className="mt-3 text-sm sm:text-base text-[#4d5e57] dark:text-[#a6c1b7] max-w-md leading-relaxed">
                        {c.success.desc}
                      </p>

                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-[#155d53] hover:bg-[#104840] dark:bg-[#1b6b5f] dark:hover:bg-[#14544a] text-white text-sm font-semibold px-6 py-3 shadow-sm transition-all cursor-pointer velora-btn-tactile"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>{c.success.sendAnother}</span>
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`transition-all duration-200 ${
                        isFadingOut ? "opacity-0 scale-[0.98]" : "opacity-100 scale-100"
                      }`}
                    >
                      <h2 className="text-2xl font-bold text-[#111e1a] dark:text-white">
                        {c.formTitle}
                      </h2>
                      <p className="mt-2 text-sm text-[#4d5e57] dark:text-[#a6c1b7] leading-relaxed">
                        {c.formSubtitle}
                      </p>

                      <form
                        onSubmit={handleSubmit}
                        noValidate
                        className="mt-6 space-y-4"
                      >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="contact-fullname"
                          className="block text-xs font-semibold text-[#2d3a36] dark:text-[#cce2d9] mb-1.5"
                        >
                          {c.fields.fullName}{" "}
                          <span className="text-[#ba1a1a] dark:text-[#ff8080]">
                            *
                          </span>
                        </label>
                        <input
                          id="contact-fullname"
                          type="text"
                          value={formData.fullName}
                          onChange={(e) =>
                            handleChange("fullName", e.target.value)
                          }
                          placeholder={c.fields.fullNamePlaceholder}
                          aria-invalid={Boolean(errors.fullName)}
                          className={getInputClass(Boolean(errors.fullName))}
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-[#ba1a1a] dark:text-[#ff8080]">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      {/* Email Address */}
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#2d3a36] dark:text-[#cce2d9] mb-1.5"
                        >
                          {c.fields.email}{" "}
                          <span className="text-[#ba1a1a] dark:text-[#ff8080]">
                            *
                          </span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            handleChange("email", e.target.value)
                          }
                          placeholder={c.fields.emailPlaceholder}
                          aria-invalid={Boolean(errors.email)}
                          className={getInputClass(Boolean(errors.email))}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-[#ba1a1a] dark:text-[#ff8080]">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone Number */}
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold text-[#2d3a36] dark:text-[#cce2d9] mb-1.5"
                        >
                          {c.fields.phone}{" "}
                          <span className="text-[#ba1a1a] dark:text-[#ff8080]">
                            *
                          </span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          dir="ltr"
                          value={formData.phone}
                          onChange={(e) =>
                            handleChange("phone", e.target.value)
                          }
                          placeholder={c.fields.phonePlaceholder}
                          aria-invalid={Boolean(errors.phone)}
                          className={`${getInputClass(Boolean(errors.phone))} text-left rtl:text-right`}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-[#ba1a1a] dark:text-[#ff8080]">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      {/* Subject */}
                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block text-xs font-semibold text-[#2d3a36] dark:text-[#cce2d9] mb-1.5"
                        >
                          {c.fields.subject}{" "}
                          <span className="text-[#ba1a1a] dark:text-[#ff8080]">
                            *
                          </span>
                        </label>
                        <CustomSubjectSelect
                          id="contact-subject"
                          value={formData.subject}
                          onChange={(val) => handleChange("subject", val)}
                          options={c.fields.subjectOptions}
                          placeholder={c.fields.subjectPlaceholder}
                          hasError={Boolean(errors.subject)}
                          getInputClass={getInputClass}
                        />
                        {errors.subject && (
                          <p className="mt-1 text-xs text-[#ba1a1a] dark:text-[#ff8080]">
                            {errors.subject}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#2d3a36] dark:text-[#cce2d9] mb-1.5"
                      >
                        {c.fields.message}{" "}
                        <span className="text-[#ba1a1a] dark:text-[#ff8080]">
                          *
                        </span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) =>
                          handleChange("message", e.target.value)
                        }
                        placeholder={c.fields.messagePlaceholder}
                        aria-invalid={Boolean(errors.message)}
                        className={`${getInputClass(Boolean(errors.message))} resize-y`}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-[#ba1a1a] dark:text-[#ff8080]">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-1">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#155d53] hover:bg-[#104840] dark:bg-[#1b6b5f] dark:hover:bg-[#14544a] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold px-6 py-3 shadow-sm transition-all cursor-pointer velora-btn-tactile"
                      >
                        <span>
                          {isSubmitting ? c.submittingBtn : c.submitBtn}
                        </span>
                        <Send className="w-4 h-4 rtl:rotate-180" />
                      </button>
                    </div>
                  </form>
                    </div>
                  )}
                </div>
              </MotionReveal>

              {/* RIGHT: Location Card */}
              <MotionReveal
                id="clinic-location"
                variant="up"
                className="lg:col-span-5 scroll-mt-24"
                delay={180}
              >
                <div className="rounded-2xl bg-white dark:bg-[#0f221c] border border-[#e2ece6] dark:border-[#1e3c33] p-6 sm:p-7 shadow-2xs">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#eefdf6] dark:bg-[#142e26] border border-[#d8ebe1] dark:border-[#224d40] text-[10px] font-bold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wider mb-3">
                    {c.locationEyebrow}
                  </span>

                  <h3 className="text-lg font-bold text-[#111e1a] dark:text-white">
                    {c.locationTitle}
                  </h3>
                  <p className="mt-1 text-xs sm:text-[13px] text-[#5b6864] dark:text-[#8ea99e]">
                    {c.locationAddress}
                  </p>

                  {/* Honest Map Placeholder */}
                  <MotionReveal variant="scale" delay={260}>
                    <div
                      className="mt-5 relative h-56 rounded-xl border border-[#d8ebe1] dark:border-[#1e3c33] bg-[#eefdf6] dark:bg-[#112720] overflow-hidden flex flex-col items-center justify-center p-4 text-center"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, rgba(21,93,83,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(21,93,83,0.06) 1px, transparent 1px)",
                        backgroundSize: "24px 24px",
                      }}
                    >
                      <div className="w-10 h-10 rounded-full bg-[#155d53] dark:bg-[#1b6b5f] text-white flex items-center justify-center shadow-md mb-3">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div className="rounded-xl bg-white/95 dark:bg-[#0f221c]/95 border border-[#d8ebe1] dark:border-[#1e3c33] px-4 py-2 shadow-xs">
                        <div className="text-xs font-bold text-[#111e1a] dark:text-white">
                          {c.mapPlaceholderTitle}
                        </div>
                        <div className="text-[11px] text-[#5b6864] dark:text-[#8ea99e]">
                          {c.mapPlaceholderSub}
                        </div>
                      </div>
                    </div>
                  </MotionReveal>

                  {/* Facility Info from veloraData */}
                  <div className="mt-5 pt-4 border-t border-[#edf3ef] dark:border-[#1e3c33] flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#eefdf6] dark:bg-[#142e26] text-[#155d53] dark:text-[#52c2ae] flex items-center justify-center shrink-0">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#111e1a] dark:text-white">
                        {c.facilityLabel}
                      </div>
                      <p className="text-xs text-[#5b6864] dark:text-[#8ea99e] mt-0.5 leading-relaxed">
                        {c.facilityValue}
                      </p>
                    </div>
                  </div>
                </div>
              </MotionReveal>
            </div>
          </div>
        </section>

        {/* D. Frequently Asked Questions */}
        <section className="py-16 lg:py-20 bg-white dark:bg-[#091612] transition-colors">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <MotionReveal variant="up" delay={60}>
              <div className="text-center mb-10">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#111e1a] dark:text-white tracking-tight">
                  {c.faqTitle}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#4d5e57] dark:text-[#a6c1b7]">
                  {c.faqSubtitle}
                </p>
              </div>
            </MotionReveal>

            <div className="space-y-3">
              {c.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <MotionReveal key={faq.q} variant="up" delay={idx * 110}>
                    <div className="rounded-2xl bg-white dark:bg-[#0f221c] border border-[#e2ece6] dark:border-[#1e3c33] overflow-hidden shadow-2xs">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left rtl:text-right cursor-pointer hover:bg-[#f7fbf9] dark:hover:bg-[#132822] transition-colors"
                      >
                        <span className="text-sm sm:text-[15px] font-semibold text-[#111e1a] dark:text-white">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#5b6864] dark:text-[#8ea99e] shrink-0 transition-transform duration-200 ${
                            isOpen
                              ? "rotate-180 text-[#155d53] dark:text-[#52c2ae]"
                              : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-xs sm:text-sm text-[#4d5e57] dark:text-[#a6c1b7] leading-relaxed border-t border-[#f0f5f2] dark:border-[#1e3c33] pt-3">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* E. Closing CTA */}
        <section className="py-14 lg:py-20 bg-white dark:bg-[#091612] transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <MotionReveal variant="scale" delay={60}>
              <div className="rounded-3xl bg-[#1e5c52] dark:bg-[#143d36] border border-[#194e45] dark:border-[#1f574d] p-8 sm:p-12 lg:p-14 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-lg">
                <div className="max-w-xl">
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug text-white">
                    {c.ctaTitle}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#d8ebe3] leading-relaxed">
                    {c.ctaDesc}
                  </p>
                </div>

                <MotionReveal
                  variant="up-scale"
                  delay={220}
                  className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0"
                >
                  <Link
                    href="/appointments/book"
                    className="inline-flex items-center justify-center rounded-xl bg-white hover:bg-[#eefdf6] text-[#155d53] text-sm font-semibold px-6 py-3 shadow-xs transition-all velora-btn-tactile"
                  >
                    {c.ctaPrimaryBtn}
                  </Link>

                  <Link
                    href="/#doctors"
                    className="inline-flex items-center justify-center rounded-xl border border-white/30 hover:bg-white/10 text-white text-sm font-semibold px-5 py-3 transition-colors"
                  >
                    {c.ctaSecondaryBtn}
                  </Link>
                </MotionReveal>
              </div>
            </MotionReveal>
          </div>
        </section>
      </main>

      {/* F. Global Footer */}
      <Footer />

      <PatientPortalModal
        isOpen={portalModalOpen}
        onClose={() => setPortalModalOpen(false)}
      />
    </div>
  );
}
