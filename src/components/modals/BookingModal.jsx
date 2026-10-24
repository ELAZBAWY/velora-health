"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  X,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  AlertCircle,
  User,
  Phone,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { DOCTORS, CLINIC_LOCATIONS } from "@/data/veloraData";

export default function BookingModal({ isOpen, onClose, preselectedDoctor = null }) {
  const [selectedDoctorId, setSelectedDoctorId] = useState(
    preselectedDoctor ? preselectedDoctor.id : DOCTORS[0].id
  );
  const [selectedDate, setSelectedDate] = useState("Tomorrow");
  const [selectedSlot, setSelectedSlot] = useState("10:30 AM");
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  if (!isOpen) return null;

  const currentDoctor =
    DOCTORS.find((d) => d.id === selectedDoctorId) || DOCTORS[0];

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!patientName.trim() || !patientPhone.trim()) {
      alert("Please provide patient name and contact telephone.");
      return;
    }
    setBookingConfirmed(true);
  };

  const handleReset = () => {
    setBookingConfirmed(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-[#d6e7de] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-[#e6eae7] bg-[#f8fbf9] flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-[#111e1a]">
              {bookingConfirmed
                ? "Appointment Confirmed"
                : "Reserve a Clinical Consultation"}
            </h3>
            <p className="text-xs text-[#5b6864] mt-0.5">
              VELORA Health Network · High-precision medical scheduling
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#5b6864] hover:text-[#111e1a] hover:bg-[#eef5f1] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto">
          {bookingConfirmed ? (
            <div className="text-center py-6">
              <div className="w-14 h-14 rounded-full bg-[#d5eae0] text-[#155d53] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <h4 className="text-xl font-bold text-[#111e1a]">
                Appointment Successfully Requested!
              </h4>

              <p className="text-sm text-[#496459] mt-2 max-w-md mx-auto">
                Thank you, <span className="font-semibold text-[#111e1a]">{patientName}</span>.
                Your consultation request with{" "}
                <span className="font-semibold text-[#111e1a]">{currentDoctor.name}</span>{" "}
                has been placed. Instant WhatsApp and SMS confirmation will be sent to{" "}
                <span className="font-semibold text-[#111e1a]">{patientPhone}</span>.
              </p>

              {/* Booking Summary Box */}
              <div className="mt-6 bg-[#f0faf5] rounded-xl p-4 border border-[#cbe2d7] text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#5b6864]">Consultant:</span>
                  <span className="font-bold text-[#111e1a]">{currentDoctor.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5b6864]">Department:</span>
                  <span className="font-semibold text-[#155d53]">{currentDoctor.department}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5b6864]">Date & Slot:</span>
                  <span className="font-semibold text-[#111e1a]">{selectedDate} at {selectedSlot}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5b6864]">Location:</span>
                  <span className="font-medium text-[#111e1a]">{currentDoctor.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5b6864]">Standard Consultation Fee:</span>
                  <span className="font-bold text-[#155d53]">{currentDoctor.consultationFee}</span>
                </div>
              </div>

              <div className="mt-6">
                <button
                  onClick={handleReset}
                  className="rounded-lg bg-[#155d53] text-white font-semibold text-sm px-6 py-2.5 hover:bg-[#104840] transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleConfirm} className="space-y-5">
              {/* Doctor Selector */}
              <div>
                <label className="text-xs font-bold text-[#111e1a] uppercase tracking-wider block mb-2">
                  Select Consultant
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {DOCTORS.map((doc) => (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => {
                        setSelectedDoctorId(doc.id);
                        if (doc.timeSlots && doc.timeSlots.length > 0) {
                          setSelectedSlot(doc.timeSlots[0]);
                        }
                      }}
                      className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                        selectedDoctorId === doc.id
                          ? "border-[#155d53] bg-[#f0faf5] ring-1 ring-[#155d53]"
                          : "border-[#e2ece6] hover:bg-[#f7fbf9]"
                      }`}
                    >
                      <div className="relative w-9 h-9 rounded-full overflow-hidden shrink-0 border border-[#cbe2d7]">
                        <Image
                          src={doc.image}
                          alt={doc.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#111e1a] truncate">
                          {doc.name}
                        </div>
                        <div className="text-[10px] text-[#5b6864] truncate">
                          {doc.department}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Doctor Brief Info Banner */}
              <div className="bg-[#f0faf5] rounded-xl p-3 border border-[#d6ebe0] flex items-start gap-3">
                <div className="text-xs text-[#2d3a36] space-y-1">
                  <div className="flex items-center gap-1.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#155d53]" />
                    <span>{currentDoctor.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#5b6864]">
                    <Clock className="w-3.5 h-3.5 text-[#155d53]" />
                    <span>Consultation duration: 30 minutes (Unhurried triage)</span>
                  </div>
                </div>
              </div>

              {/* Slot Picker */}
              <div>
                <label className="text-xs font-bold text-[#111e1a] uppercase tracking-wider block mb-2">
                  Available Consultation Slots
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {currentDoctor.timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                        selectedSlot === slot
                          ? "bg-[#155d53] text-white border-[#155d53] shadow-xs"
                          : "bg-white text-[#2d3a36] border-[#e2ece6] hover:border-[#b8d5c8] hover:bg-[#f8fbf9]"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Patient Contact Info */}
              <div className="space-y-3 pt-2 border-t border-[#edf3ef]">
                <h4 className="text-xs font-bold text-[#111e1a] uppercase tracking-wider">
                  Patient Contact Details
                </h4>

                <div>
                  <label className="text-[11px] font-semibold text-[#5b6864] block mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="e.g. Mahmoud Mostafa"
                    className="w-full text-xs font-medium px-3 py-2 rounded-lg border border-[#e2ece6] focus:border-[#155d53] focus:ring-1 focus:ring-[#155d53] outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-[#5b6864] block mb-1">
                      Mobile Number (WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      placeholder="+20 100 000 0000"
                      className="w-full text-xs font-medium px-3 py-2 rounded-lg border border-[#e2ece6] focus:border-[#155d53] focus:ring-1 focus:ring-[#155d53] outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-[#5b6864] block mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      value={patientEmail}
                      onChange={(e) => setPatientEmail(e.target.value)}
                      placeholder="patient@example.com"
                      className="w-full text-xs font-medium px-3 py-2 rounded-lg border border-[#e2ece6] focus:border-[#155d53] focus:ring-1 focus:ring-[#155d53] outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="flex items-start gap-2 text-[11px] text-[#6d7e77]">
                <ShieldCheck className="w-4 h-4 text-[#155d53] shrink-0 mt-0.5" />
                <span>
                  All patient medical data and appointments are encrypted and handled in
                  accordance with Egyptian Medical Syndicate and JCI patient confidentiality standards.
                </span>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-[#edf3ef] flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/appointments/book?doctor=${currentDoctor.id}`}
                  onClick={onClose}
                  className="text-xs font-semibold text-[#155d53] hover:underline flex items-center gap-1"
                >
                  <span>Open Full 4-Step Booking Page →</span>
                </Link>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-lg border border-[#d6e7de] text-xs font-semibold text-[#5b6864] hover:bg-[#f7fbf9]"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-lg bg-[#155d53] hover:bg-[#104840] active:scale-[0.98] text-white text-xs font-bold transition-all shadow-sm"
                  >
                    Confirm Reservation
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
