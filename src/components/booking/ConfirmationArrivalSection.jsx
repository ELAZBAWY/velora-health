"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  Calendar,
  Download,
  Home,
  MapPin,
  ExternalLink,
  Info,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  getLocalizedDoctor,
  formatLocalizedFee,
  formatLocalizedDate,
  formatLocalizedSlot,
} from "@/lib/localeHelpers";

export default function ConfirmationArrivalSection({
  selectedDoctor,
  patientData,
  selectedDate,
  selectedSlot,
  bookingReference = "#VLR-2024-8842",
  onReset,
}) {
  const { tr, isAr } = useApp();
  const doc = getLocalizedDoctor(selectedDoctor, isAr);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const doctorName = doc?.name || (isAr ? "طبيب استشاري" : "Consultant Physician");
  const doctorDept = doc?.department || (isAr ? "قسم طبي متخصص" : "Specialist Department");
  const patientFullName = `${patientData.firstName || (isAr ? "مريض" : "Patient")} ${patientData.lastName || ""}`.trim() || (isAr ? "مريض مسجل" : "Registered Patient");
  const maskedId = patientData.nationalId
    ? `**** **** ${patientData.nationalId.slice(-4)}`
    : "**** **** 2608";

  // Dynamic clinical preparation instructions derived from selected doctor
  const getClinicalNote = () => {
    if (doc?.preparationGuidelines?.[0]?.description) {
      return doc.preparationGuidelines[0].description;
    }
    const dept = selectedDoctor?.department || "";
    if (dept.includes("Pediatric")) {
      return isAr
        ? "يرجى إحضار كارت التطعيمات وجداول تتبع نمو الطفل وأي ملاحظات تتعلق بالتغذية أو الأعراض الحالية. يُفضل ارتداء ملابس مريحة للطفل لتسهيل الفحص الإكلينيكي."
        : "Please bring your child's previous vaccination record, growth tracking charts, and current feeding or symptom notes. Comfortable clothing is advised for pediatric check-ins.";
    }
    if (dept.includes("Dentist")) {
      return isAr
        ? "يرجى تجنب تناول المشروبات المنبهة قبل الزيارة بساعتين. إذا كانت لديك أي أشعة أسنان سينية أو بانورامية من الأشهر الـ 12 الماضية، يرجى إحضارها للاطلاع."
        : "Please avoid heavy caffeine 2 hours before your visit. If you have recent dental X-rays or panoramic scans from the last 12 months, please bring digital or physical copies.";
    }
    if (dept.includes("Cardio")) {
      return isAr
        ? "يرجى إحضار أحدث تقارير رسم القلب (ECG) أو الإيكو، بالإضافة إلى قائمة دقيقة بمواعيد وجرعات أدوية القلب وضغط الدم الحالية."
        : "Please bring your most recent electrocardiograms (ECGs), echocardiography reports, and an up-to-date schedule of your current cardiac or blood pressure medications.";
    }
    if (dept.includes("Plastic") || dept.includes("Surg")) {
      return isAr
        ? "يرجى إحضار أي ملخصات لعمليات جراحية سابقة أو فحوصات تصويرية، وقائمة دقيقة بالمكملات الغذائية أو مسيلات الدم التي تتناولها بانتظام."
        : "Please bring any previous surgical summaries, clinical imaging, and an accurate list of regular supplements or anticoagulant medications you are taking.";
    }
    if (dept.includes("Dermatol")) {
      return isAr
        ? "يرجى إحضار أي روشتات جلدية سابقة أو كريمات موضعية مستخدمة حالياً. يُفضل تجنب وضع مستحضرات تجميل على البشرة لضمان التقييم الإكلينيكي الأمثل."
        : "Please bring any previous dermatological prescriptions or topical creams you are currently using. Avoid heavy cosmetics on the skin for optimal clinical evaluation.";
    }
    return isAr
      ? "يرجى إحضار أي روشتات طبية أو تقارير تشخيصية سابقة لتسهيل تقييم تاريخك الإكلينيكي بدقة."
      : "Please bring any previous clinical prescriptions, diagnostic reports, and relevant medical history documents to facilitate your consultation.";
  };

  const clinicalNote = getClinicalNote();

  const handleDownloadSlip = () => {
    try {
      const formattedDateStr = formatLocalizedDate(selectedDate, isAr);
      const formattedSlotStr = formatLocalizedSlot(selectedSlot, isAr);
      const feeFormatted = formatLocalizedFee(selectedDoctor?.consultationFee, isAr);

      const slipContent = isAr
        ? `=================================================================
                    شبكة فيلورا للرعاية الصحية
                 تذكرة تأكيد حجز الموعد الرسمي
=================================================================

تفاصيل الحجز:
-----------------------------------------------------------------
رقم الحجز المرجعي:    ${bookingReference}
حالة الحجز:           مؤكد ومعتمد (نسخة تجريبية معتمدة)
تاريخ الزيارة:        ${formattedDateStr || "الموعد المحدد"}
وقت الحضور:           ${formattedSlotStr || "الموعد المحدد"} (يرجى الحضور قبل 15 دقيقة)

بيانات المريض:
-----------------------------------------------------------------
اسم المريض:           ${patientFullName}
رقم الهاتف:           ${patientData.countryCode || "+20"} ${patientData.phone || "غير محدد"}
البريد الإلكتروني:    ${patientData.email || "غير محدد"}
الرقم القومي:         ${maskedId}

الطبيب الاستشاري والقسم:
-----------------------------------------------------------------
الطبيب المعالج:       ${doctorName}
التخصص الإكلينيكي:     ${doctorDept}
جناح العيادة:         ${doc?.suite || "جناح الاستشارات التخصصية"}
موقع المركز:          مجمع فيلورا الطبي، قطعة 77، شارع التسعين الشمالي
                      التجمع الخامس، القاهرة الجديدة

الملخص المالي:
-----------------------------------------------------------------
رسوم الكشف:           ${feeFormatted}
طريقة السداد:         تسدد عند الحضور بمكتب استقبال العيادات

إرشادات التحضير الإكلينيكي:
-----------------------------------------------------------------
${clinicalNote}

خدمة الطوارئ والمساعدة:
-----------------------------------------------------------------
الخط الساخن المباشر 24/7: 19820 (فرعي 3)
استقبال العيادات: ${selectedDoctor?.phone || "+20 2 2480 1982"}
بوابة الدخول: خدمة صف السيارات (فاليه) مجانية عند بوابة 2

=================================================================
شكراً لاختياركم شبكة فيلورا للرعاية الصحية.
قطعة 77، شارع التسعين الشمالي، التجمع الخامس، القاهرة الجديدة.
=================================================================`
        : `=================================================================
                    VELORA HEALTH CARE NETWORK
               Official Appointment Confirmation Slip
=================================================================

BOOKING DETAILS:
-----------------------------------------------------------------
Booking Reference:    ${bookingReference}
Reservation Status:   Confirmed (Frontend Demonstration Record)
Date:                 ${selectedDate || "Scheduled Date"}
Arrival Window:       ${selectedSlot || "Scheduled Slot"} (Please arrive 15 mins prior)

PATIENT INFORMATION:
-----------------------------------------------------------------
Patient Name:         ${patientFullName}
Contact Telephone:    ${patientData.countryCode || "+20"} ${patientData.phone || "Not provided"}
Email Address:        ${patientData.email || "Not provided"}
National ID:          ${maskedId}

CONSULTANT & CLINICAL SPECIALTY:
-----------------------------------------------------------------
Doctor:               ${doctorName}
Department:           ${doctorDept}
Clinic Suite:         ${selectedDoctor?.suite || "Consultation Pavilion"}
Campus Location:      VELORA New Cairo Center, Plot 77, North 90th Street
                      5th Settlement, New Cairo, Cairo Governorate

FINANCIAL SUMMARY:
-----------------------------------------------------------------
Consultation Fee:     ${selectedDoctor?.consultationFee ? `${selectedDoctor.consultationFee}.00` : "EGP 850.00"}
Payment Status:       Payable on arrival at clinic reception desk

CLINICAL PREPARATION INSTRUCTIONS:
-----------------------------------------------------------------
${clinicalNote}

EMERGENCY & CLINIC ASSISTANCE:
-----------------------------------------------------------------
24/7 Telephone Triage Hotline: 19820 (Ext 3)
Clinic Reception: ${selectedDoctor?.phone || "+20 2 2480 1982"}
Gate Access: Complimentary Valet Parking at Gate 2

=================================================================
Thank you for choosing VELORA Health Care Network.
Plot 77, North 90th Street, Sector 1, 5th Settlement, New Cairo, Egypt.
=================================================================`;

      const blob = new Blob([slipContent], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `VELORA-Appointment-Slip-${bookingReference.replace(/[^a-zA-Z0-9-]/g, "")}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err) {
      console.error("Failed to generate appointment slip:", err);
    }
  };

  const handleAddToCalendar = () => {
    const title = encodeURIComponent(
      isAr
        ? `فيلورا هيلث: موعد استشارة مع ${doctorName}`
        : `VELORA Health: Consultation with ${doctorName}`
    );
    const details = encodeURIComponent(
      isAr
        ? `موعد كشف مع ${doctorName} (${doctorDept}) بمجمع فيلورا الطبي بالقاهرة الجديدة. رقم الحجز: ${bookingReference}. الإرشادات: ${clinicalNote}`
        : `Appointment with ${doctorName} (${doctorDept}) at VELORA Health New Cairo. Ref: ${bookingReference}. Instructions: ${clinicalNote}`
    );
    const location = encodeURIComponent("Plot 77, North 90th St, New Cairo");
    const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
    window.open(googleCalUrl, "_blank");
  };

  return (
    <section className="pt-8 pb-16">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] dark:bg-[#142e26] border border-[#c4e3d3] dark:border-[#224d40] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] tracking-wider uppercase mb-2">
            <span>{isAr ? "تأكيد الحجز النهائي المعتمد" : "STEP 4 · CONFIRMED RESERVATION"}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#111e1a] dark:text-white tracking-tight leading-snug">
            {isAr ? "بيانات الموعد وإرشادات الحضور" : "Confirmation & Arrival State"}
          </h2>
        </div>

        <p className="text-xs text-[#5b6864] dark:text-[#8ea99e] max-w-md self-start md:self-end text-left rtl:text-right md:text-right rtl:md:text-left">
          {isAr
            ? "ملخص الحجز الفوري وإرشادات الوصول المعتمدة لزيارتك الإكلينيكية بالعيادة."
            : "Immediate booking summary and verified clinic arrival itinerary for your consultation."}
        </p>
      </div>

      {/* Large Deep-Teal Confirmation Panel */}
      <div className="rounded-3xl bg-[#134e44] dark:bg-[#0c2f28] text-white p-6 sm:p-10 lg:p-12 shadow-xl border border-[#1b6357] dark:border-[#16433a] transition-colors">
        {/* Top Centered Status */}
        <div className="text-center max-w-xl mx-auto mb-8">
          {/* Circular check icon */}
          <div className="w-14 h-14 rounded-full bg-white text-[#155d53] flex items-center justify-center mx-auto mb-4 shadow-md">
            <Check className="w-8 h-8 stroke-[3]" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1e6659] border border-[#2b796b] text-[10px] font-bold text-[#acf0e0] uppercase tracking-wider mb-2.5">
            <span>{tr.booking.confirmedBadge}</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {tr.booking.confirmedTitle} {doctorName}!
          </h3>

          <div className="text-xs sm:text-sm font-semibold text-[#acf0e0] mt-1">
            {tr.booking.referenceCode} <span className="underline">{bookingReference}</span>
          </div>

          <p className="text-xs text-[#cce8dc] mt-2 leading-relaxed">
            {tr.booking.summaryDispatchedTo}{" "}
            <strong>{patientData.countryCode || "+20"} {patientData.phone || "your mobile number"}</strong>{" "}
            {tr.booking.and}{" "}
            <strong>{patientData.email || "your email address"}</strong>.
          </p>
        </div>

        {/* Interior White Card Container */}
        <div className="bg-white dark:bg-[#0f221c] rounded-2xl p-5 sm:p-7 text-[#111e1a] dark:text-[#eef7f3] shadow-lg transition-colors">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: 4 Summary Boxes + Clinical Note + Actions (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#111e1a] dark:text-white mb-3.5">
                  {tr.booking.verificationSummaryTitle}
                </h4>

                {/* 2x2 Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  {/* Box 1: Doctor & Specialty */}
                  <div className="bg-[#f0faf5] dark:bg-[#132822] rounded-xl p-3.5 border border-[#d6ebe0] dark:border-[#1e3c33]">
                    <div className="text-[10px] font-semibold text-[#5b6864] dark:text-[#8ea99e] uppercase tracking-wider mb-1">
                      {tr.booking.boxDoctor}
                    </div>
                    <div className="text-xs font-bold text-[#111e1a] dark:text-white">{doctorName}</div>
                    <div className="text-[11px] text-[#155d53] dark:text-[#52c2ae]">
                      {doctorDept} • {doc?.suite || "Consultation Suite"}
                    </div>
                  </div>

                  {/* Box 2: Date & Arrival Window */}
                  <div className="bg-[#f0faf5] dark:bg-[#132822] rounded-xl p-3.5 border border-[#d6ebe0] dark:border-[#1e3c33]">
                    <div className="text-[10px] font-semibold text-[#5b6864] dark:text-[#8ea99e] uppercase tracking-wider mb-1">
                      {tr.booking.boxDate}
                    </div>
                    <div className="text-xs font-bold text-[#111e1a] dark:text-white">
                      {formatLocalizedDate(selectedDate, isAr) || "Scheduled Date"}
                    </div>
                    <div className="text-[11px] text-[#155d53] dark:text-[#52c2ae]">
                      {formatLocalizedSlot(selectedSlot, isAr) || "11:30 AM"} ({tr.booking.checkInEarly})
                    </div>
                  </div>

                  {/* Box 3: Patient Name */}
                  <div className="bg-[#f0faf5] dark:bg-[#132822] rounded-xl p-3.5 border border-[#d6ebe0] dark:border-[#1e3c33]">
                    <div className="text-[10px] font-semibold text-[#5b6864] dark:text-[#8ea99e] uppercase tracking-wider mb-1">
                      {tr.booking.boxPatient}
                    </div>
                    <div className="text-xs font-bold text-[#111e1a] dark:text-white">{patientFullName}</div>
                    <div className="text-[11px] text-[#5b6864] dark:text-[#8ea99e]">
                      {isAr ? "الرقم القومي: " : "National ID: "}{maskedId}
                    </div>
                  </div>

                  {/* Box 4: Fee & Payment Status */}
                  <div className="bg-[#f0faf5] dark:bg-[#132822] rounded-xl p-3.5 border border-[#d6ebe0] dark:border-[#1e3c33]">
                    <div className="text-[10px] font-semibold text-[#5b6864] dark:text-[#8ea99e] uppercase tracking-wider mb-1">
                      {tr.booking.boxFee}
                    </div>
                    <div className="text-xs font-bold text-[#155d53] dark:text-[#52c2ae]">
                      {formatLocalizedFee(selectedDoctor?.consultationFee, isAr)}
                    </div>
                    <div className="text-[11px] text-[#5b6864] dark:text-[#8ea99e]">
                      {tr.booking.payableReception}
                    </div>
                  </div>
                </div>

                {/* Department Clinical Note Box */}
                <div className="bg-[#fbfdfc] dark:bg-[#132822] rounded-xl p-3.5 border border-[#e2ece6] dark:border-[#1e3c33] flex items-start gap-2.5 text-xs text-[#4d5e57] dark:text-[#a6c1b7] mb-6">
                  <Info className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#111e1a] dark:text-white block mb-0.5">
                      {tr.booking.clinicalNoteHeading}
                    </span>
                    <span className="leading-relaxed">
                      {clinicalNote}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#edf3ef] dark:border-[#1e3c33]">
                <button
                  type="button"
                  onClick={handleAddToCalendar}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#155d53] hover:bg-[#104840] dark:bg-[#1b6b5f] dark:hover:bg-[#14544a] text-white text-xs font-bold px-4 py-2.5 shadow-xs transition-all cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{tr.booking.addToCalendar}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadSlip}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#cbe2d7] dark:border-[#244b3e] hover:border-[#155d53] dark:hover:border-[#52c2ae] hover:bg-[#f0faf5] dark:hover:bg-[#142e26] text-[#155d53] dark:text-[#52c2ae] text-xs font-semibold px-4 py-2.5 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{downloadSuccess ? tr.booking.slipDownloaded : tr.booking.downloadSlip}</span>
                </button>

                {onReset && (
                  <button
                    type="button"
                    onClick={onReset}
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-[#cbe2d7] dark:border-[#244b3e] hover:border-[#155d53] dark:hover:border-[#52c2ae] hover:bg-[#f0faf5] dark:hover:bg-[#142e26] text-[#155d53] dark:text-[#52c2ae] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>{tr.booking.bookAnother}</span>
                  </button>
                )}

                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5b6864] dark:text-[#8ea99e] hover:text-[#111e1a] dark:hover:text-white ml-auto rtl:ml-0 rtl:mr-auto transition-colors"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>{tr.booking.returnHome}</span>
                </Link>
              </div>
            </div>

            {/* Right Column: How to Reach Us & Map Card (5 cols) */}
            <div className="lg:col-span-5 bg-[#f8fbf9] dark:bg-[#132822] rounded-xl p-4 sm:p-5 border border-[#e2ece6] dark:border-[#1e3c33]">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-bold text-[#111e1a] dark:text-white uppercase tracking-wider">
                  {tr.booking.reachUsTitle}
                </h4>
                <span className="text-[10px] font-semibold text-[#155d53] dark:text-[#52c2ae] bg-white dark:bg-[#0f221c] border border-[#cbe2d7] dark:border-[#224d40] px-2 py-0.5 rounded">
                  {tr.booking.gateBadge}
                </span>
              </div>

              {/* Architectural Map Preview */}
              <div className="relative w-full h-36 rounded-xl overflow-hidden border border-[#d8ebe1] dark:border-[#1e3c33] bg-[#eaf4ef] dark:bg-[#0d261e] flex items-center justify-center p-3 mb-3.5">
                <svg
                  viewBox="0 0 320 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute inset-0 w-full h-full opacity-45"
                  aria-hidden="true"
                >
                  <rect width="320" height="120" fill="#eaf4ef" className="dark:fill-[#0d261e]" />
                  <path d="M0 60 H320" stroke="#b0d6c4" strokeWidth="12" />
                  <path d="M120 0 V120" stroke="#b0d6c4" strokeWidth="8" />
                  <rect x="140" y="25" width="120" height="70" rx="8" fill="#155d53" opacity="0.15" />
                  <circle cx="180" cy="55" r="8" fill="#155d53" />
                  <circle cx="180" cy="55" r="16" fill="#155d53" opacity="0.25" />
                </svg>

                <div className="relative z-10 text-center bg-white/90 dark:bg-[#0f221c]/90 backdrop-blur-xs p-2 rounded-lg border border-[#c8e2d4] dark:border-[#1e3c33] shadow-xs">
                  <div className="text-[11px] font-bold text-[#155d53] dark:text-[#52c2ae] flex items-center justify-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>VELORA New Cairo Campus</span>
                  </div>
                  <div className="text-[10px] text-[#5b6864] dark:text-[#8ea99e]">
                    Plot 77, Sector 1, North 90th Street
                  </div>
                </div>
              </div>

              {/* Arrival Directions */}
              <div className="space-y-2 text-xs text-[#4d5e57] dark:text-[#a6c1b7] mb-4">
                <div className="flex items-start gap-2">
                  <span className="font-bold text-[#155d53] dark:text-[#52c2ae] shrink-0">1.</span>
                  <span>{isAr ? "الدخول من بوابة 2 بشارع التسعين الشمالي. تتوفر خدمة صف سيارات مجانية للمرضى." : "Enter via Gate 2 on North 90th St. Complimentary valet is available on arrival."}</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-[#155d53] dark:text-[#52c2ae] shrink-0">2.</span>
                  <span>{isAr ? `اصعد إلى ${doc?.suite || "جناح العيادات"} وسجل حضورك بمكتب الاستقبال.` : `Take elevator to ${doc?.suite || "Clinical Suite"} and check-in at reception.`}</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="font-bold text-[#155d53] dark:text-[#52c2ae] shrink-0">3.</span>
                  <span>{isAr ? "خدمة استراحة كبار الزوار والضيافة ومشروبات الترحيب متوفرة في صالة الانتظار." : "Complimentary wellness lounge and beverage bar available during check-in."}</span>
                </div>
              </div>

              {/* Map CTA */}
              <a
                href="https://maps.google.com/?q=North+90th+Street+New+Cairo+Egypt"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-white dark:bg-[#0f221c] border border-[#cbe2d7] dark:border-[#244b3e] hover:border-[#155d53] dark:hover:border-[#52c2ae] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] transition-colors shadow-2xs cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{tr.booking.openGoogleMaps}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
