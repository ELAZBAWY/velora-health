"use client";

import React from "react";
import { Star, MessageSquare } from "lucide-react";

export default function MariamTestimonialsSection({ testimonials, rating, reviewsCount }) {
  return (
    <section id="testimonials" className="py-14 sm:py-16 bg-[#eefdf6] border-t border-[#d8ebe1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] border border-[#c4e3d3] text-xs font-semibold text-[#155d53] tracking-wider uppercase mb-3">
              <MessageSquare className="w-3.5 h-3.5 text-[#155d53]" />
              <span>PATIENT TESTIMONIALS</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#111e1a] tracking-tight leading-snug">
              Restorative Outcomes & Experiences
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start md:self-end">
            <div className="flex text-[#d9a67b]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#d9a67b]" />
              ))}
            </div>
            <span className="text-xs sm:text-sm font-bold text-[#111e1a]">
              {rating}
            </span>
            <span className="text-xs text-[#5b6864]">
              ({reviewsCount} Reviews)
            </span>
          </div>
        </div>

        {/* 3 Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="bg-white rounded-2xl p-6 border border-[#e2ece6] hover:border-[#b8d5c8] hover:shadow-xs transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex text-[#d9a67b] gap-0.5 mb-3.5">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#d9a67b]" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-xs sm:text-[13px] text-[#3f4946] italic leading-relaxed mb-6">
                  &ldquo;{test.content}&rdquo;
                </p>
              </div>

              {/* Author & Tag */}
              <div className="pt-3 border-t border-[#f0f5f2] flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-[#111e1a]">{test.name}</div>
                  <div className="text-[11px] text-[#155d53] font-medium">
                    {test.procedure}
                  </div>
                </div>

                <span className="text-[10px] text-[#6d7e77] bg-[#f8fbf9] border border-[#e6eae7] px-2 py-0.5 rounded">
                  {test.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
