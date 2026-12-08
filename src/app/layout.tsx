import { Suspense } from "react";
import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { PincodeCartProvider } from "@/context/PincodeCartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PincodePopupModal } from "@/components/PincodePopupModal";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["600", "700"],
  style: ["italic"],
});

export const metadata: Metadata = {
  title: "Snow Drop Farms | Fresh A2 Milk, Curd & Bilona Ghee",
  description:
    "Farm-fresh, hormone-free A2 cow milk, buffalo milk, pot-set curd, bilona ghee, and malai paneer delivered chilled every morning across Hyderabad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground text-[15px]">
        <PincodeCartProvider>
          <Suspense fallback={<div className="h-14 border-b border-farm/10 bg-background sm:h-[68px]" />}>
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Suspense fallback={null}>
            <Footer />
            <PincodePopupModal />
          </Suspense>
        </PincodeCartProvider>
      </body>
    </html>
  );
}
