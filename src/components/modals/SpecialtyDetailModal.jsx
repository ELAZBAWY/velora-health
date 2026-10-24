"use client";

import React from "react";
import { X, ArrowRight, Heart, Sparkles, Baby, Smile, Activity, ShieldCheck } from "lucide-react";
import { SPECIALTIES } from "@/data/veloraData";
import { useApp } from "@/context/AppContext";
import { AR_SPECIALTIES } from "@/lib/localeHelpers";

export default function SpecialtyDetailModal({ specialty, isOpen, onClose, onSelectSpecialtyDoctor }) {
  const { isAr } = useApp();

  if (!isOpen) return null;

  const extraDepartments = [
    { name: isAr ? "جراحة المخ والأعصاب" : "Neurology & Neurosurgery", specialists: isAr ? "5 استشاريين" : "5 Specialists" },
    { name: isAr ? "جراحة العظام والمفاصل والعمود الفقري" : "Orthopedics & Joint Reconstruction", specialists: isAr ? "8 استشاريين" : "8 Specialists" },
    { name: isAr ? "طب وجراحة العيون والليزك" : "Ophthalmology & Cornea Clinic", specialists: isAr ? "6 استشاريين" : "6 Specialists" },
    { name: isAr ? "النساء والتوليد والحمل الحرج" : "Obstetrics & High-Risk Gynecology", specialists: isAr ? "7 استشاريين" : "7 Specialists" },
    { name: isAr ? "أمراض الصدر والجهاز التنفسي وطب النوم" : "Pulmonology & Sleep Medicine", specialists: isAr ? "4 استشاريين" : "4 Specialists" },
    { name: isAr ? "مجلس الأورام والعلاج المناعي" : "Medical Oncology Board", specialists: isAr ? "6 استشاريين" : "6 Specialists" },
    { name: isAr ? "الجراحة العامة وجراحات السمنة المتقدمة" : "General & Bariatric Surgery", specialists: isAr ? "7 استشاريين" : "7 Specialists" },
    { name: isAr ? "أمراض الجهاز الهضمي والكبد والمناظير" : "Gastroenterology & Endoscopy", specialists: isAr ? "5 استشاريين" : "5 Specialists" },
    { name: isAr ? "الأنف والأذن والحنجرة وجراحة السمعيات" : "ENT & Audiology Center", specialists: isAr ? "4 استشاريين" : "4 Specialists" },
    { name: isAr ? "علم الوراثة السريرية والمسح الجيني" : "Clinical Genetics & Screening", specialists: isAr ? "3 استشاريين" : "3 Specialists" },
    { name: isAr ? "المناعة السريرية والحساسية المفرطة" : "Allergy & Clinical Immunology", specialists: isAr ? "4 استشاريين" : "4 Specialists" },
    { name: isAr ? "الطب الطبيعي وإعادة التأهيل والروماتيزم" : "Physical Medicine & Rehabilitation", specialists: isAr ? "6 استشاريين" : "6 Specialists" },
    { name: isAr ? "الصحة التكاملية والفحص التنفيذي الشامل" : "Integrative Executive Health", specialists: isAr ? "5 استشاريين" : "5 Specialists" },
  ];

  const specialtyName = specialty
    ? (isAr && AR_SPECIALTIES[specialty.id]?.name) || specialty.name
    : (isAr ? "جميع الأقسام الطبية الـ 18" : "All 18 Medical Departments");

  const specialtyDesc = specialty
    ? (isAr && AR_SPECIALTIES[specialty.id]?.description) || specialty.description
    : "";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs velora-animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-2xl bg-white dark:bg-[#0f221c] rounded-2xl shadow-2xl border border-[#d6e7de] dark:border-[#1e3c33] overflow-hidden flex flex-col max-h-[90vh] velora-animate-scale-in">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#e6eae7] dark:border-[#1e3c33] bg-[#f8fbf9] dark:bg-[#152e26] flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-[#111e1a] dark:text-white">
              {specialtyName}
            </h3>
            <p className="text-xs text-[#5b6864] dark:text-[#a3b8b0] mt-0.5">
              {isAr ? "مراكز التميز الطبي المعتمدة في فيلورا" : "VELORA Health Centers of Clinical Excellence"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#5b6864] dark:text-[#a3b8b0] hover:text-[#111e1a] dark:hover:text-white hover:bg-[#eef5f1] dark:hover:bg-[#19382f] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {specialty ? (
            <div className="space-y-4">
              <div className="p-4 bg-[#f0faf5] dark:bg-[#15342a] rounded-xl border border-[#cbe2d7] dark:border-[#1e483a]">
                <div className="text-xs font-bold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wider mb-1">
                  {isAr ? `نظرة عامة على القسم · ${specialty.specialistsCount} استشاريين` : `Department Overview · ${specialty.specialistsCount} Faculty Consultants`}
                </div>
                <p className="text-sm text-[#24312d] dark:text-[#c5ded4] leading-relaxed">
                  {specialtyDesc}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#111e1a] dark:text-white uppercase tracking-wider mb-2">
                  {isAr ? "القدرات السريرية والتجهيزات التخصصية" : "Clinical Capabilities & Equipment"}
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#496459] dark:text-[#a3b8b0]">
                  <li className="flex items-center gap-2 p-2 bg-[#f8fbf9] dark:bg-[#132c24] rounded-lg border border-[#e6eae7] dark:border-[#1e3c33]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
                    <span>{isAr ? "أجهزة الموجات فوق الصوتية عالية الدقة الفورية" : "Real-time High Resolution Ultrasonography"}</span>
                  </li>
                  <li className="flex items-center gap-2 p-2 bg-[#f8fbf9] dark:bg-[#132c24] rounded-lg border border-[#e6eae7] dark:border-[#1e3c33]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
                    <span>{isAr ? "إصدار تقارير الفحوصات المخبرية في نفس اليوم" : "Same-day Diagnostic Laboratory Reporting"}</span>
                  </li>
                  <li className="flex items-center gap-2 p-2 bg-[#f8fbf9] dark:bg-[#132c24] rounded-lg border border-[#e6eae7] dark:border-[#1e3c33]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
                    <span>{isAr ? "مراجعة سريرية ثلاثية من الفريق متعدد التخصصات" : "Multidisciplinary Clinical Triage Review"}</span>
                  </li>
                  <li className="flex items-center gap-2 p-2 bg-[#f8fbf9] dark:bg-[#132c24] rounded-lg border border-[#e6eae7] dark:border-[#1e3c33]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae] shrink-0" />
                    <span>{isAr ? "تنسيق رعاية ومتابعة مباشرة عبر الواتساب للمريض" : "Direct WhatsApp Patient Care Coordination"}</span>
                  </li>
                </ul>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onSelectSpecialtyDoctor(specialty.id);
                  }}
                  className="w-full py-2.5 rounded-lg bg-[#155d53] hover:bg-[#104840] text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{isAr ? "عرض الاستشاريين في هذا التخصص" : "Filter Senior Doctors in this Department"}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-xs text-[#5b6864] dark:text-[#a3b8b0]">
                {isAr
                  ? "تضم فيلورا هيلث 18 قسماً طبياً وجراحياً معتمداً ومجهزاً بأحدث التقنيات عبر فرعي القاهرة الجديدة والشيخ زايد."
                  : "VELORA Health integrates 18 accredited medical and surgical departments across New Cairo and Sheikh Zayed."}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {/* Core Featured */}
                {SPECIALTIES.map((spec) => {
                  const sName = (isAr && AR_SPECIALTIES[spec.id]?.name) || spec.name;
                  return (
                    <button
                      key={spec.id}
                      onClick={() => {
                        onClose();
                        onSelectSpecialtyDoctor(spec.id);
                      }}
                      className="p-3 text-left rtl:text-right rounded-xl border border-[#cbe2d7] dark:border-[#1e483a] bg-[#f0faf5] dark:bg-[#15342a] hover:border-[#155d53] dark:hover:border-[#52c2ae] transition-all cursor-pointer"
                    >
                      <div className="text-xs font-bold text-[#111e1a] dark:text-white">{sName}</div>
                      <div className="text-[10px] text-[#155d53] dark:text-[#52c2ae] mt-0.5">
                        {isAr ? `${spec.specialistsCount} استشاريين` : `${spec.specialistsCount} Senior Consultants`}
                      </div>
                    </button>
                  );
                })}

                {/* Additional 13 Departments */}
                {extraDepartments.map((dept, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-[#e6eae7] dark:border-[#1e3c33] bg-[#f8fbf9] dark:bg-[#132c24]"
                  >
                    <div className="text-xs font-semibold text-[#2d3a36] dark:text-white">{dept.name}</div>
                    <div className="text-[10px] text-[#6d7e77] dark:text-[#8ba298] mt-0.5">{dept.specialists}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
