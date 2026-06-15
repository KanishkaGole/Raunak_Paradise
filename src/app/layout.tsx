import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/ui/SmoothScrollProvider";
import Navbar from "@/components/layout/Navbar";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Raunak Paradise CHS – Where Community Meets Smart Living | Thane West",
  description:
    "Raunak Paradise Cooperative Housing Society, Thane West, Maharashtra. A vibrant community of 500+ families with world-class amenities, smart society management, and family-centric living on Pokharan Road No. 2.",
  keywords: [
    "Raunak Paradise CHS",
    "Cooperative Housing Society Thane",
    "Raunak Paradise Thane West",
    "Pokharan Road housing society",
    "Smart Society Thane",
    "CHS Maharashtra",
  ],
  openGraph: {
    title: "Raunak Paradise CHS – Where Community Meets Smart Living",
    description:
      "Experience premium community living at Raunak Paradise CHS, Thane West, Maharashtra.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="antialiased font-sans bg-[#FAF7F2] text-[#1A1A2E]">
        <SmoothScrollProvider>
          <Navbar />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
