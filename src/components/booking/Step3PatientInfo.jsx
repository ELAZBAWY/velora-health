"use client";

import React, { useState } from "react";
import { User, Phone, Mail, ShieldCheck, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { SAMPLE_DEMO_PATIENT } from "@/data/bookingData";
import { useApp } from "@/context/AppContext";
import { getLocalizedDoctor } from "@/lib/localeHelpers";

export default function Step3PatientInfo({
  selectedDoctor,
  patientData,
  onChangePatientData,
  onBack,
  onSubmit,
  isSubmitting,
}) {
  const { tr, isAr } = useApp();
  const doc = getLocalizedDoctor(selectedDoctor, isAr);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!patientData.firstName || !patientData.firstName.trim()) {
      errs.firstName = tr.booking.errFirstName;
    }
    if (!patientData.lastName || !patientData.lastName.trim()) {
      errs.lastName = tr.booking.errLastName;
    }
    if (!patientData.phone || !patientData.phone.trim()) {
      errs.phone = tr.booking.errPhone;
    }
    if (!patientData.email || !patientData.email.trim() || !patientData.email.includes("@")) {
      errs.email = tr.booking.errEmail;
    }
    if (!patientData.agreeCancellation) {
      errs.agreeCancellation = tr.booking.errCancellation;
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit();
    }
  };

  const handleFillDemoData = () => {
    Object.entries(SAMPLE_DEMO_PATIENT).forEach(([key, val]) => {
      onChangePatientData(key, val);
    });
    setErrors({});
  };

  return (
    <div className="bg-white dark:bg-[#0f221c] rounded-2xl p-5 sm:p-7 border border-[#d8ebe1] dark:border-[#1e3c33] shadow-2xs mb-6 transition-colors">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#edf3ef] dark:border-[#1e3c33] mb-5 gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#155d53] dark:text-[#52c2ae] bg-[#eef7f3] dark:bg-[#142e26] border border-[#d8ebe1] dark:border-[#224d40] px-2.5 py-0.5 rounded-full inline-block mb-1">
            {isAr ? "الخطوة 3 من 4" : "STEP 3 OF 4"}
          </span>
          <h2 className="text-base sm:text-lg font-bold text-[#111e1a] dark:text-white leading-tight">
            {tr.booking.step3Header}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleFillDemoData}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#155d53] dark:text-[#52c2ae] hover:underline cursor-pointer bg-[#f0faf5] dark:bg-[#142e26] px-2.5 py-1 rounded-md border border-[#cce4d8] dark:border-[#224d40]"
          >
            <Sparkles className="w-3 h-3 text-[#155d53] dark:text-[#52c2ae]" />
            <span>{tr.booking.fillDemo}</span>
          </button>
          <span className="text-[10px] font-semibold text-[#155d53] dark:text-[#52c2ae] bg-[#d5eae0] dark:bg-[#173a30] px-2.5 py-0.5 rounded-full border border-[#bdddc9] dark:border-[#204a3e]">
            {tr.booking.activeStepBadge}
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Toggle Patient Type (Myself vs Family Member) */}
        <div className="flex items-center gap-4 py-1">
          <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#24312d] dark:text-[#cce2d9]">
            <input
              type="radio"
              name="bookingFor"
              value="myself"
              checked={patientData.bookingFor === "myself"}
              onChange={() => onChangePatientData("bookingFor", "myself")}
              className="w-4 h-4 text-[#155d53] focus:ring-[#155d53] accent-[#155d53]"
            />
            <span>{tr.booking.bookingMyself}</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#5b6864] dark:text-[#8ea99e] hover:text-[#24312d] dark:hover:text-[#cce2d9]">
            <input
              type="radio"
              name="bookingFor"
              value="family"
              checked={patientData.bookingFor === "family"}
              onChange={() => onChangePatientData("bookingFor", "family")}
              className="w-4 h-4 text-[#155d53] focus:ring-[#155d53] accent-[#155d53]"
            />
            <span>{tr.booking.bookingFamily}</span>
          </label>
        </div>

        {/* Row 1: First Name & Last Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="firstName"
              className="text-xs font-bold text-[#111e1a] dark:text-[#eef7f3] uppercase tracking-wider block mb-1.5"
            >
              {tr.booking.firstName} <span className="text-red-500">*</span>
            </label>
            <input
              id="firstName"
              type="text"
              required
              aria-required="true"
              aria-invalid={errors.firstName ? "true" : "false"}
              aria-describedby={errors.firstName ? "firstName-error" : undefined}
              value={patientData.firstName}
              onChange={(e) => {
                onChangePatientData("firstName", e.target.value);
                if (errors.firstName) {
                  setErrors((prev) => ({ ...prev, firstName: undefined }));
                }
              }}
              placeholder={isAr ? "مثال: أحمد" : "e.g. Amira"}
              className={`w-full text-xs font-medium px-3.5 py-2.5 rounded-xl border outline-none transition-all ${
                errors.firstName
                  ? "border-red-500 bg-red-50/40 dark:bg-red-950/20"
                  : "border-[#e2ece6] dark:border-[#1e3c33] focus:border-[#155d53] dark:focus:border-[#52c2ae] bg-[#fbfdfc] dark:bg-[#132822] text-[#111e1a] dark:text-[#eef7f3]"
              }`}
            />
            {errors.firstName && (
              <span id="firstName-error" role="alert" className="text-[10px] text-red-500 mt-1 block">
                {errors.firstName}
              </span>
            )}
          </div>

          <div>
            <label
              htmlFor="lastName"
              className="text-xs font-bold text-[#111e1a] dark:text-[#eef7f3] uppercase tracking-wider block mb-1.5"
            >
              {tr.booking.lastName} <span className="text-red-500">*</span>
            </label>
            <input
              id="lastName"
              type="text"
              required
              aria-required="true"
              aria-invalid={errors.lastName ? "true" : "false"}
              aria-describedby={errors.lastName ? "lastName-error" : undefined}
              value={patientData.lastName}
              onChange={(e) => {
                onChangePatientData("lastName", e.target.value);
                if (errors.lastName) {
                  setErrors((prev) => ({ ...prev, lastName: undefined }));
                }
              }}
              placeholder={isAr ? "مثال: محمود" : "e.g. El-Sayed"}
              className={`w-full text-xs font-medium px-3.5 py-2.5 rounded-xl border outline-none transition-all ${
                errors.lastName
                  ? "border-red-500 bg-red-50/40 dark:bg-red-950/20"
                  : "border-[#e2ece6] dark:border-[#1e3c33] focus:border-[#155d53] dark:focus:border-[#52c2ae] bg-[#fbfdfc] dark:bg-[#132822] text-[#111e1a] dark:text-[#eef7f3]"
              }`}
            />
            {errors.lastName && (
              <span id="lastName-error" role="alert" className="text-[10px] text-red-500 mt-1 block">
                {errors.lastName}
              </span>
            )}
          </div>
        </div>

        {/* Row 2: Mobile Phone & Email Address */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="phone"
              className="text-xs font-bold text-[#111e1a] dark:text-[#eef7f3] uppercase tracking-wider block mb-1.5"
            >
              {tr.booking.phone} <span className="text-red-500">*</span>
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-3 rounded-l-xl rtl:rounded-l-none rtl:rounded-r-xl border border-r-0 rtl:border-r rtl:border-l-0 border-[#e2ece6] dark:border-[#1e3c33] bg-[#f0faf5] dark:bg-[#142e26] text-xs font-bold text-[#155d53] dark:text-[#52c2ae]">
                +20
              </span>
              <input
                id="phone"
                type="tel"
                required
                aria-required="true"
                aria-invalid={errors.phone ? "true" : "false"}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                value={patientData.phone}
                onChange={(e) => {
                  onChangePatientData("phone", e.target.value);
                  if (errors.phone) {
                    setErrors((prev) => ({ ...prev, phone: undefined }));
                  }
                }}
                placeholder="100 123 4567"
                className={`w-full text-xs font-medium px-3.5 py-2.5 rounded-r-xl rtl:rounded-r-none rtl:rounded-l-xl border outline-none transition-all ${
                  errors.phone
                    ? "border-red-500 bg-red-50/40 dark:bg-red-950/20"
                    : "border-[#e2ece6] dark:border-[#1e3c33] focus:border-[#155d53] dark:focus:border-[#52c2ae] bg-[#fbfdfc] dark:bg-[#132822] text-[#111e1a] dark:text-[#eef7f3]"
                }`}
              />
            </div>
            {errors.phone && (
              <span id="phone-error" role="alert" className="text-[10px] text-red-500 mt-1 block">
                {errors.phone}
              </span>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="text-xs font-bold text-[#111e1a] dark:text-[#eef7f3] uppercase tracking-wider block mb-1.5"
            >
              {tr.booking.email} <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              required
              aria-required="true"
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={errors.email ? "email-error" : undefined}
              value={patientData.email}
              onChange={(e) => {
                onChangePatientData("email", e.target.value);
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              placeholder="patient@example.com"
              className={`w-full text-xs font-medium px-3.5 py-2.5 rounded-xl border outline-none transition-all ${
                errors.email
                  ? "border-red-500 bg-red-50/40 dark:bg-red-950/20"
                  : "border-[#e2ece6] dark:border-[#1e3c33] focus:border-[#155d53] dark:focus:border-[#52c2ae] bg-[#fbfdfc] dark:bg-[#132822] text-[#111e1a] dark:text-[#eef7f3]"
              }`}
            />
            {errors.email && (
              <span id="email-error" role="alert" className="text-[10px] text-red-500 mt-1 block">
                {errors.email}
              </span>
            )}
          </div>
        </div>

        {/* Row 3: National ID / Passport */}
        <div>
          <label
            htmlFor="nationalId"
            className="text-xs font-bold text-[#111e1a] dark:text-[#eef7f3] uppercase tracking-wider block mb-1.5"
          >
            {tr.booking.nationalId}
          </label>
          <input
            id="nationalId"
            type="text"
            value={patientData.nationalId}
            onChange={(e) => onChangePatientData("nationalId", e.target.value)}
            placeholder={isAr ? "14 رقماً للرقم القومي أو رقم جواز السفر" : "14-digit Egyptian National ID or Passport Number"}
            className="w-full text-xs font-medium px-3.5 py-2.5 rounded-xl border border-[#e2ece6] dark:border-[#1e3c33] focus:border-[#155d53] dark:focus:border-[#52c2ae] outline-none bg-[#fbfdfc] dark:bg-[#132822] text-[#111e1a] dark:text-[#eef7f3]"
          />
        </div>

        {/* Row 4: Primary Symptoms / Consultation Reason */}
        <div>
          <label
            htmlFor="reason"
            className="text-xs font-bold text-[#111e1a] dark:text-[#eef7f3] uppercase tracking-wider block mb-1.5"
          >
            {tr.booking.reason}
          </label>
          <textarea
            id="reason"
            rows={2}
            value={patientData.reason || ""}
            onChange={(e) => onChangePatientData("reason", e.target.value)}
            placeholder={tr.booking.reasonPlaceholder}
            className="w-full text-xs font-medium px-3.5 py-2.5 rounded-xl border border-[#e2ece6] dark:border-[#1e3c33] focus:border-[#155d53] dark:focus:border-[#52c2ae] outline-none bg-[#fbfdfc] dark:bg-[#132822] text-[#111e1a] dark:text-[#eef7f3] resize-none"
          />
          <p className="text-[10px] text-[#7a8c84] dark:text-[#8ea99e] mt-1">
            {tr.booking.reasonHelp}
          </p>
        </div>

        {/* Checkbox 1: WhatsApp and SMS */}
        <div className="pt-2">
          <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#24312d] dark:text-[#cce2d9]">
            <input
              type="checkbox"
              checked={patientData.optInWhatsapp}
              onChange={(e) => onChangePatientData("optInWhatsapp", e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded text-[#155d53] focus:ring-[#155d53] accent-[#155d53]"
            />
            <span>{tr.booking.whatsappConsent}</span>
          </label>
        </div>

        {/* Checkbox 2: 24-hour cancellation policy */}
        <div>
          <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#24312d] dark:text-[#cce2d9]">
            <input
              type="checkbox"
              aria-invalid={errors.agreeCancellation ? "true" : "false"}
              aria-describedby={errors.agreeCancellation ? "cancellation-error" : undefined}
              checked={patientData.agreeCancellation}
              onChange={(e) => {
                onChangePatientData("agreeCancellation", e.target.checked);
                if (errors.agreeCancellation) {
                  setErrors((prev) => ({ ...prev, agreeCancellation: undefined }));
                }
              }}
              className="mt-0.5 w-4 h-4 rounded text-[#155d53] focus:ring-[#155d53] accent-[#155d53]"
            />
            <span>{tr.booking.cancellationConsent}</span>
          </label>
          {errors.agreeCancellation && (
            <span id="cancellation-error" role="alert" className="text-[10px] text-red-500 mt-1 block pl-6 rtl:pl-0 rtl:pr-6">
              {errors.agreeCancellation}
            </span>
          )}
        </div>

        {/* Action Buttons Row */}
        <div className="pt-4 border-t border-[#edf3ef] dark:border-[#1e3c33] flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#cbe2d7] dark:border-[#244b3e] hover:border-[#155d53] dark:hover:border-[#52c2ae] hover:bg-[#f0faf5] dark:hover:bg-[#142e26] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] transition-colors cursor-pointer velora-btn-tactile"
          >
            <ArrowLeft className={`w-3.5 h-3.5 ${isAr ? "rotate-180" : ""}`} />
            <span>{tr.booking.backToStep2}</span>
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#155d53] hover:bg-[#104840] dark:bg-[#1b6b5f] dark:hover:bg-[#14544a] text-white text-xs sm:text-sm font-bold shadow-xs disabled:opacity-50 cursor-pointer velora-btn-tactile"
          >
            <span>{tr.booking.continueToStep4}</span>
            <ArrowRight className={`w-4 h-4 ${isAr ? "rotate-180" : ""}`} />
          </button>
        </div>
      </form>
    </div>
  );
}
