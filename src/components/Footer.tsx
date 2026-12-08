"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { FARM_CONTACT_INFO, WHATSAPP_NUMBER } from "@/data/dairyConfig";
import { Reveal } from "./Reveal";

export function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="mt-auto border-t border-farm/15 bg-farm-dark text-white">
      <Reveal className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-start">
          {/* Brand & Short Farm Promise */}
          <div>
            <div className="flex items-center gap-3.5">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-white/25 bg-white p-1.5">
                <Image
                  src="/brand-logo.png"
                  alt="Snow Drop Farms"
                  fill
                  sizes="64px"
                  unoptimized
                  className="object-contain"
                />
              </div>
              <h3 className="font-serif text-2xl font-medium text-white">
                Snow Drop Farms
              </h3>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/80">
              Farm-fresh, hormone-free dairy chilled at 4°C and delivered every
              morning across select Hyderabad neighborhoods.
            </p>
          </div>

          {/* Simple Quick Links */}
          <div>
            <h4 className="font-serif text-base font-bold text-white">
              Quick Links
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>
                <Link href="/" className="transition hover:text-ghee-soft">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-ghee-soft">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="transition hover:text-ghee-soft"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-ghee-soft"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Contact */}
          <div>
            <h4 className="flex items-center gap-2 font-serif text-base font-bold text-white">
              <MapPin className="h-4 w-4 text-ghee-soft" />
              Hyderabad Support
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              {FARM_CONTACT_INFO.addressLine1},<br />
              {FARM_CONTACT_INFO.addressLine2}
            </p>
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="mt-2.5 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-white transition hover:text-ghee-soft"
            >
              <Phone className="h-4 w-4 text-ghee-soft" />
              {FARM_CONTACT_INFO.phoneDisplay}
            </a>

            <div className="mt-4">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Hello Snow Drop Farms! I have a question about morning dairy delivery."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-white px-5 py-2 text-sm font-bold text-farm-dark shadow-sm transition hover:bg-cream"
              >
                <MessageCircle className="h-4 w-4 text-farm" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-5 text-xs text-white/65 sm:flex-row">
          <p>© 2026 Snow Drop Farms.</p>
          <p>Hyderabad, Telangana</p>
        </div>
      </Reveal>
    </footer>
  );
}
