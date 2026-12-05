import { DM_Sans, Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import WhatsAppButton from "@/components/common/WhatsAppButton";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "VELORA Health — Multidisciplinary Medical Excellence | Cairo, Egypt",
  description:
    "Better Care Starts with the Right Doctor. Connect with leading senior consultants, view real-time clinic schedules, and reserve appointments across our New Cairo and Sheikh Zayed hubs.",
  keywords: [
    "VELORA Health",
    "Cairo medical center",
    "doctors in Cairo",
    "New Cairo clinic",
    "Sheikh Zayed clinic",
    "medical specialists",
    "JCI accredited",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${dmSans.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var savedTheme = localStorage.getItem('velora_theme');
                  if (savedTheme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                  var savedLang = localStorage.getItem('velora_lang');
                  if (savedLang === 'ar') {
                    document.documentElement.lang = 'ar';
                    document.documentElement.dir = 'rtl';
                  } else {
                    document.documentElement.lang = 'en';
                    document.documentElement.dir = 'ltr';
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#eefdf6] dark:bg-[#091612] text-[#111e1a] dark:text-[#eef7f3] selection:bg-[#c9e6d9] selection:text-[#004f45] transition-colors duration-150">
        <AppProvider>
          {children}
          <WhatsAppButton />
        </AppProvider>
      </body>
    </html>
  );
}
