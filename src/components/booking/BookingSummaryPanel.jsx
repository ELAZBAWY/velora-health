"use client";

import React from "react";
import Image from "next/image";
import {
  MapPin,
  Calendar,
  Clock,
  Stethoscope,
  CreditCard,
  Headphones,
  CheckCircle2,
} from "lucide-react";
import { CONSULTATION_TYPES } from "@/data/bookingData";
import { useApp } from "@/context/AppContext";
import {
  getLocalizedDoctor,
  formatLocalizedFee,
  formatLocalizedDate,
  formatLocalizedSlot,
} from "@/lib/localeHelpers";

export default function BookingSummaryPanel({
  selectedDoctor,
  consultationType,
  selectedDate,
  selectedSlot,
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

  return (
    <div className="space-y-4">
      {/* Main Booking Summary Card */}
      <div className="bg-white dark:bg-[#0f221c] rounded-2xl p-5 sm:p-6 border border-[#dcebe3] dark:border-[#1e3c33] shadow-xs transition-colors">
        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 border-b border-[#edf3ef] dark:border-[#1e3c33] mb-4">
          <h3 className="text-sm font-bold text-[#111e1a] dark:text-white">
            {tr.booking.summaryTitle}
          </h3>
          <span className="text-[10px] font-semibold text-[#155d53] dark:text-[#52c2ae] bg-[#d5eae0] dark:bg-[#173a30] px-2 py-0.5 rounded-full border border-[#bdddc9] dark:border-[#204a3e]">
            {tr.booking.oneVisit}
          </span>
        </div>

        {/* Doctor Identity */}
        <div className="flex items-center gap-3 pb-4 border-b border-[#edf3ef] dark:border-[#1e3c33]">
          <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-[#d8ebe1] dark:border-[#1e3c33] bg-[#f0faf5] dark:bg-[#142e26]">
            <Image
              src={doc?.image || "/images/doctor-sarah.jpg"}
              alt={doc?.name || "Dr. Sarah Ahmed"}
              fill
              className="object-cover object-top"
              sizes="48px"
            />
          </div>

          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#155d53] dark:text-[#52c2ae] truncate">
              {doc?.department}
            </div>
            <h4 className="text-sm font-bold text-[#111e1a] dark:text-[#eef7f3] truncate">
              {doc?.name}
            </h4>
            <p className="text-[11px] text-[#5b6864] dark:text-[#8ea99e] truncate">
              {doc?.credentials}
            </p>
          </div>
        </div>

        {/* Details List */}
        <div className="py-3.5 space-y-3 text-xs border-b border-[#edf3ef] dark:border-[#1e3c33]">
          {/* Location */}
          <div className="flex items-start gap-2.5">
            <MapPin className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-[#111e1a] dark:text-[#eef7f3]">
                {isAr ? "فرع فيلورا القاهرة الجديدة" : "VELORA New Cairo Center"}
              </div>
              <div className="text-[11px] text-[#5b6864] dark:text-[#8ea99e]">
                {isAr ? "شارع التسعين الشمالي" : "Plot 77, North 90th St."} • {doc?.suite || "Clinical Arts Pavilion"}
              </div>
            </div>
          </div>

          {/* Date & Time */}
          <div className="flex items-start gap-2.5">
            <Calendar className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-[#111e1a] dark:text-[#eef7f3]">
                {formatLocalizedDate(selectedDate, isAr) || "Scheduled Date"}
              </div>
              <div className="text-[11px] text-[#5b6864] dark:text-[#8ea99e]">
                {formatLocalizedSlot(selectedSlot, isAr) || "11:30 AM"} (GMT+3)
              </div>
            </div>
          </div>

          {/* Service */}
          <div className="flex items-start gap-2.5">
            <Stethoscope className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-[#111e1a] dark:text-[#eef7f3]">
                {isAr ? "استشارة إكلينيكية متخصصة" : "Specialist Consultation"}
              </div>
              <div className="text-[11px] text-[#5b6864] dark:text-[#8ea99e]">
                {isAr ? "فحص متأنٍ لمدة 30 دقيقة" : currentType.description}
              </div>
            </div>
          </div>
        </div>

        {/* Financial Breakdown */}
        <div className="py-3.5 space-y-2 text-xs border-b border-[#edf3ef] dark:border-[#1e3c33]">
          <div className="flex items-center justify-between text-[#3f4946] dark:text-[#a6c1b7]">
            <span>{isAr ? "رسوم الاستشارة" : "Consultation Fee"}</span>
            <span className="font-bold text-[#111e1a] dark:text-white">{formattedFee}</span>
          </div>

          <div className="flex items-center justify-between text-[#3f4946] dark:text-[#a6c1b7]">
            <span>{isAr ? "رسوم الحجز والإدارة" : "Booking & Admin Fee"}</span>
            <span className="font-bold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wider text-[11px]">
              {isAr ? "مجاناً" : "FREE"}
            </span>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#edf3ef] dark:border-[#1e3c33] text-sm">
            <span className="font-bold text-[#111e1a] dark:text-white">
              {isAr ? "إجمالي المبلغ المستحق" : "Total Payable"}
            </span>
            <span className="font-bold text-[#155d53] dark:text-[#52c2ae]">{formattedFee}</span>
          </div>
        </div>

        {/* Payment Options Note */}
        <div className="mt-3.5 bg-[#f0faf5] dark:bg-[#142e26] rounded-xl p-3 border border-[#d6ebe0] dark:border-[#224d40] flex items-center gap-2.5 text-xs text-[#2d3a36] dark:text-[#cce2d9]">
          <CreditCard className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
          <div className="text-[11px]">
            <span className="font-bold text-[#155d53] dark:text-[#52c2ae]">
              {isAr ? "خيارات السداد: " : "Payment Options: "}
            </span>
            {isAr ? "تسدد في الاستقبال عند الحضور (نقداً أو بالبطاقة)" : "Payable on arrival or checkout at clinic"}
          </div>
        </div>

        {/* Guarantee Bullet Points */}
        <div className="mt-4 pt-3 border-t border-[#edf3ef] dark:border-[#1e3c33] space-y-1.5 text-[11px] text-[#496459] dark:text-[#8ea99e]">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
            <span>{isAr ? "إلغاء مجاني حتى 24 ساعة قبل الموعد" : "Free cancellation up to 24 hours prior"}</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
            <span>{isAr ? "تأكيد فوري عبر واتساب والرسائل القصيرة" : "Instant SMS, WhatsApp & Calendar invite"}</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
            <span>{isAr ? "دخول مضمون للعيادة خلال 15 دقيقة" : "Guaranteed check-in within 15 minutes"}</span>
          </div>
        </div>
      </div>

      {/* Telephone Assistance Card */}
      <div className="bg-white dark:bg-[#0f221c] rounded-2xl p-4 border border-[#e2ece6] dark:border-[#1e3c33] shadow-2xs flex items-center justify-between gap-3 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#e4f3ec] dark:bg-[#142e26] text-[#155d53] dark:text-[#52c2ae] flex items-center justify-center shrink-0">
            <Headphones className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#111e1a] dark:text-white">
              {isAr ? "هل تحتاج لمساعدة هاتفية؟" : "Need telephone assistance?"}
            </div>
            <a
              href="tel:19820"
              className="text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] hover:underline"
            >
              {isAr ? "اتصل بـ 19820 (فرعي 3)" : "Call 19820 (Ext 3)"}
            </a>
          </div>
        </div>

        <span className="text-[10px] text-[#6d7e77] dark:text-[#8ea99e] bg-[#f8fbf9] dark:bg-[#132822] border border-[#e6eae7] dark:border-[#1e3c33] px-2 py-0.5 rounded">
          {isAr ? "متاح 24/7" : "Available 24/7"}
        </span>
      </div>
    </div>
  );
}
