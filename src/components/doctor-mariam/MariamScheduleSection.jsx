"use client";

import React, { useState } from "react";
import { Calendar, PhoneCall, ShieldAlert, Clock, Check } from "lucide-react";

export default function MariamScheduleSection({ schedule, onSelectSlot }) {
  const [selectedSlotKey, setSelectedSlotKey] = useState("MONDAY-11:30 AM");

  const handleSlotClick = (day, slot) => {
    if (slot.status === "booked") return;
    const key = `${day}-${slot.time}`;
    setSelectedSlotKey(key);
    onSelectSlot({ day, time: slot.time });
  };

  return (
    <section id="schedule" className="py-14 sm:py-16 bg-[#eefdf6] border-t border-[#d8ebe1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] border border-[#c4e3d3] text-xs font-semibold text-[#155d53] tracking-wider uppercase mb-3">
              <Calendar className="w-3.5 h-3.5 text-[#155d53]" />
              <span>LIVE APPOINTMENT BOOKING</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#111e1a] tracking-tight leading-snug">
              Weekly Clinical Schedule (Suite 405)
            </h2>

            <p className="text-sm text-[#3f4946] mt-2 max-w-2xl leading-relaxed">
              Select a convenient time slot below to secure your consultation with
              Dr. Mariam Adel.
            </p>
          </div>

          {/* Availability Legend */}
          <div className="flex items-center gap-4 text-xs font-medium text-[#496459] self-start md:self-end">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#155d53]" />
              <span>Available</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#cfddd7]" />
              <span>Booked</span>
            </div>
          </div>
        </div>

        {/* 6 Day Schedule Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-8">
          {schedule.map((col, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-3.5 sm:p-4 border border-[#e2ece6] shadow-2xs flex flex-col justify-between"
            >
              <div>
                {/* Day Header */}
                <div className="text-center pb-3 border-b border-[#edf3ef] mb-3">
                  <div className="text-xs font-bold text-[#111e1a] uppercase tracking-wider">
                    {col.day}
                  </div>
                  <div className="text-[10px] text-[#5b6864] font-medium mt-0.5">
                    {col.hours}
                  </div>
                </div>

                {/* Slots */}
                <div className="space-y-2">
                  {col.slots.map((slot, sIdx) => {
                    const isSelected = selectedSlotKey === `${col.day}-${slot.time}`;
                    const isBooked = slot.status === "booked";

                    return (
                      <button
                        key={sIdx}
                        disabled={isBooked}
                        onClick={() => handleSlotClick(col.day, slot)}
                        className={`w-full py-2 px-1 text-center rounded-lg text-xs font-semibold transition-all ${
                          isSelected
                            ? "bg-[#155d53] text-white shadow-2xs"
                            : isBooked
                            ? "bg-[#f2f6f4] text-[#8fa29a] cursor-not-allowed border border-transparent"
                            : "bg-white text-[#24312d] border border-[#e2ece6] hover:border-[#b8d5c8] hover:bg-[#f8fbf9]"
                        }`}
                      >
                        {slot.time}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Urgent Dental Pain Notice Banner */}
        <div className="bg-[#f0faf5] rounded-2xl p-4 sm:p-5 border border-[#cbe2d7] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white text-[#155d53] flex items-center justify-center shrink-0 border border-[#d6e7de]">
              <ShieldAlert className="w-4 h-4 text-[#155d53]" />
            </div>
            <div>
              <div className="text-xs font-bold text-[#111e1a]">
                Urgent Dental Pain or Trauma in Cairo?
              </div>
              <div className="text-[11px] text-[#4d5e57] mt-0.5">
                Emergency slots are reserved each morning throughout 24/7 hotline:{" "}
                <a href="tel:19820" className="font-bold text-[#155d53] underline">
                  19820
                </a>
                .
              </div>
            </div>
          </div>

          <a
            href="tel:19820"
            className="rounded-xl bg-[#fcdbc6] hover:bg-[#fad0b5] active:scale-[0.98] text-[#24312d] text-xs font-bold px-4 py-2.5 transition-all shrink-0 self-stretch sm:self-auto text-center shadow-2xs"
          >
            Call Urgent Dental Triage
          </a>
        </div>
      </div>
    </section>
  );
}
