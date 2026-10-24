"use client";

import React, { useState } from "react";
import { Lock, ShieldCheck, FileText, CheckCircle2, X, User } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function PatientPortalModal({ isOpen, onClose }) {
  const { isAr } = useApp();
  const [nationalId, setNationalId] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isOpen) return null;

  const handleRequestOtp = (e) => {
    e.preventDefault();
    if (!nationalId.trim()) return;
    setOtpSent(true);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const handleReset = () => {
    setOtpSent(false);
    setIsLoggedIn(false);
    setNationalId("");
    setOtp("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs velora-animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-md bg-white dark:bg-[#0f221c] rounded-2xl shadow-2xl border border-[#d6e7de] dark:border-[#1e3c33] overflow-hidden velora-animate-scale-in">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#e6eae7] dark:border-[#1e3c33] bg-[#f8fbf9] dark:bg-[#152e26] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae]" />
            <span className="text-xs font-bold text-[#155d53] dark:text-[#52c2ae] uppercase tracking-wider">
              {isAr ? "بوابة المرضى الإلكترونية" : "VELORA Patient Portal"}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#5b6864] dark:text-[#a3b8b0] hover:text-[#111e1a] dark:hover:text-white hover:bg-[#eef5f1] dark:hover:bg-[#19382f] transition-colors"
            aria-label="Close portal modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {isLoggedIn ? (
            <div className="space-y-4">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-[#d5eae0] dark:bg-[#15342a] text-[#155d53] dark:text-[#52c2ae] flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-[#111e1a] dark:text-white">
                  {isAr ? "مرحباً بك في بوابتك الصحية الآمنة" : "Welcome to Your Patient Sanctuary"}
                </h4>
                <p className="text-xs text-[#496459] dark:text-[#a3b8b0] mt-1">
                  {isAr ? "متصل بالنظام الموحد للسجلات الصحية الإلكترونية EHR" : "Connected to VELORA EHR Central Repository"}
                </p>
              </div>

              {/* Sample Patient Records */}
              <div className="bg-[#f0faf5] dark:bg-[#15342a] rounded-xl p-3.5 border border-[#cbe2d7] dark:border-[#1e483a] space-y-2.5 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-[#d8ebe1] dark:border-[#1e483a]">
                  <span className="font-semibold text-[#111e1a] dark:text-white">
                    {isAr ? "الاستشارات الأخيرة" : "Recent Consultations"}
                  </span>
                  <span className="text-[10px] text-[#155d53] dark:text-[#52c2ae] font-bold">
                    {isAr ? "1 نشط" : "1 Active"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-[#111e1a] dark:text-white">
                      {isAr ? "د. سارة أحمد" : "Dr. Sarah Ahmed"}
                    </div>
                    <div className="text-[10px] text-[#5b6864] dark:text-[#a3b8b0]">
                      {isAr ? "الجلدية والليزر · متابعة دورية" : "Dermatology & Laser · Routine Follow-up"}
                    </div>
                  </div>
                  <span className="text-[10px] bg-white dark:bg-[#0f221c] px-2 py-0.5 rounded border border-[#cce4d8] dark:border-[#1e483a] text-[#155d53] dark:text-[#52c2ae] font-semibold">
                    {isAr ? "مجدول" : "Scheduled"}
                  </span>
                </div>
              </div>

              <div className="bg-white dark:bg-[#132c24] rounded-xl p-3 border border-[#e2ece6] dark:border-[#1e3c33] space-y-2 text-xs">
                <div className="font-semibold text-[#111e1a] dark:text-white flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#155d53] dark:text-[#52c2ae]" />
                  <span>{isAr ? "التقارير المخبرية والأشعة التشخيصية" : "Lab Reports & Diagnostic Imaging"}</span>
                </div>
                <p className="text-[11px] text-[#5b6864] dark:text-[#a3b8b0]">
                  {isAr
                    ? "جميع ملفات الأشعة ونتائج الفحوصات مشفرة ومتاحة على مدار الساعة."
                    : "All diagnostic imaging files and clinical lab panels are encrypted and available 24/7."}
                </p>
              </div>

              <button
                onClick={handleReset}
                className="w-full py-2.5 rounded-lg bg-[#155d53] text-white text-xs font-semibold hover:bg-[#104840] transition-colors"
              >
                {isAr ? "تسجيل الخروج" : "Sign Out"}
              </button>
            </div>
          ) : !otpSent ? (
            <form onSubmit={handleRequestOtp} className="space-y-4">
              <div>
                <h4 className="text-base font-bold text-[#111e1a] dark:text-white">
                  {isAr ? "تسجيل الدخول الآمن للمريض" : "Secure Patient Authentication"}
                </h4>
                <p className="text-xs text-[#5b6864] dark:text-[#a3b8b0] mt-1">
                  {isAr
                    ? "الوصول لسجلاتك الصحية الإلكترونية المشفرة والروشتات النشطة والتقارير الطبية."
                    : "Access your encrypted electronic health records, active prescriptions, and diagnostic reports."}
                </p>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-[#5b6864] dark:text-[#a3b8b0] block mb-1">
                  {isAr ? "الرقم القومي المصري أو رقم جواز السفر *" : "Egyptian National ID or Passport Number *"}
                </label>
                <input
                  type="text"
                  required
                  value={nationalId}
                  onChange={(e) => setNationalId(e.target.value)}
                  placeholder="29010150100000"
                  className="w-full text-xs font-medium px-3 py-2 rounded-lg bg-white dark:bg-[#132c24] text-[#111e1a] dark:text-white border border-[#e2ece6] dark:border-[#1e3c33] focus:border-[#155d53] dark:focus:border-[#52c2ae] focus:ring-1 focus:ring-[#155d53] outline-none"
                />
              </div>

              <div className="flex items-start gap-2 text-[10px] text-[#5b6864] dark:text-[#a3b8b0] bg-[#f8fbf9] dark:bg-[#132c24] p-2.5 rounded-lg border border-[#e6eae7] dark:border-[#1e3c33]">
                <ShieldCheck className="w-4 h-4 text-[#155d53] dark:text-[#52c2ae] shrink-0 mt-0.5" />
                <span>
                  {isAr
                    ? "سيتم إرسال رمز تحقق مؤقت (OTP) إلى رقم هاتفك المحمول المسجل لدينا."
                    : "A one-time passcode (OTP) will be dispatched to your registered Egyptian mobile number."}
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#155d53] hover:bg-[#104840] active:scale-[0.98] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                {isAr ? "طلب رمز الدخول (OTP)" : "Request Access Code (OTP)"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <h4 className="text-base font-bold text-[#111e1a] dark:text-white">
                  {isAr ? "أدخل رمز التحقق" : "Enter Verification Code"}
                </h4>
                <p className="text-xs text-[#5b6864] dark:text-[#a3b8b0] mt-1">
                  {isAr
                    ? `أرسلنا رمز تحقق مكون من 4 أرقام للرقم المرتبط بالهوية ${nationalId}. (رمز تجريبي: أي 4 أرقام)`
                    : `We sent a 4-digit verification code to the number associated with ID ${nationalId}. (Demo code: any 4 digits)`}
                </p>
              </div>

              <div>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="• • • •"
                  className="w-full text-center text-lg font-bold tracking-widest px-3 py-2 rounded-lg bg-white dark:bg-[#132c24] text-[#111e1a] dark:text-white border border-[#e2ece6] dark:border-[#1e3c33] focus:border-[#155d53] dark:focus:border-[#52c2ae] focus:ring-1 focus:ring-[#155d53] outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#155d53] hover:bg-[#104840] text-white text-xs font-bold transition-all cursor-pointer"
              >
                {isAr ? "تأكيد وفتح السجلات" : "Verify & Open Records"}
              </button>

              <button
                type="button"
                onClick={() => setOtpSent(false)}
                className="w-full text-center text-xs text-[#5b6864] dark:text-[#a3b8b0] hover:text-[#111e1a] dark:hover:text-white cursor-pointer"
              >
                {isAr ? "العودة للرقم القومي" : "Back to National ID"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
