"use client";

import React from "react";
import { Check } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function BookingStepper({
  currentStep,
  maxCompletedStep = 1,
  isConfirmed = false,
  onStepClick,
}) {
  const { tr, isAr } = useApp();

  const steps = [
    { number: 1, id: "consultation-type", label: tr.booking.step1, stepKey: isAr ? "الخطوة 01" : "STEP 01" },
    { number: 2, id: "date-time", label: tr.booking.step2, stepKey: isAr ? "الخطوة 02" : "STEP 02" },
    { number: 3, id: "patient-info", label: tr.booking.step3, stepKey: isAr ? "الخطوة 03" : "STEP 03" },
    { number: 4, id: "review-confirm", label: tr.booking.step4, stepKey: isAr ? "الخطوة 04" : "STEP 04" },
  ];

  return (
    <nav aria-label="Booking steps" className="my-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
        {steps.map((step) => {
          const isCompleted = isConfirmed || currentStep > step.number;
          const isActive = !isConfirmed && currentStep === step.number;
          const isClickable = !isConfirmed && step.number < currentStep;

          return (
            <button
              key={step.number}
              type="button"
              onClick={() => isClickable && onStepClick(step.number)}
              disabled={!isClickable}
              aria-current={isActive ? "step" : undefined}
              className={`p-3 sm:p-3.5 rounded-2xl border text-left rtl:text-right transition-all duration-200 flex items-center gap-3 ${
                isActive
                  ? "bg-[#155d53] dark:bg-[#1a685c] text-white border-[#155d53] dark:border-[#1a685c] shadow-xs"
                  : isCompleted
                  ? isClickable
                    ? "bg-white dark:bg-[#0f221c] text-[#24312d] dark:text-[#cce2d9] border-[#d8ebe1] dark:border-[#1e3c33] hover:border-[#155d53] dark:hover:border-[#52c2ae] hover:bg-[#f0faf5] dark:hover:bg-[#142e26] cursor-pointer velora-btn-tactile"
                    : "bg-white dark:bg-[#0f221c] text-[#24312d] dark:text-[#cce2d9] border-[#d8ebe1] dark:border-[#1e3c33] cursor-default"
                  : "bg-white/70 dark:bg-[#0f221c]/60 text-[#7a8c84] dark:text-[#526f63] border-[#e2ece6] dark:border-[#183028] cursor-not-allowed opacity-75"
              }`}
            >
              {/* Icon / Number Indicator */}
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-bold transition-all duration-200 ${
                  isActive
                    ? "bg-white text-[#155d53] dark:bg-white dark:text-[#155d53]"
                    : isCompleted
                    ? "bg-[#155d53] dark:bg-[#52c2ae] text-white dark:text-[#091612]"
                    : "bg-[#edf4f0] dark:bg-[#163029] text-[#7a8c84] dark:text-[#8ea99e]"
                }`}
              >
                {isCompleted ? (
                  <Check className="w-3.5 h-3.5 stroke-[3] velora-animate-scale-in" />
                ) : (
                  <span>{step.number}</span>
                )}
              </div>

              {/* Text */}
              <div className="min-w-0">
                <div
                  className={`text-[10px] font-bold uppercase tracking-wider ${
                    isActive
                      ? "text-[#acf0e0] dark:text-[#acf0e0]"
                      : isCompleted
                      ? "text-[#155d53] dark:text-[#52c2ae]"
                      : "text-[#7a8c84] dark:text-[#6a877c]"
                  }`}
                >
                  {isConfirmed
                    ? tr.booking.verifiedBadge
                    : isActive
                    ? tr.booking.activeStepBadge
                    : isCompleted
                    ? tr.booking.completedBadge
                    : step.stepKey}
                </div>
                <div
                  className={`text-xs font-bold truncate ${
                    isActive
                      ? "text-white"
                      : isCompleted
                      ? "text-[#111e1a] dark:text-white"
                      : "text-[#5b6864] dark:text-[#8ea99e]"
                  }`}
                >
                  {step.label}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
