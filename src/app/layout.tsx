import type { Metadata } from "next";
import { Anton, Inter_Tight } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const interTight = Inter_Tight({
  weight: ["200", "300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: "31stFile — Simplifying Compliance | CA-Led Compliance Firm",
  description:
    "31stFile is a Chartered Accountant-led compliance firm in India offering Direct Tax, Accounting, and Financial Reporting services. Simplifying Compliance.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${interTight.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0B1F44] text-white font-sans selection:bg-[#8CC4FF] selection:text-[#0B1F44]">
        {children}
      </body>
    </html>
  );
}
