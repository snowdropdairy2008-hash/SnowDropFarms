"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  MapPin,
  X,
} from "lucide-react";
import { usePincodeCart } from "@/context/PincodeCartContext";

function PincodePopupDialogBody({
  pincodeError,
  onVerify,
  onClose,
}: {
  pincodeError: string | null;
  onVerify: (pin: string) => void;
  onClose: () => void;
}) {
  const [pincodeInput, setPincodeInput] = useState("");
  const [localError, setLocalError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 80);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincodeInput.replace(/\D/g, "");
    if (cleaned.length !== 6) {
      setLocalError("Please enter a valid 6-digit pincode.");
      return;
    }
    setLocalError("");
    onVerify(cleaned);
  };

  const activeError = localError || pincodeError;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3.5 backdrop-blur-xs sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pincode-popup-title"
    >
      <div className="relative max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-3xl border border-farm/20 bg-white p-5 shadow-2xl sm:p-7">
        {/* Top-Right Cross Mark */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close pincode popup"
          className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-background text-foreground transition hover:bg-cream hover:text-farm-dark sm:right-4 sm:top-4 sm:h-10 sm:w-10"
        >
          <X className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
        </button>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-farm-soft text-farm">
          <MapPin className="h-6 w-6" />
        </div>

        <h2
          id="pincode-popup-title"
          className="mt-4 font-serif text-2xl font-bold text-foreground"
        >
          Check Morning Delivery
        </h2>
        <p className="mt-1.5 text-sm text-slate-muted">
          Enter your 6-digit Hyderabad pincode to check if we deliver
          farm-fresh milk &amp; dairy to your doorstep.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3">
          <input
            ref={inputRef}
            type="text"
            inputMode="numeric"
            maxLength={6}
            autoComplete="postal-code"
            placeholder="Enter 6-digit pincode (e.g. 500033)"
            value={pincodeInput}
            onChange={(e) => {
              setPincodeInput(e.target.value.replace(/\D/g, "").slice(0, 6));
              if (localError) setLocalError("");
            }}
            className="min-h-[52px] w-full rounded-2xl border-2 border-stone-200 bg-background px-4 text-lg font-semibold tracking-wider text-foreground placeholder:text-sm placeholder:font-normal placeholder:tracking-normal placeholder:text-stone-400 focus:border-farm focus:bg-white focus:outline-none focus:ring-4 focus:ring-farm/15"
          />

          {activeError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm font-medium text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              <span>{activeError}</span>
            </div>
          )}

          <button
            type="submit"
            className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl bg-farm px-5 py-3 text-sm font-semibold text-white shadow-md shadow-farm/20 transition hover:bg-farm-dark"
          >
            Check Pincode Availability
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

export function PincodePopupModal() {
  const pathname = usePathname();
  const {
    isHydrated,
    verifiedLocation,
    isPincodePopupOpen,
    pincodeError,
    lastDismissedAt,
    verifiedToast,
    openPincodePopup,
    closePincodePopup,
    verifyPincode,
    clearVerifiedToast,
  } = usePincodeCart();

  const isAdminRoute = pathname?.startsWith("/admin");

  // 5-second auto-open timer on initial site load if unverified
  useEffect(() => {
    if (!isHydrated || isAdminRoute || verifiedLocation || isPincodePopupOpen) {
      return;
    }
    // Only run the 5-second timer if the user hasn't dismissed it yet
    if (lastDismissedAt > 0) return;

    const timer = setTimeout(() => {
      openPincodePopup();
    }, 5000);

    return () => clearTimeout(timer);
  }, [
    isHydrated,
    isAdminRoute,
    verifiedLocation,
    isPincodePopupOpen,
    lastDismissedAt,
    openPincodePopup,
  ]);

  // Scroll trigger: opens popup whenever user scrolls while unverified
  useEffect(() => {
    if (!isHydrated || isAdminRoute || verifiedLocation || isPincodePopupOpen) {
      return;
    }

    const handleScrollAttempt = () => {
      // Short 450ms cooldown after clicking X so clicking close doesn't immediately re-trigger
      if (Date.now() - lastDismissedAt < 450) return;
      openPincodePopup();
    };

    window.addEventListener("scroll", handleScrollAttempt, { passive: true });
    window.addEventListener("wheel", handleScrollAttempt, { passive: true });
    window.addEventListener("touchmove", handleScrollAttempt, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScrollAttempt);
      window.removeEventListener("wheel", handleScrollAttempt);
      window.removeEventListener("touchmove", handleScrollAttempt);
    };
  }, [
    isHydrated,
    isAdminRoute,
    verifiedLocation,
    isPincodePopupOpen,
    lastDismissedAt,
    openPincodePopup,
  ]);

  // Auto-hide verified confirmation toast
  useEffect(() => {
    if (!verifiedToast) return;
    const timer = setTimeout(() => clearVerifiedToast(), 4000);
    return () => clearTimeout(timer);
  }, [verifiedToast, clearVerifiedToast]);

  return (
    <>
      {isPincodePopupOpen && (
        <PincodePopupDialogBody
          pincodeError={pincodeError}
          onVerify={verifyPincode}
          onClose={closePincodePopup}
        />
      )}

      {verifiedToast && (
        <div className="fixed right-4 top-20 z-40 flex max-w-sm items-center gap-2.5 rounded-2xl border border-farm/25 bg-white px-4 py-3 text-sm font-semibold text-farm-dark shadow-xl">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-farm" />
          <span className="flex-1">{verifiedToast}</span>
          <button
            type="button"
            onClick={clearVerifiedToast}
            aria-label="Dismiss notification"
            className="rounded-lg p-1 text-slate-muted hover:bg-cream"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </>
  );
}
