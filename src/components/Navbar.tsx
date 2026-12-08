"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MapPin,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";
import { usePincodeCart } from "@/context/PincodeCartContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const {
    isHydrated,
    verifiedLocation,
    totalItems,
    openPincodePopup,
  } = usePincodeCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-30 border-b border-farm/10 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-15 max-w-7xl items-center justify-between gap-2 px-3 sm:h-[68px] sm:gap-3 sm:px-6 lg:px-8">
        {/* Brand Logo & Name */}
        <Link href="/" className="group flex min-w-0 items-center gap-2 sm:gap-2.5">
          <div className="relative h-10 w-11 shrink-0 transition group-hover:scale-105 sm:h-[54px] sm:w-[62px]">
            <Image
              src="/brand-logo.png"
              alt="Snow Drop Farms"
              fill
              sizes="62px"
              unoptimized
              className="object-contain"
              priority
            />
          </div>
          <span className="font-brand whitespace-nowrap text-[17px] font-semibold italic tracking-tight text-farm-dark sm:text-[1.45rem]">
            Snow Drop Farms
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-farm-soft text-farm-dark"
                    : "text-slate-muted hover:bg-cream hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {/* Pincode Pill */}
          <button
            type="button"
            onClick={openPincodePopup}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition sm:px-3.5 ${
              isHydrated && verifiedLocation
                ? "border-farm/25 bg-farm-soft text-farm-dark hover:border-farm"
                : "border-farm/25 bg-white text-farm-dark shadow-2xs hover:bg-farm-soft"
            }`}
            title="Check or change delivery pincode"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0 text-farm" />
            {isHydrated && verifiedLocation ? (
              <span className="max-w-[72px] truncate sm:max-w-none">
                {verifiedLocation.areaName} ({verifiedLocation.pincode})
              </span>
            ) : (
              <span>Pincode</span>
            )}
          </button>

          {/* Selection Page Link */}
          <Link
            href="/selection"
            aria-label="Open your dairy selection page"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-farm px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-farm/20 transition hover:bg-farm-dark sm:px-4 sm:text-sm"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Selection</span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-extrabold text-farm-dark">
              {isHydrated ? totalItems : 0}
            </span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white text-foreground md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <nav className="border-t border-farm/10 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold ${
                    active
                      ? "bg-farm-soft text-farm-dark"
                      : "text-foreground hover:bg-cream"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
