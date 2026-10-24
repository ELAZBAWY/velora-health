"use client";

import React from "react";
import { Building2, Calendar, Clock, MapPin } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function OperatingScheduleSection({
  schedule = [],
  onScheduleClick,
  doctorName,
}) {
  const { isAr } = useApp();

  const getStatusBadge = (status, variant) => {
    let localizedStatus = status;
    if (isAr) {
      if (status === "Available for Booking") localizedStatus = "متاح للحجز";
      else if (status === "Priority Slot") localizedStatus = "موعد بأولوية";
      else if (status.includes("Restricted")) localizedStatus = "مكتمل الحجز";
    }

    switch (variant) {
      case "open":
        return (
          <span className="inline-flex items-center text-[11px] font-semibold text-[#155d53] dark:text-[#52c2ae] bg-[#d5eae0] dark:bg-[#15342a] border border-[#bdddc9] dark:border-[#1e483a] px-2.5 py-1 rounded-full whitespace-nowrap">
            ● {localizedStatus}
          </span>
        );
      case "priority":
        return (
          <span className="inline-flex items-center text-[11px] font-semibold text-[#155d53] dark:text-[#52c2ae] bg-[#eef7f3] dark:bg-[#15342a] border border-[#d6ebe0] dark:border-[#1e483a] px-2.5 py-1 rounded-full whitespace-nowrap">
            {localizedStatus}
          </span>
        );
      case "restricted":
      default:
        return (
          <span className="inline-flex items-center text-[11px] font-medium text-[#5b6864] dark:text-[#a3b8b0] bg-[#f0f3f1] dark:bg-[#132c24] border border-[#e2e7e4] dark:border-[#1e3c33] px-2.5 py-1 rounded-full whitespace-nowrap">
            {localizedStatus}
          </span>
        );
    }
  };

  const scheduleList = schedule || [];

  return (
    <section id="schedule" className="py-14 sm:py-16 bg-[#eefdf6] dark:bg-[#091612] border-t border-[#d8ebe1] dark:border-[#1e3c33] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] dark:bg-[#15342a] border border-[#c4e3d3] dark:border-[#1e483a] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] tracking-wider uppercase mb-3">
              <Building2 className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae]" />
              <span>{isAr ? "مرافق مجموعة فيلورا الطبية" : "VELORA CLINICAL GROUP FACILITY"}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#111e1a] dark:text-white tracking-tight leading-snug">
              {isAr ? "المواعيد السريرية وجدول العمليات" : "Clinical Hours & Operating Blocks"}
            </h2>

            <p className="text-sm text-[#3f4946] dark:text-[#a3b8b0] mt-2 max-w-2xl leading-relaxed">
              {isAr
                ? "يوزع الاستشاري جلسات الاستشارة السريرية والتدخلات التخصصية عبر فرعي فيلورا بالقاهرة الجديدة والشيخ زايد."
                : `${doctorName || "Senior consultants"} divides clinical consultation slots and specialized procedures across both VELORA campuses.`}
            </p>
          </div>

          <button
            type="button"
            onClick={onScheduleClick}
            className="inline-flex items-center gap-2 rounded-xl bg-[#155d53] hover:bg-[#104840] text-white text-xs sm:text-sm font-bold px-5 py-2.5 transition-all shadow-xs self-start md:self-end cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>{isAr ? "حجز موعد الزيارة الآن" : "SCHEDULE VISIT HERE"}</span>
          </button>
        </div>

        {/* 6 Schedule Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {scheduleList.map((item, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-[#0f221c] rounded-2xl p-5 border border-[#e2ece6] dark:border-[#1e3c33] hover:border-[#b8d5c8] dark:hover:border-[#52c2ae] hover:shadow-2xs transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-sm font-bold text-[#111e1a] dark:text-white">
                    {item.day}
                  </span>
                  {getStatusBadge(item.status, item.statusVariant)}
                </div>

                <div className="space-y-1.5 text-xs text-[#3f4946] dark:text-[#a3b8b0]">
                  <div className="flex items-center gap-1.5 font-semibold text-[#155d53] dark:text-[#52c2ae]">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.time}</span>
                  </div>

                  <div className="flex items-start gap-1.5 text-[#5b6864] dark:text-[#a3b8b0]">
                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#88a598] dark:text-[#52c2ae]" />
                    <span>{item.center}</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#f0f5f2] dark:border-[#1e3c33]">
                  <div className="text-[11px] font-semibold text-[#111e1a] dark:text-white">
                    {item.suite}
                  </div>
                  <div className="text-[11px] text-[#5b6864] dark:text-[#a3b8b0] mt-0.5">
                    {item.focus}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
