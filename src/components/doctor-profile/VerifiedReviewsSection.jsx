"use client";

import React from "react";
import { Star, MessageSquare } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function VerifiedReviewsSection({ testimonials = [], rating, reviewsCount }) {
  const { isAr } = useApp();

  return (
    <section id="reviews" className="py-14 sm:py-16 bg-[#eefdf6] dark:bg-[#091612] border-t border-[#d8ebe1] dark:border-[#1e3c33] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dbeee4] dark:bg-[#15342a] border border-[#c4e3d3] dark:border-[#1e483a] text-xs font-semibold text-[#155d53] dark:text-[#52c2ae] tracking-wider uppercase mb-3">
              <MessageSquare className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae]" />
              <span>{isAr ? "شهادات المرضى وتجاربهم" : "PATIENT TESTIMONIALS"}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-[#111e1a] dark:text-white tracking-tight leading-snug">
              {isAr ? "تجارب سريرية موثقة" : "Verified Clinical Experiences"}
            </h2>
          </div>

          <div className="flex items-center gap-2 self-start md:self-end">
            <div className="flex text-[#d9a67b]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#d9a67b]" />
              ))}
            </div>
            <span className="text-xs sm:text-sm font-bold text-[#111e1a] dark:text-white">
              {isAr ? `${rating} من 5` : `${rating} out of 5`}
            </span>
            <span className="text-xs text-[#5b6864] dark:text-[#a3b8b0]">
              {isAr ? `(${reviewsCount}+ تقييم موثق)` : `(${reviewsCount}+ verified reviews)`}
            </span>
          </div>
        </div>

        {/* 3 Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test, idx) => (
            <div
              key={test.id || idx}
              className="bg-white dark:bg-[#0f221c] rounded-2xl p-6 border border-[#e2ece6] dark:border-[#1e3c33] hover:border-[#b8d5c8] dark:hover:border-[#52c2ae] hover:shadow-xs transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex text-[#d9a67b] gap-0.5 mb-3.5">
                  {[...Array(test.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#d9a67b]" />
                  ))}
                </div>

                {/* Quote Content */}
                <p className="text-xs sm:text-[13px] text-[#3f4946] dark:text-[#a3b8b0] italic leading-relaxed mb-6">
                  &ldquo;{test.content}&rdquo;
                </p>
              </div>

              {/* Author & Tag */}
              <div className="pt-3 border-t border-[#f0f5f2] dark:border-[#1e3c33] flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-[#111e1a] dark:text-white">{test.name}</div>
                  <div className="text-[11px] text-[#155d53] dark:text-[#52c2ae] font-medium">
                    {test.procedure}
                  </div>
                </div>

                <span className="text-[10px] text-[#6d7e77] dark:text-[#a3b8b0] bg-[#f8fbf9] dark:bg-[#132c24] border border-[#e6eae7] dark:border-[#1e3c33] px-2 py-0.5 rounded">
                  {isAr ? "زيارة موثقة" : "Verified Visit"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
