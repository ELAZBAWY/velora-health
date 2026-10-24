"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import TopBar from "@/components/common/TopBar";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/footer/Footer";

import MariamBreadcrumb from "./MariamBreadcrumb";
import MariamOverviewHeader from "./MariamOverviewHeader";
import MariamNavTabs from "./MariamNavTabs";
import MariamBiographySection from "./MariamBiographySection";
import MariamTreatmentsSection from "./MariamTreatmentsSection";
import MariamScheduleSection from "./MariamScheduleSection";
import MariamFacilitySection from "./MariamFacilitySection";
import MariamPreparationSection from "./MariamPreparationSection";
import MariamTestimonialsSection from "./MariamTestimonialsSection";
import MariamCliniciansSection from "./MariamCliniciansSection";
import TreatmentDetailModal from "./TreatmentDetailModal";

import BookingModal from "@/components/modals/BookingModal";
import PatientPortalModal from "@/components/modals/PatientPortalModal";
import DoctorProfileModal from "@/components/modals/DoctorProfileModal";

import { DOCTORS } from "@/data/veloraData";

export default function DoctorMariamTemplate({ doctor }) {
  const router = useRouter();

  // Modals state
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [portalModalOpen, setPortalModalOpen] = useState(false);
  const [collaboratorModalOpen, setCollaboratorModalOpen] = useState(false);
  const [selectedCollaborator, setSelectedCollaborator] = useState(null);
  const [treatmentModalOpen, setTreatmentModalOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState(null);
  const [preselectedSlot, setPreselectedSlot] = useState(null);

  const handleOpenBooking = () => {
    setBookingModalOpen(true);
  };

  const handleOpenPortal = () => {
    setPortalModalOpen(true);
  };

  const handleSelectSlot = ({ day, time }) => {
    setPreselectedSlot(`${day} at ${time}`);
    setBookingModalOpen(true);
  };

  const handleSelectTreatment = (treatment) => {
    setSelectedTreatment(treatment);
    setTreatmentModalOpen(true);
  };

  const handleSelectClinician = (clinician) => {
    if (clinician.profileUrl) {
      router.push(clinician.profileUrl);
    } else {
      const fullDoc = DOCTORS.find((d) => d.id === clinician.id) || {
        ...clinician,
        rating: 4.98,
        reviewsCount: 350,
        location: "New Cairo Center",
        credentials: "MD, Senior Consultant",
        bio: `${clinician.name} is a senior consultant in ${clinician.department} at VELORA Health.`,
        consultationFee: "EGP 1,200",
        timeSlots: ["10:30 AM", "01:00 PM", "03:30 PM"],
      };
      setSelectedCollaborator(fullDoc);
      setCollaboratorModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#eefdf6] text-[#111e1a] antialiased">
      {/* 1. Top Utility Info Bar */}
      <TopBar onOpenPortal={handleOpenPortal} />

      {/* 2. Main Navigation Bar */}
      <Navbar
        onBookAppointment={handleOpenBooking}
        onFindDoctor={() => {
          router.push("/#doctors");
        }}
        onOpenPortal={handleOpenPortal}
      />

      {/* 3. Breadcrumb with Phone & Status */}
      <MariamBreadcrumb
        doctorName={doctor.name}
        department={doctor.department}
        phone={doctor.generalPhone}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* 4. Doctor Overview & Tariff Panel */}
        <MariamOverviewHeader
          doctor={doctor}
          onBookAppointment={handleOpenBooking}
        />

        {/* 5. Sticky Section Tabs */}
        <MariamNavTabs />

        {/* 6. Biography & Academic Credentials */}
        <MariamBiographySection doctor={doctor} />

        {/* 7. Specialized Dental Treatments */}
        <MariamTreatmentsSection
          treatments={doctor.specializedTreatments}
          onSelectTreatment={handleSelectTreatment}
        />

        {/* 8. Weekly Clinical Schedule (Suite 405) */}
        <MariamScheduleSection
          schedule={doctor.weeklySchedule}
          onSelectSlot={handleSelectSlot}
        />

        {/* 9. Suite 405 Facility & Hospitality */}
        <MariamFacilitySection
          features={doctor.facilityFeatures}
          images={doctor.facilityImages}
        />

        {/* 10. Consultation Preparation & Clinical Guidelines */}
        <MariamPreparationSection
          guidelines={doctor.preparationGuidelines}
        />

        {/* 11. Patient Testimonials */}
        <MariamTestimonialsSection
          testimonials={doctor.testimonials}
          rating={doctor.rating}
          reviewsCount={doctor.reviewsCount}
        />

        {/* 12. Associated Clinicians & Cross-Referrals */}
        <MariamCliniciansSection
          clinicians={doctor.associatedClinicians}
          onSelectClinician={handleSelectClinician}
        />
      </main>

      {/* 13. Shared Footer */}
      <Footer
        onSelectSpecialty={() => {
          router.push("/#specialties");
        }}
      />

      {/* Modals */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        preselectedDoctor={doctor}
      />

      <PatientPortalModal
        isOpen={portalModalOpen}
        onClose={() => setPortalModalOpen(false)}
      />

      <DoctorProfileModal
        isOpen={collaboratorModalOpen}
        onClose={() => setCollaboratorModalOpen(false)}
        doctor={selectedCollaborator}
        onBookConsult={() => {
          setCollaboratorModalOpen(false);
          setBookingModalOpen(true);
        }}
      />

      <TreatmentDetailModal
        isOpen={treatmentModalOpen}
        onClose={() => setTreatmentModalOpen(false)}
        treatment={selectedTreatment}
        onBookAppointment={handleOpenBooking}
      />
    </div>
  );
}
