"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, Leaf, Mail, MapPin, Phone } from "lucide-react";
import { FARM_CONTACT_INFO, WHATSAPP_NUMBER } from "@/data/dairyConfig";
import { Reveal } from "./Reveal";

function SectionHeading({ title }: { title: string }) {
  return (
    <div>
      <h3 className="text-base font-bold tracking-wide text-white">{title}</h3>
      <div className="mt-2 flex items-center gap-1.5">
        <span className="h-[2px] w-9 rounded-full bg-[#4ea649]" />
        <span className="h-1 w-1 rounded-full bg-[#4ea649]" />
      </div>
    </div>
  );
}

const EXPLORE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Our Products" },
  { href: "/why-hyderabad-delight", label: "Why Hyderabad Delight" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact Us" },
];

export function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="relative mt-auto overflow-hidden bg-[#24231d] text-white">
      {/* Subtle barn & pasture sketch watermark on bottom-left */}
      <svg
        aria-hidden="true"
        viewBox="0 0 560 200"
        fill="none"
        className="pointer-events-none absolute bottom-10 left-0 h-44 w-[460px] text-white opacity-[0.04] sm:h-56 sm:w-[560px]"
      >
        <path
          d="M0 165c70-22 140-34 215-24 65 8 135 28 210 18 45-6 90-18 135-10M115 150V96l56-34 56 34v54M145 150v-36h48v36M145 114l48 36M193 114l-48 36M227 150v-44h52v44M28 156c24-22 52-32 82-22M310 158c16-24 44-28 66-12M395 156c12-18 34-22 50-10"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <Reveal className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* 1. Brand Logo, Story & FSSAI */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/footer-logo-white.png"
                alt="Hyderabad Delight Dairy"
                className="h-auto w-36 object-contain"
              />
            </Link>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-white/75 sm:text-[13px]">
              From the fertile lands of Hyderabad Delight to your family&apos;s
              table, we are proud to deliver dairy that is wholesome, natural,
              and trustworthy.
            </p>
            <p className="mt-4 text-xs font-bold tracking-wide text-white">
              FSSAI: 13626010000316
            </p>
          </div>

          {/* 2. Explore Links */}
          <div className="lg:col-span-4">
            <SectionHeading title="Explore" />
            <ul className="mt-5 space-y-2.5 text-xs text-white/80 sm:text-[13px]">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 transition hover:text-[#6fd169]"
                  >
                    <Leaf className="h-3.5 w-3.5 shrink-0 text-white/60" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Contact & Social */}
          <div className="lg:col-span-4">
            <SectionHeading title="Contact" />
            <ul className="mt-5 space-y-3 text-xs text-white/80 sm:text-[13px]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4ea649]" />
                <div className="leading-relaxed">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
                    Farm Distribution Hub
                  </p>
                  <p className="mt-0.5 text-white/90">
                    {FARM_CONTACT_INFO.addressLine1},<br />
                    {FARM_CONTACT_INFO.addressLine2}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4ea649]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={`tel:+${WHATSAPP_NUMBER}`}
                    className="mt-0.5 inline-block font-semibold text-white transition hover:text-[#6fd169]"
                  >
                    {FARM_CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4ea649]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
                    Email Support
                  </p>
                  <a
                    href={`mailto:${FARM_CONTACT_INFO.email}`}
                    className="mt-0.5 inline-block text-white/90 transition hover:text-[#6fd169]"
                  >
                    {FARM_CONTACT_INFO.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4ea649]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
                    Support Hours
                  </p>
                  <p className="mt-0.5 text-white/90">
                    {FARM_CONTACT_INFO.supportHours}
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Hello Hyderabad Delight! I have a question about morning dairy delivery."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#302f28] text-white/80 transition hover:bg-[#4ea649] hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Hello Hyderabad Delight! I have a question about morning dairy delivery."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#302f28] text-white/80 transition hover:bg-[#4ea649] hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-4 w-4"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="/contact"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#302f28] text-white/80 transition hover:bg-[#4ea649] hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  <path d="M22 5.9a8.2 8.2 0 0 1-2.36.65 4.1 4.1 0 0 0 1.8-2.27 8.2 8.2 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.74A11.6 11.6 0 0 1 3.4 4.7a4.1 4.1 0 0 0 1.27 5.47 4.1 4.1 0 0 1-1.86-.51v.05a4.1 4.1 0 0 0 3.29 4.02 4.1 4.1 0 0 1-1.85.07 4.1 4.1 0 0 0 3.83 2.85A8.2 8.2 0 0 1 2 18.4a11.6 11.6 0 0 0 6.29 1.84c7.55 0 11.68-6.25 11.68-11.68v-.53A8.3 8.3 0 0 0 22 5.9z" />
                </svg>
              </a>
              <a
                href="/about"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#302f28] text-white/80 transition hover:bg-[#4ea649] hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.4 28.4 0 0 0 22 12a28.4 28.4 0 0 0-.4-4.8zM10 15V9l5.2 3-5.2 3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Bottom Copyright Bar */}
      <div className="relative z-10 border-t border-white/5 bg-[#1f1e17]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-white/65 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © Copyright 2026 || All Rights Reserved By Hyderabad Delight Dairy.
          </p>
          <div className="flex items-center gap-3">
            <Link href="/about" className="transition hover:text-white">
              Terms of Use
            </Link>
            <span className="text-white/30">|</span>
            <Link href="/contact" className="transition hover:text-white">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
