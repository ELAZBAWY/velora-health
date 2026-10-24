"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import TopBar from "@/components/common/TopBar";
import Navbar from "@/components/common/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import AppointmentSearchPanel from "@/components/search/AppointmentSearchPanel";
import SpecialtiesSection from "@/components/specialties/SpecialtiesSection";
import DoctorsSection from "@/components/doctors/DoctorsSection";
import VeloraStandardSection from "@/components/standard/VeloraStandardSection";
import AppointmentCTASection from "@/components/cta/AppointmentCTASection";
import Footer from "@/components/footer/Footer";

import DoctorProfileModal from "@/components/modals/DoctorProfileModal";
import PatientPortalModal from "@/components/modals/PatientPortalModal";
import SpecialtyDetailModal from "@/components/modals/SpecialtyDetailModal";
import StandardDetailModal from "@/components/modals/StandardDetailModal";

import { DOCTORS, SPECIALTIES } from "@/data/veloraData";

export default function HomePage() {
  const router = useRouter();
  // Modal states
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [selectedDoctorForProfile, setSelectedDoctorForProfile] = useState(null);

  const [portalModalOpen, setPortalModalOpen] = useState(false);

  const [specialtyModalOpen, setSpecialtyModalOpen] = useState(false);
  const [selectedSpecialtyForModal, setSelectedSpecialtyForModal] = useState(null);

  const [standardModalOpen, setStandardModalOpen] = useState(false);
  const [selectedStandardFeature, setSelectedStandardFeature] = useState(null);

  // Doctors filtering state from search
  const [filteredDoctors, setFilteredDoctors] = useState(DOCTORS);
  const [activeFilterNotice, setActiveFilterNotice] = useState(null);

  // Handlers - Every booking action routes directly to /appointments/book
  const handleOpenBooking = (doctor = null) => {
    if (doctor?.slug || doctor?.id) {
      router.push(`/appointments/book?doctor=${doctor.slug || doctor.id}`);
    } else {
      router.push("/appointments/book");
    }
  };

  const handleOpenProfile = (doctor) => {
    if (doctor?.slug || doctor?.id) {
      router.push(`/doctors/${doctor.slug || doctor.id}`);
    } else {
      setSelectedDoctorForProfile(doctor);
      setProfileModalOpen(true);
    }
  };

  const handleOpenPortal = () => {
    setPortalModalOpen(true);
  };

  const handleOpenSpecialty = (specialty) => {
    setSelectedSpecialtyForModal(specialty);
    setSpecialtyModalOpen(true);
  };

  const handleExploreAllSpecialties = () => {
    setSelectedSpecialtyForModal(null);
    setSpecialtyModalOpen(true);
  };

  const handleStandardFeatureClick = (feature) => {
    setSelectedStandardFeature(feature);
    setStandardModalOpen(true);
  };

  // Search logic across doctor name, specialty/department, and available biography text
  const handleSearch = ({ specialty, location, date }) => {
    let results = [...DOCTORS];

    if (location && location !== "all") {
      results = results.filter((doc) => doc.locationId === location);
    }

    if (specialty && specialty.trim()) {
      const q = specialty.trim().toLowerCase();
      results = results.filter((doc) => {
        const inName = (doc.name || "").toLowerCase().includes(q);
        const inDept = (doc.department || "").toLowerCase().includes(q);
        const inTitle = (doc.title || "").toLowerCase().includes(q);
        const fullBioStr = Array.isArray(doc.fullBio)
          ? doc.fullBio.join(" ")
          : (doc.fullBio || "");
        const inBio =
          (doc.shortBio || "").toLowerCase().includes(q) ||
          fullBioStr.toLowerCase().includes(q);
        const inFocus =
          Array.isArray(doc.focusAreas) &&
          doc.focusAreas.some((f) => (f || "").toLowerCase().includes(q));
        return inName || inDept || inTitle || inBio || inFocus;
      });
    }

    // Scroll to doctors section
    const doctorsSectionEl = document.getElementById("doctors");
    if (doctorsSectionEl) {
      doctorsSectionEl.scrollIntoView({ behavior: "smooth" });
    }

    if (results.length > 0) {
      setFilteredDoctors(results);
      setActiveFilterNotice(
        `Showing ${results.length} consultant${
          results.length > 1 ? "s" : ""
        } matching "${specialty || "All Specialties"}" at ${
          location === "all" ? "All Centers" : location
        }`
      );
    } else {
      setFilteredDoctors([]);
      setActiveFilterNotice(
        `No medical consultants match "${specialty}". Try adjusting your keywords or browse all faculty consultants below:`
      );
    }
  };

  const handleResetFilter = () => {
    setFilteredDoctors(DOCTORS);
    setActiveFilterNotice(null);
  };

  const handleFilterBySpecialtyId = (specialtyId) => {
    const results = DOCTORS.filter((d) => d.departmentId === specialtyId);
    if (results.length > 0) {
      setFilteredDoctors(results);
      const specObj = SPECIALTIES.find((s) => s.id === specialtyId);
      setActiveFilterNotice(`Showing consultants in ${specObj?.name || specialtyId}`);
    } else {
      setFilteredDoctors(DOCTORS);
      setActiveFilterNotice(null);
    }

    const doctorsSectionEl = document.getElementById("doctors");
    if (doctorsSectionEl) {
      doctorsSectionEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToDoctors = () => {
    const doctorsSectionEl = document.getElementById("doctors");
    if (doctorsSectionEl) {
      doctorsSectionEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#eefdf6] dark:bg-[#091612] text-[#111e1a] dark:text-[#eef7f3] antialiased">
      {/* 1. Top Utility Info Bar */}
      <TopBar onOpenPortal={handleOpenPortal} />

      {/* 2. Main Navigation Bar */}
      <Navbar
        onBookAppointment={() => handleOpenBooking()}
        onFindDoctor={scrollToDoctors}
        onOpenPortal={handleOpenPortal}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 3. Hero Section */}
        <HeroSection
          onFindDoctor={scrollToDoctors}
          onBookAppointment={() => handleOpenBooking()}
        />

        {/* 4. Floating Appointment Search Bar */}
        <AppointmentSearchPanel onSearch={handleSearch} />

        {/* 5. Comprehensive Centers of Excellence */}
        <SpecialtiesSection
          onSelectSpecialty={handleOpenSpecialty}
          onExploreAll={handleExploreAllSpecialties}
        />

        {/* 6. Senior Medical Consultants */}
        <DoctorsSection
          filteredDoctors={filteredDoctors}
          activeFilterNotice={activeFilterNotice}
          onResetFilter={handleResetFilter}
          onViewProfile={handleOpenProfile}
          onBookConsult={(doc) => handleOpenBooking(doc)}
          onViewAllPhysicians={scrollToDoctors}
        />

        {/* 7. The VELORA Standard — Patient Sanctuary */}
        <VeloraStandardSection
          onFeatureClick={handleStandardFeatureClick}
        />

        {/* 8. Large Appointment CTA Panel */}
        <AppointmentCTASection
          onBookAppointment={() => handleOpenBooking()}
        />
      </main>

      {/* 9. Comprehensive Multi-column Footer */}
      <Footer
        onSelectSpecialty={handleOpenSpecialty}
      />

      {/* Interactive Modals */}
      <DoctorProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        doctor={selectedDoctorForProfile}
        onBookConsult={(doc) => handleOpenBooking(doc)}
      />

      <PatientPortalModal
        isOpen={portalModalOpen}
        onClose={() => setPortalModalOpen(false)}
      />

      <SpecialtyDetailModal
        isOpen={specialtyModalOpen}
        onClose={() => setSpecialtyModalOpen(false)}
        specialty={selectedSpecialtyForModal}
        onSelectSpecialtyDoctor={handleFilterBySpecialtyId}
      />

      <StandardDetailModal
        isOpen={standardModalOpen}
        onClose={() => setStandardModalOpen(false)}
        feature={selectedStandardFeature}
        onBookAppointment={() => handleOpenBooking()}
      />
    </div>
  );
}
