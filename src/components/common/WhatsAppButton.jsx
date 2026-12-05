"use client";

import React from "react";
import { useLanguage } from "@/context/AppContext";

const WHATSAPP_URL = "https://wa.me/201555989244";

export default function WhatsAppButton() {
  const { isAr } = useLanguage();

  const label = isAr ? "تواصل معنا عبر واتساب" : "Chat with us on WhatsApp";

  return (
    <div
      className={`fixed bottom-4 sm:bottom-6 z-40 group ${
        isAr ? "left-4 sm:left-6" : "right-4 sm:right-6"
      }`}
    >
      {/* Tooltip */}
      <span
        role="tooltip"
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-[#111e1a] dark:bg-[#eef7f3] px-3 py-1.5 text-xs font-medium text-white dark:text-[#111e1a] shadow-md opacity-0 scale-95 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:scale-100 hidden sm:block ${
          isAr ? "left-full ml-3" : "right-full mr-3"
        }`}
      >
        {label}
      </span>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        title={label}
        className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/25 transition-all duration-200 hover:bg-[#20bd5a] hover:scale-105 hover:shadow-xl hover:shadow-[#25D366]/35 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#091612]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-6 w-6 sm:h-7 sm:w-7"
        >
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.188.109-1.922-.125-.453-.141-1.031-.344-1.766-.656-3.094-1.328-5.109-4.453-5.266-4.656-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.375-.422.5-.141.141-.281.297-.125.563.156.266.703 1.156 1.516 1.875 1.047.922 1.922 1.219 2.188 1.344.266.125.422.109.578-.063.156-.172.672-.781.844-1.047.172-.266.359-.219.594-.141.234.078 1.5.703 1.766.844.266.141.438.203.5.313.063.109.063.641-.188 1.344z" />
        </svg>
      </a>
    </div>
  );
}
