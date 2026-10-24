import { Suspense } from "react";
import TopBar from "@/components/common/TopBar";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/footer/Footer";
import BookingFlowManager from "@/components/booking/BookingFlowManager";

export const metadata = {
  title: "Book an Appointment — VELORA Health Care Network | Cairo",
  description:
    "Reserve your consultation with VELORA Health Senior Medical Consultants in four simple steps with instant SMS, WhatsApp, and digital confirmation.",
  keywords: [
    "Book doctor Cairo",
    "VELORA Health appointment",
    "Clinic booking New Cairo",
    "Sheikh Zayed specialist booking",
  ],
};

export default function BookAppointmentPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#eefdf6] dark:bg-[#091612] text-[#111e1a] dark:text-[#eef7f3] antialiased transition-colors">
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="py-20 text-center text-xs text-[#5b6864]">
              Loading verified clinical schedule...
            </div>
          }
        >
          <BookingFlowManager />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
