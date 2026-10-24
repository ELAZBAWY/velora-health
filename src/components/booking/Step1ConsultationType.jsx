"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { CONSULTATION_TYPES } from "@/data/bookingData";
import { DOCTORS } from "@/data/veloraData";
import { useApp } from "@/context/AppContext";
import { getLocalizedDoctor, formatLocalizedFee } from "@/lib/localeHelpers";

export default function Step1ConsultationType({
  consultationType,
  selectedDoctor,
  onSelectConsultationType,
  onSelectDoctor,
  onContinue,
}) {
  const { tr, isAr } = useApp();

  const currentType =
    CONSULTATION_TYPES.find((t) => t.id === consultationType) ||
    CONSULTATION_TYPES[0];

  const currentDoctor = selectedDoctor || DOCTORS[0];

  const arTypes = {
    "in-clinic": {
      name: "استشارة إكلينيكية بالعيادة (30 دقيقة)",
      tag: "كشف بالعيادة",
      duration: "30 دقيقة",
      description: "تقييم إكلينيكي وفحص تخصصي شامل مع وضع خطة علاجية مخصصة.",
    },
    telehealth: {
      name: "استشارة فيديو مشفرة عن بُعد (25 دقيقة)",
      tag: "استشارة عن بُعد",
      duration: "25 دقيقة",
      description: "متابعة إكلينيكية رقمية عالية الأمان مع روشتة إلكترونية معتمدة.",
    },
    procedure: {
      name: "تقييم إكلينيكي وإجرائي متقدم (45 دقيقة)",
      tag: "تقييم إجرائي",
      duration: "45 دقيقة",
      description: "فحص إجرائي تشخيصي تخصصي متقدم مع تقرير تفصيلي للحالة.",
    },
  };

  return (
    <div className="bg-white dark:bg-[#0f221c] rounded-2xl p-5 sm:p-6 border border-[#d8ebe1] dark:border-[#1e3c33] shadow-2xs mb-4 transition-colors">
      <div className="flex items-center justify-between pb-3 border-b border-[#edf3ef] dark:border-[#1e3c33] mb-5">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#155d53] dark:text-[#52c2ae] bg-[#eef7f3] dark:bg-[#142e26] border border-[#d8ebe1] dark:border-[#224d40] px-2.5 py-0.5 rounded-full inline-block mb-1">
            {isAr ? "الخطوة 1 من 4" : "STEP 1 OF 4"}
          </span>
          <h3 className="text-base font-bold text-[#111e1a] dark:text-white mt-0.5">
            {isAr ? "تحديد نوع الاستشارة والطبيب الاستشاري" : "Select Consultation Type & Consultant Doctor"}
          </h3>
        </div>
        <span className="text-[10px] font-semibold text-[#155d53] dark:text-[#52c2ae] bg-[#d5eae0] dark:bg-[#173a30] px-2.5 py-1 rounded-full border border-[#bdddc9] dark:border-[#204a3e]">
          {tr.booking.activeStepBadge}
        </span>
      </div>

      {/* Doctor Picker */}
      <div className="mb-5">
        <label className="text-xs font-bold text-[#111e1a] dark:text-[#eef7f3] uppercase tracking-wider block mb-2">
          {tr.booking.selectDoctor}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {DOCTORS.map((rawDoc) => {
            const doc = getLocalizedDoctor(rawDoc, isAr);
            const isSelected = currentDoctor.id === doc.id;

            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => onSelectDoctor(rawDoc)}
                className={`p-3 rounded-xl border text-left rtl:text-right flex items-center gap-3 transition-all cursor-pointer ${
                  isSelected
                    ? "border-[#155d53] dark:border-[#52c2ae] bg-[#f0faf5] dark:bg-[#142e26] ring-1 ring-[#155d53] dark:ring-[#52c2ae]"
                    : "border-[#e2ece6] dark:border-[#1e3c33] hover:bg-[#f8fbf9] dark:hover:bg-[#132822] hover:border-[#b8d5c8] dark:hover:border-[#2a5446]"
                }`}
              >
                <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-[#cce2d7] dark:border-[#244b3e]">
                  <Image
                    src={doc.image}
                    alt={doc.name}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#111e1a] dark:text-[#eef7f3] truncate">
                    {doc.name}
                  </div>
                  <div className="text-[10px] text-[#5b6864] dark:text-[#8ea99e] truncate">
                    {doc.department}
                  </div>
                  <div className="text-[10px] font-semibold text-[#155d53] dark:text-[#52c2ae]">
                    {formatLocalizedFee(doc.consultationFee, isAr)}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Consultation Type Radio Grid */}
      <div className="space-y-2.5 mb-6">
        <label className="text-xs font-bold text-[#111e1a] dark:text-[#eef7f3] uppercase tracking-wider block mb-2">
          {tr.booking.consultationFormat}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {CONSULTATION_TYPES.map((type) => {
            const isSelected = currentType.id === type.id;
            const localized = isAr ? arTypes[type.id] : null;
            const typeName = localized?.name || type.name;
            const typeTag = localized?.tag || type.tag;
            const typeDuration = localized?.duration || type.duration;
            const typeDesc = localized?.description || type.description;

            return (
              <div
                key={type.id}
                onClick={() => onSelectConsultationType(type.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                  isSelected
                    ? "border-[#155d53] dark:border-[#52c2ae] bg-[#f0faf5] dark:bg-[#142e26] ring-1 ring-[#155d53] dark:ring-[#52c2ae]"
                    : "border-[#e2ece6] dark:border-[#1e3c33] hover:bg-[#f8fbf9] dark:hover:bg-[#132822] hover:border-[#b8d5c8] dark:hover:border-[#2a5446]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#155d53] dark:text-[#52c2ae] bg-white dark:bg-[#0f221c] px-2 py-0.5 rounded border border-[#cce2d7] dark:border-[#224d40]">
                      {typeDuration}
                    </span>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />
                    )}
                  </div>
                  <h4 className="text-xs font-bold text-[#111e1a] dark:text-white mb-1">
                    {typeName}
                  </h4>
                  <p className="text-[11px] text-[#5b6864] dark:text-[#8ea99e] leading-relaxed">
                    {typeDesc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action */}
      <div className="flex justify-end pt-3 border-t border-[#edf3ef] dark:border-[#1e3c33]">
        <button
          type="button"
          onClick={onContinue}
          className="px-5 py-2.5 rounded-xl bg-[#155d53] hover:bg-[#104840] dark:bg-[#1b6b5f] dark:hover:bg-[#14544a] velora-btn-tactile text-white text-xs font-bold shadow-xs cursor-pointer"
        >
          {tr.booking.step1Continue}
        </button>
      </div>
    </div>
  );
}
