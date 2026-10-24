"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { getLocalizedDoctor } from "@/lib/localeHelpers";
import TopBar from "@/components/common/TopBar";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/footer/Footer";

import Breadcrumb from "./Breadcrumb";
import DoctorOverviewHeader from "./DoctorOverviewHeader";
import DoctorNavTabs from "./DoctorNavTabs";
import DoctorBiographySection from "./DoctorBiographySection";
import SurgicalProtocolsSection from "./SurgicalProtocolsSection";
import HospitalitySection from "./HospitalitySection";
import ConsultationPrepSection from "./ConsultationPrepSection";
import OperatingScheduleSection from "./OperatingScheduleSection";
import VerifiedReviewsSection from "./VerifiedReviewsSection";
import CollaboratingSpecialistsSection from "./CollaboratingSpecialistsSection";
import DoctorCTASection from "./DoctorCTASection";

import PatientPortalModal from "@/components/modals/PatientPortalModal";
import ProtocolDetailModal from "./ProtocolDetailModal";

import { DOCTORS, getDoctorById } from "@/data/veloraData";

export default function DoctorProfileTemplate({ doctor }) {
  const router = useRouter();
  const { isAr, tr } = useApp();
  const activeDoctor = getLocalizedDoctor(doctor, isAr);

  // Modal states
  const [portalModalOpen, setPortalModalOpen] = useState(false);
  const [protocolModalOpen, setProtocolModalOpen] = useState(false);
  const [selectedProtocol, setSelectedProtocol] = useState(null);

  const handleOpenBooking = () => {
    router.push(`/appointments/book?doctor=${activeDoctor.slug || activeDoctor.id}`);
  };

  const handleOpenPortal = () => {
    setPortalModalOpen(true);
  };

  const handleSelectProtocol = (protocol) => {
    setSelectedProtocol(protocol);
    setProtocolModalOpen(true);
  };

  // Resolve collaborating doctor objects with localization
  const resolvedCollaborators = (activeDoctor.collaboratingDoctors || []).map((item) => {
    if (typeof item === "string") {
      const found = getDoctorById(item);
      return getLocalizedDoctor(
        found || {
          id: item,
          slug: item,
          name: isAr ? "استشاري متخصص" : "Faculty Specialist",
          department: isAr ? "الفريق متعدد التخصصات" : "Multidisciplinary Faculty",
          title: isAr ? "استشاري أول" : "Senior Consultant",
          image: "/images/doctor-sarah.jpg",
        },
        isAr
      );
    }
    return getLocalizedDoctor(item, isAr);
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#eefdf6] dark:bg-[#091612] text-[#111e1a] dark:text-[#eef7f3] antialiased">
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

      {/* 3. Breadcrumb */}
      <Breadcrumb
        doctorName={activeDoctor.name}
        department={activeDoctor.department}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 4. Doctor Overview & Right Appointment Panel */}
        <DoctorOverviewHeader
          doctor={activeDoctor}
          onBookAppointment={handleOpenBooking}
        />

        {/* 5. Sticky Section Tabs */}
        <DoctorNavTabs protocolsLabel={activeDoctor.servicesNavLabel} />

        {/* 6. Professional Biography & Degrees */}
        <DoctorBiographySection doctor={activeDoctor} />

        {/* 7. Sub-Specialized Surgical / Clinical Protocols */}
        <SurgicalProtocolsSection
          protocols={
            activeDoctor.surgicalProtocols ||
            activeDoctor.specializedServices ||
            activeDoctor.specializedTreatments ||
            []
          }
          onSelectProtocol={handleSelectProtocol}
          sectionTitle={activeDoctor.servicesSectionTitle}
          sectionSubtitle={activeDoctor.servicesSectionSubtitle}
          badgeLabel={activeDoctor.servicesBadgeLabel}
        />

        {/* 8. Practice Environment & Hospitality Suite */}
        <HospitalitySection
          features={activeDoctor.hospitalityFeatures || activeDoctor.facilityFeatures || []}
          galleryImages={activeDoctor.galleryImages || activeDoctor.facilityImages || []}
          doctorName={activeDoctor.name}
        />

        {/* 9. Preparing for Your Consultation */}
        <ConsultationPrepSection
          guidelines={activeDoctor.preparationGuidelines || []}
        />

        {/* 10. Clinical Hours & Operating Blocks */}
        <OperatingScheduleSection
          schedule={activeDoctor.operatingSchedule || activeDoctor.weeklySchedule || []}
          onScheduleClick={handleOpenBooking}
          doctorName={activeDoctor.name}
        />

        {/* 11. Verified Clinical Experiences */}
        <VerifiedReviewsSection
          testimonials={activeDoctor.testimonials || []}
          rating={activeDoctor.rating || 4.98}
          reviewsCount={activeDoctor.reviewsCount || 400}
        />

        {/* 12. Collaborating Specialists */}
        <CollaboratingSpecialistsSection
          doctors={resolvedCollaborators}
          onSelectDoctor={(collab) => {
            router.push(`/doctors/${collab.slug || collab.id}`);
          }}
        />

        {/* 13. Final CTA Banner */}
        <DoctorCTASection
          doctor={activeDoctor}
          onBookAppointment={handleOpenBooking}
        />
      </main>

      {/* 14. Shared Global Footer */}
      <Footer />

      {/* Modal Overlays */}
      <PatientPortalModal
        isOpen={portalModalOpen}
        onClose={() => setPortalModalOpen(false)}
      />

      <ProtocolDetailModal
        protocol={selectedProtocol}
        doctorName={activeDoctor.name}
        isOpen={protocolModalOpen}
        onClose={() => setProtocolModalOpen(false)}
        onBookConsult={() => {
          setProtocolModalOpen(false);
          router.push(`/appointments/book?doctor=${activeDoctor.slug || activeDoctor.id}`);
        }}
      />
    </div>
  );
}
