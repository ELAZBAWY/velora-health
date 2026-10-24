"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import BookingHeader from "./BookingHeader";
import BookingStepper from "./BookingStepper";
import Step1ConsultationType from "./Step1ConsultationType";
import Step2DateTime from "./Step2DateTime";
import Step3PatientInfo from "./Step3PatientInfo";
import Step4ReviewConfirm from "./Step4ReviewConfirm";
import BookingSummaryPanel from "./BookingSummaryPanel";
import ConfirmationArrivalSection from "./ConfirmationArrivalSection";

import { DOCTORS, getDoctorBySlug } from "@/data/veloraData";
import { INITIAL_PATIENT_DATA } from "@/data/bookingData";

export default function BookingFlowManager() {
  const searchParams = useSearchParams();
  const doctorParam = searchParams.get("doctor");
  const slotParam = searchParams.get("slot");
  const dateParam = searchParams.get("date");

  // Format default tomorrow date dynamically
  const getTomorrowFormatted = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  // Determine selected doctor (URL param -> user selection -> default DOCTORS[0])
  // Handles invalid or unrecognized slugs gracefully without crashing
  const [userSelectedDoctor, setUserSelectedDoctor] = useState(null);
  const resolvedFromParam = doctorParam
    ? getDoctorBySlug(doctorParam) || DOCTORS.find((d) => d.id === doctorParam)
    : null;
  const selectedDoctor = userSelectedDoctor || resolvedFromParam || DOCTORS[0];

  const [consultationType, setConsultationType] = useState("in-clinic");
  const [selectedDate, setSelectedDate] = useState(
    dateParam || getTomorrowFormatted()
  );
  const [selectedSlot, setSelectedSlot] = useState(slotParam || "11:30 AM");
  const [patientData, setPatientData] = useState(INITIAL_PATIENT_DATA);

  // Sequential Wizard State:
  // Step 1: Consultation Type & Doctor Selection
  // Step 2: Date & Time Schedule Selection
  // Step 3: Patient Information & Contact Details Form
  // Step 4: Review & Final Confirmation Screen
  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState("forward"); // "forward" | "backward"
  const [maxCompletedStep, setMaxCompletedStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [bookingReference, setBookingReference] = useState("#VLR-2026-8842");

  const handlePatientDataChange = (field, value) => {
    setPatientData((prev) => ({ ...prev, [field]: value }));
  };

  // Safe guarded step navigation with animation lock
  const navigateToStep = (targetStep, dir) => {
    if (isTransitioning || isConfirmed || targetStep === currentStep) return;
    setIsTransitioning(true);
    setDirection(dir);
    setCurrentStep(targetStep);
    if (dir === "forward") {
      setMaxCompletedStep((prev) => Math.max(prev, currentStep));
    }
    setTimeout(() => {
      setIsTransitioning(false);
    }, 280);
  };

  // Navigation: Backward click on completed prior steps in Stepper
  const handleStepClick = (stepNumber) => {
    if (stepNumber < currentStep && !isConfirmed) {
      navigateToStep(stepNumber, "backward");
    }
  };

  // Direct edit jump from Step 4 Review Screen
  const handleEditStep = (stepNumber) => {
    if (stepNumber < 4 && !isConfirmed) {
      navigateToStep(stepNumber, "backward");
    }
  };

  // Forward Navigation: Step 1 -> Step 2
  const handleContinueFromStep1 = () => {
    navigateToStep(2, "forward");
  };

  // Forward Navigation: Step 2 -> Step 3
  const handleContinueFromStep2 = () => {
    navigateToStep(3, "forward");
  };

  // Forward Navigation: Step 3 -> Step 4
  const handleContinueFromStep3 = () => {
    navigateToStep(4, "forward");
  };

  // Backward Navigation: Step 2 -> Step 1
  const handleBackToStep1 = () => {
    navigateToStep(1, "backward");
  };

  // Backward Navigation: Step 3 -> Step 2
  const handleBackToStep2 = () => {
    navigateToStep(2, "backward");
  };

  // Backward Navigation: Step 4 -> Step 3
  const handleBackToStep3 = () => {
    navigateToStep(3, "backward");
  };

  // Final Placement from Step 4
  const handleConfirmBooking = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsConfirmed(true);
      setCurrentStep(4);
      // Generate randomized demo reference code
      const randRef = `#VLR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      setBookingReference(randRef);

      // Scroll to top smoothly so user sees the confirmation state clearly
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 450);
  };

  // Reset booking session to book another appointment
  const handleResetBooking = () => {
    setIsConfirmed(false);
    setCurrentStep(1);
    setDirection("forward");
    setMaxCompletedStep(1);
    setPatientData(INITIAL_PATIENT_DATA);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full bg-[#eefdf6] dark:bg-[#091612] text-[#111e1a] dark:text-[#eef7f3] min-h-screen py-4 sm:py-6 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Page Title & Time Meta */}
        <BookingHeader />

        {/* 4-Step Progress Indicator */}
        <BookingStepper
          currentStep={currentStep}
          maxCompletedStep={maxCompletedStep}
          isConfirmed={isConfirmed}
          onStepClick={handleStepClick}
        />

        {/* Sequential Wizard Body: Only active step or confirmation is shown */}
        {!isConfirmed ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
            {/* Left Column: Exactly One Active Step Rendered (8 cols) */}
            <main
              id="booking-wizard-content"
              aria-live="polite"
              className="lg:col-span-8 overflow-hidden"
            >
              <div
                key={currentStep}
                className={
                  direction === "forward"
                    ? "wizard-forward-enter"
                    : "wizard-backward-enter"
                }
              >
                {currentStep === 1 && (
                  <Step1ConsultationType
                    consultationType={consultationType}
                    selectedDoctor={selectedDoctor}
                    onSelectConsultationType={setConsultationType}
                    onSelectDoctor={(doc) => setUserSelectedDoctor(doc)}
                    onContinue={handleContinueFromStep1}
                  />
                )}

                {currentStep === 2 && (
                  <Step2DateTime
                    selectedDoctor={selectedDoctor}
                    selectedDate={selectedDate}
                    selectedSlot={selectedSlot}
                    onSelectDate={setSelectedDate}
                    onSelectSlot={setSelectedSlot}
                    onBack={handleBackToStep1}
                    onContinue={handleContinueFromStep2}
                  />
                )}

                {currentStep === 3 && (
                  <Step3PatientInfo
                    selectedDoctor={selectedDoctor}
                    patientData={patientData}
                    onChangePatientData={handlePatientDataChange}
                    onBack={handleBackToStep2}
                    onSubmit={handleContinueFromStep3}
                    isSubmitting={isSubmitting}
                  />
                )}

                {currentStep === 4 && (
                  <Step4ReviewConfirm
                    selectedDoctor={selectedDoctor}
                    consultationType={consultationType}
                    selectedDate={selectedDate}
                    selectedSlot={selectedSlot}
                    patientData={patientData}
                    onEditStep={handleEditStep}
                    onBack={handleBackToStep3}
                    onConfirm={handleConfirmBooking}
                    isSubmitting={isSubmitting}
                  />
                )}
              </div>
            </main>

            {/* Right Column: Persistent Booking Summary Panel (4 cols) */}
            <aside aria-label="Reservation Summary" className="lg:col-span-4 sticky top-22">
              <BookingSummaryPanel
                selectedDoctor={selectedDoctor}
                consultationType={consultationType}
                selectedDate={selectedDate}
                selectedSlot={selectedSlot}
              />
            </aside>
          </div>
        ) : (
          /* Final Confirmation & Arrival State: Replaces Wizard Forms Once Confirmed */
          <div className="wizard-confirm-enter mb-12">
            <ConfirmationArrivalSection
              selectedDoctor={selectedDoctor}
              patientData={patientData}
              selectedDate={selectedDate}
              selectedSlot={selectedSlot}
              bookingReference={bookingReference}
              onReset={handleResetBooking}
            />
          </div>
        )}
      </div>
    </div>
  );
}
