"use client";

import React from "react";
import Image from "next/image";
import {
  Calendar,
  Clock,
  Edit2,
  ArrowLeft,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { CONSULTATION_TYPES } from "@/data/bookingData";
import { useApp } from "@/context/AppContext";
import {
  getLocalizedDoctor,
  formatLocalizedFee,
  formatLocalizedDate,
  formatLocalizedSlot,
} from "@/lib/localeHelpers";

export default function Step4ReviewConfirm({
  selectedDoctor,
  consultationType,
  selectedDate,
  selectedSlot,
  patientData,
  onEditStep,
  onBack,
  onConfirm,
  isSubmitting,
}) {
  const { tr, isAr } = useApp();
  const doc = getLocalizedDoctor(selectedDoctor, isAr);

  const currentType =
    CONSULTATION_TYPES.find((t) => t.id === consultationType) ||
    CONSULTATION_TYPES[0];

  const parseFee = (feeStr) => {
    if (!feeStr) return 850;
    const num = parseInt(feeStr.replace(/[^0-9]/g, ""), 10);
    return isNaN(num) ? 850 : num;
  };

  const baseFee = parseFee(selectedDoctor?.consultationFee);
  const feeNumber = Math.round(baseFee * (currentType.feeMultiplier || 1));
  const rawFormattedFee = `EGP ${feeNumber.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
  const formattedFee = formatLocalizedFee(rawFormattedFee, isAr);

  const patientFullName = `${patientData.firstName || (isAr ? "مريض" : "Patient")} ${
    patientData.lastName || ""
  }`.trim();

  const maskedId = patientData.nationalId
    ? `**** **** ${patientData.nationalId.slice(-4)}`
    : (isAr ? "غير محدد" : "Not Provided");

  const arTags = {
    "in-clinic": "كشف بالعيادة",
    telehealth: "استشارة عن بُعد",
    procedure: "تقييم إجرائي",
  };
  const formatTag = isAr ? arTags[currentType.id] || currentType.tag : currentType.tag;

  return (
    <div className="bg-white dark:bg-[#0f221c] rounded-2xl p-5 sm:p-7 border border-[#d8ebe1] dark:border-[#1e3c33] shadow-2xs mb-6 transition-colors">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#edf3ef] dark:border-[#1e3c33] mb-6 gap-2">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#155d53] dark:text-[#52c2ae] bg-[#eef7f3] dark:bg-[#142e26] border border-[#d8ebe1] dark:border-[#224d40] px-2.5 py-0.5 rounded-full inline-block mb-1">
            {isAr ? "الخطوة 4 من 4 · المراجعة النهائية" : "STEP 4 OF 4 · FINAL REVIEW"}
          </span>
          <h2 className="text-base sm:text-lg font-bold text-[#111e1a] dark:text-white leading-tight">
            {tr.booking.step4Header}
          </h2>
          <p className="text-xs text-[#5b6864] dark:text-[#8ea99e] mt-0.5">
            {tr.booking.step4Subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold text-[#155d53] dark:text-[#52c2ae] bg-[#d5eae0] dark:bg-[#173a30] px-2.5 py-1 rounded-full border border-[#bdddc9] dark:border-[#204a3e]">
            {tr.booking.readyBadge}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {/* Section 1: Consultant & Consultation Format */}
        <div className="rounded-xl border border-[#e2ece6] dark:border-[#1e3c33] bg-[#fbfdfc] dark:bg-[#132822] p-4 transition-colors">
          <div className="flex items-center justify-between pb-3 border-b border-[#edf3ef] dark:border-[#1e3c33] mb-3">
            <span className="text-[11px] font-bold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wider">
              {tr.booking.reviewConsultant}
            </span>
            <button
              type="button"
              onClick={() => onEditStep(1)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#cbe2d7] dark:border-[#244b3e] hover:border-[#155d53] dark:hover:border-[#52c2ae] hover:bg-[#f0faf5] dark:hover:bg-[#142e26] text-[11px] font-semibold text-[#155d53] dark:text-[#52c2ae] transition-colors cursor-pointer"
            >
              <Edit2 className="w-3 h-3" />
              <span>{tr.common.edit}</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-[#d8ebe1] dark:border-[#1e3c33] bg-[#f0faf5] dark:bg-[#142e26]">
              <Image
                src={doc?.image || "/images/doctor-sarah.jpg"}
                alt={doc?.name || "Consultant Doctor"}
                fill
                sizes="56px"
                className="object-cover object-top"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#155d53] dark:text-[#52c2ae]">
                  {doc?.department}
                </span>
                <span className="text-[10px] font-semibold text-[#496459] dark:text-[#8ea99e] bg-[#eef7f3] dark:bg-[#142e26] border border-[#d8ebe1] dark:border-[#1e3c33] px-2 py-0.5 rounded">
                  {formatTag}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#111e1a] dark:text-white">
                {doc?.name}
              </h3>
              <p className="text-xs text-[#5b6864] dark:text-[#8ea99e]">
                {doc?.credentials} • {doc?.suite || "Clinical Arts Pavilion"}
              </p>
            </div>
          </div>
        </div>

        {/* Section 2: Date & Scheduled Slot */}
        <div className="rounded-xl border border-[#e2ece6] dark:border-[#1e3c33] bg-[#fbfdfc] dark:bg-[#132822] p-4 transition-colors">
          <div className="flex items-center justify-between pb-3 border-b border-[#edf3ef] dark:border-[#1e3c33] mb-3">
            <span className="text-[11px] font-bold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wider">
              {tr.booking.reviewSchedule}
            </span>
            <button
              type="button"
              onClick={() => onEditStep(2)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#cbe2d7] dark:border-[#244b3e] hover:border-[#155d53] dark:hover:border-[#52c2ae] hover:bg-[#f0faf5] dark:hover:bg-[#142e26] text-[11px] font-semibold text-[#155d53] dark:text-[#52c2ae] transition-colors cursor-pointer"
            >
              <Edit2 className="w-3 h-3" />
              <span>{tr.common.edit}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="flex items-start gap-2.5 bg-white dark:bg-[#0f221c] p-3 rounded-lg border border-[#edf3ef] dark:border-[#1e3c33]">
              <Calendar className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae] shrink-0 mt-0.5" />
              <div>
                <div className="text-[10px] font-semibold text-[#7a8c84] dark:text-[#8ea99e] uppercase tracking-wider">
                  {isAr ? "تاريخ الموعد المعتمد" : "Appointment Date"}
                </div>
                <div className="font-bold text-[#111e1a] dark:text-white text-xs sm:text-sm mt-0.5">
                  {formatLocalizedDate(selectedDate, isAr) || "Scheduled Date"}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 bg-white dark:bg-[#0f221c] p-3 rounded-lg border border-[#edf3ef] dark:border-[#1e3c33]">
              <Clock className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae] shrink-0 mt-0.5" />
              <div>
                <div className="text-[10px] font-semibold text-[#7a8c84] dark:text-[#8ea99e] uppercase tracking-wider">
                  {isAr ? "وقت الحضور والنافذة الزمنية" : "Arrival & Slot Window"}
                </div>
                <div className="font-bold text-[#111e1a] dark:text-white text-xs sm:text-sm mt-0.5">
                  {formatLocalizedSlot(selectedSlot, isAr) || "11:30 AM"} (GMT+3)
                </div>
                <div className="text-[10px] text-[#5b6864] dark:text-[#8ea99e] mt-0.5">
                  {tr.booking.checkInTime}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Patient Information & Contact */}
        <div className="rounded-xl border border-[#e2ece6] dark:border-[#1e3c33] bg-[#fbfdfc] dark:bg-[#132822] p-4 transition-colors">
          <div className="flex items-center justify-between pb-3 border-b border-[#edf3ef] dark:border-[#1e3c33] mb-3">
            <span className="text-[11px] font-bold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wider">
              {tr.booking.reviewPatient}
            </span>
            <button
              type="button"
              onClick={() => onEditStep(3)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#cbe2d7] dark:border-[#244b3e] hover:border-[#155d53] dark:hover:border-[#52c2ae] hover:bg-[#f0faf5] dark:hover:bg-[#142e26] text-[11px] font-semibold text-[#155d53] dark:text-[#52c2ae] transition-colors cursor-pointer"
            >
              <Edit2 className="w-3 h-3" />
              <span>{tr.common.edit}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs mb-3">
            <div className="space-y-1">
              <div className="text-[10px] text-[#7a8c84] dark:text-[#8ea99e] uppercase tracking-wider font-semibold">
                {tr.booking.boxPatient}
              </div>
              <div className="font-bold text-[#111e1a] dark:text-white">
                {patientFullName || "Registered Patient"}
              </div>
              <div className="text-[11px] text-[#5b6864] dark:text-[#8ea99e]">
                {isAr ? "نوع الحجز: " : "Booking Context: "}
                {patientData.bookingFor === "family" ? tr.booking.bookingFamily : tr.booking.bookingMyself}
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] text-[#7a8c84] dark:text-[#8ea99e] uppercase tracking-wider font-semibold">
                {isAr ? "الهاتف والتواصل" : "Mobile & Communications"}
              </div>
              <div className="font-bold text-[#111e1a] dark:text-white">
                {patientData.countryCode || "+20"} {patientData.phone || "Not specified"}
              </div>
              <div className="text-[11px] text-[#5b6864] dark:text-[#8ea99e] truncate">
                {patientData.email || "Not specified"}
              </div>
            </div>
          </div>

          {patientData.reason && (
            <div className="pt-2.5 border-t border-[#edf3ef] dark:border-[#1e3c33] text-xs">
              <span className="text-[10px] text-[#7a8c84] dark:text-[#8ea99e] uppercase tracking-wider font-semibold block mb-0.5">
                {isAr ? "سبب الاستشارة / الأعراض:" : "Consultation Focus / Reason:"}
              </span>
              <p className="text-[#33463f] dark:text-[#cce2d9] italic bg-white dark:bg-[#0f221c] p-2.5 rounded-lg border border-[#edf3ef] dark:border-[#1e3c33]">
                &ldquo;{patientData.reason}&rdquo;
              </p>
            </div>
          )}

          <div className="mt-3 flex items-center gap-2 text-[11px] text-[#4d5e57] dark:text-[#8ea99e] bg-[#f0faf5] dark:bg-[#142e26] p-2.5 rounded-lg border border-[#d6ebe0] dark:border-[#224d40]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
            <span>
              {patientData.optInWhatsapp
                ? tr.booking.instantDispatched
                : tr.booking.emailDispatched}
            </span>
          </div>
        </div>

        {/* Section 4: Transparent Fee Breakdown */}
        <div className="rounded-xl border border-[#cbe2d7] dark:border-[#224d40] bg-[#f0faf5] dark:bg-[#142e26] p-4 text-xs">
          <div className="flex items-center justify-between pb-2 border-b border-[#d8ebe1] dark:border-[#1e3c33] mb-2">
            <span className="font-bold text-[#111e1a] dark:text-white">{tr.booking.reviewFinancial}</span>
            <span className="text-[10px] font-semibold text-[#155d53] dark:text-[#52c2ae] bg-white dark:bg-[#0f221c] border border-[#cbe2d7] dark:border-[#224d40] px-2 py-0.5 rounded">
              {tr.booking.standardConsultation}
            </span>
          </div>

          <div className="space-y-1.5 text-[#5b6864] dark:text-[#8ea99e]">
            <div className="flex justify-between">
              <span>{doc?.name}</span>
              <span className="font-semibold text-[#111e1a] dark:text-white">{formattedFee}</span>
            </div>
            <div className="flex justify-between">
              <span>{tr.booking.facilityFee}</span>
              <span className="font-semibold text-[#155d53] dark:text-[#52c2ae]">{tr.booking.complimentary}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#d8ebe1] dark:border-[#1e3c33] text-sm font-bold text-[#111e1a] dark:text-white">
              <span>{tr.booking.totalEstimatedFee}</span>
              <span className="text-[#155d53] dark:text-[#52c2ae]">{formattedFee}</span>
            </div>
          </div>

          <p className="text-[11px] text-[#5b6864] dark:text-[#8ea99e] mt-2 pt-2 border-t border-[#d8ebe1]/60 dark:border-[#1e3c33]/60">
            • <strong>{isAr ? "الدفع عند الحضور:" : "Payable on Arrival:"}</strong> {tr.booking.payableOnArrivalNotice}
          </p>
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="pt-6 mt-6 border-t border-[#edf3ef] dark:border-[#1e3c33] flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#cbe2d7] dark:border-[#244b3e] hover:border-[#155d53] dark:hover:border-[#52c2ae] hover:bg-[#f0faf5] dark:hover:bg-[#142e26] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] transition-colors cursor-pointer disabled:opacity-50 velora-btn-tactile"
        >
          <ArrowLeft className={`w-3.5 h-3.5 ${isAr ? "rotate-180" : ""}`} />
          <span>{tr.booking.backToStep3}</span>
        </button>

        <button
          type="button"
          onClick={onConfirm}
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#155d53] hover:bg-[#104840] dark:bg-[#1b6b5f] dark:hover:bg-[#14544a] text-white text-xs sm:text-sm font-bold shadow-xs disabled:opacity-50 cursor-pointer velora-btn-tactile"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{tr.booking.confirmingState}</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>{tr.booking.confirmAndBook}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
