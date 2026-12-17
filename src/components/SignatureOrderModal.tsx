"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  X,
} from "lucide-react";
import {
  DELIVERY_FREQUENCIES,
  DeliveryFrequency,
  IllustrationType,
  PackSizeOption,
  WHATSAPP_NUMBER,
} from "@/data/dairyConfig";
import { usePincodeCart } from "@/context/PincodeCartContext";
import { ProductIllustration } from "@/components/ProductIllustration";
import { DeliverablePincodesList } from "@/components/DeliverablePincodesList";

export interface SignatureHighlightItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl?: string;
  illustrationType?: IllustrationType;
  productId?: string;
  defaultPacks: PackSizeOption[];
  defaultFrequency: DeliveryFrequency;
}

interface SignatureOrderModalProps {
  item: SignatureHighlightItem | null;
  onClose: () => void;
}

function SignatureOrderModalBody({
  item,
  onClose,
}: {
  item: SignatureHighlightItem;
  onClose: () => void;
}) {
  const { store, verifiedLocation, verifyPincode, recordContactSubmission } =
    usePincodeCart();

  const linkedProduct = useMemo(
    () =>
      item.productId
        ? store.products.find((p) => p.id === item.productId)
        : undefined,
    [store.products, item.productId]
  );

  const packOptions = useMemo<PackSizeOption[]>(
    () =>
      linkedProduct && linkedProduct.packSizes.length > 0
        ? linkedProduct.packSizes
        : item.defaultPacks,
    [linkedProduct, item.defaultPacks]
  );

  const [step, setStep] = useState<"pincode" | "details" | "sent">("pincode");
  const [pincodeInput, setPincodeInput] = useState(
    verifiedLocation?.pincode ?? ""
  );
  const [pincodeError, setPincodeError] = useState("");
  const [confirmedPin, setConfirmedPin] = useState("");
  const [confirmedArea, setConfirmedArea] = useState("");

  const [packLabel, setPackLabel] = useState(packOptions[0]?.label ?? "");
  const [quantity, setQuantity] = useState(1);
  const [frequency, setFrequency] = useState<DeliveryFrequency>(
    item.defaultFrequency
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [waUrl, setWaUrl] = useState("");
  const [waMessage, setWaMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const pincodeInputRef = useRef<HTMLInputElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (step === "pincode") {
      const t = setTimeout(() => pincodeInputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
    if (step === "details") {
      const t = setTimeout(() => nameInputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [step]);

  const selectedPack = useMemo(
    () => packOptions.find((p) => p.label === packLabel) ?? packOptions[0],
    [packOptions, packLabel]
  );

  const productLabel = item.subtitle
    ? `${item.title} ${item.subtitle}`
    : item.title;

  const estimatedAmount =
    selectedPack && selectedPack.price > 0
      ? selectedPack.price * quantity
      : 0;

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincodeInput.replace(/\D/g, "").slice(0, 6);
    if (cleaned.length !== 6) {
      setPincodeError("Please enter a valid 6-digit pincode.");
      return;
    }

    const areaName = store.pincodes[cleaned];
    if (!areaName) {
      setPincodeError(
        "Delivery not available to your location. Please try a nearby Hyderabad pincode."
      );
      return;
    }

    setPincodeError("");
    setConfirmedPin(cleaned);
    setConfirmedArea(areaName);
    verifyPincode(cleaned);
    setStep("details");
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\D/g, "");
    const cleanAddress = address.trim();

    if (!cleanName) {
      setFormError("Please enter your full name.");
      return;
    }
    if (cleanPhone.length !== 10) {
      setFormError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (cleanAddress.length < 5) {
      setFormError("Please enter your complete delivery address.");
      return;
    }

    setFormError("");
    setSubmitting(true);

    const chosenPackLabel = selectedPack?.label ?? packLabel;
    const priceLine =
      estimatedAmount > 0 ? `*Estimated Price:* ₹${estimatedAmount}` : null;
    const summaryPrice = estimatedAmount > 0 ? ` = ₹${estimatedAmount}` : "";

    const formattedMessage = [
      "*Quick Order - Hyderabad Delight*",
      "----------------------------------",
      `*Product:* ${productLabel}`,
      `*Measurement:* ${chosenPackLabel}`,
      `*Quantity:* ${quantity}`,
      `*Delivery Schedule:* ${frequency}`,
      priceLine,
      "",
      `*Customer:* ${cleanName}`,
      `*Mobile:* ${cleanPhone}`,
      `*Pincode:* ${confirmedPin} (${confirmedArea})`,
      `*Address:* ${cleanAddress}`,
      `*Notes:* ${notes.trim() || "None"}`,
    ]
      .filter((line) => line !== null)
      .join("\n");

    const targetUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      formattedMessage
    )}`;

    setWaMessage(formattedMessage);
    setWaUrl(targetUrl);
    setCopied(false);

    window.open(targetUrl, "_blank", "noopener,noreferrer");

    const requirementSummary = [
      `${productLabel} (${chosenPackLabel} x ${quantity}, ${frequency})${summaryPrice}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join(" | ");

    await recordContactSubmission({
      name: cleanName,
      phone: cleanPhone,
      pincode: confirmedPin,
      areaOrAddress: `${cleanAddress} (${confirmedArea})`,
      requirementSummary,
      source: "quick-order",
    });

    setSubmitting(false);
    setStep("sent");
  };

  const handleCopy = async () => {
    if (!waMessage) return;
    try {
      await navigator.clipboard.writeText(waMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3.5 backdrop-blur-xs sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="signature-order-modal-title"
    >
      <div className="relative max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-3xl border border-farm/20 bg-white p-5 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close order modal"
          className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-background text-foreground transition hover:bg-cream hover:text-farm-dark sm:right-4 sm:top-4 sm:h-10 sm:w-10"
        >
          <X className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
        </button>

        {/* Product Header */}
        <div className="flex items-center gap-3.5 pr-10">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[#ebe9da]">
            {item.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.imageUrl}
                alt={item.title}
                className="h-full w-full object-contain p-1"
              />
            ) : (
              <ProductIllustration
                type={item.illustrationType ?? "a2-milk"}
                alt={item.title}
                className="h-11 w-11"
              />
            )}
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-farm">
              Quick Order
            </p>
            <h2
              id="signature-order-modal-title"
              className="font-serif text-xl font-bold text-foreground sm:text-2xl"
            >
              {item.title}{" "}
              {item.subtitle && (
                <span className="text-base font-medium text-slate-muted">
                  {item.subtitle}
                </span>
              )}
            </h2>
          </div>
        </div>

        {/* Step 1: Pincode Verification */}
        {step === "pincode" && (
          <form onSubmit={handleCheckPincode} className="mt-5 space-y-3.5">
            <div className="rounded-2xl border border-farm/15 bg-farm-soft/45 p-3.5">
              <div className="flex items-center gap-2 text-sm font-bold text-farm-dark">
                <MapPin className="h-4 w-4 text-farm" />
                <span>Step 1: Check Delivery Pincode</span>
              </div>
              <p className="mt-1 text-xs text-slate-muted">
                Enter your 6-digit Hyderabad pincode to verify morning delivery
                availability before entering your details.
              </p>
            </div>

            <input
              ref={pincodeInputRef}
              type="text"
              inputMode="numeric"
              maxLength={6}
              autoComplete="postal-code"
              placeholder="Enter 6-digit pincode (e.g. 500033)"
              value={pincodeInput}
              onChange={(e) => {
                setPincodeInput(e.target.value.replace(/\D/g, "").slice(0, 6));
                if (pincodeError) setPincodeError("");
              }}
              className="min-h-[50px] w-full rounded-2xl border-2 border-stone-200 bg-background px-4 text-base font-semibold tracking-wider text-foreground placeholder:text-sm placeholder:font-normal placeholder:tracking-normal placeholder:text-stone-400 focus:border-farm focus:bg-white focus:outline-none focus:ring-4 focus:ring-farm/15"
            />

            {pincodeError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm font-medium text-red-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>{pincodeError}</span>
              </div>
            )}

            <DeliverablePincodesList
              pincodes={store.pincodes}
              selectedPincode={pincodeInput}
              onSelectPincode={(pin) => {
                setPincodeInput(pin);
                if (pincodeError) setPincodeError("");
              }}
            />

            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-farm px-5 py-3 text-sm font-semibold text-white shadow-md shadow-farm/20 transition hover:bg-farm-dark"
            >
              Check Availability &amp; Continue
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}

        {/* Step 2: Customer & Order Details */}
        {step === "details" && (
          <form onSubmit={handleOrderSubmit} className="mt-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2 rounded-2xl border border-farm/20 bg-farm-soft/60 px-3.5 py-2.5 text-xs font-semibold text-farm-dark">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-farm" />
                Deliverable to {confirmedArea} ({confirmedPin})
              </span>
              <button
                type="button"
                onClick={() => setStep("pincode")}
                className="shrink-0 font-bold text-farm underline hover:text-farm-dark"
              >
                Change
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-muted">
                  Measurement / Pack
                </label>
                <select
                  value={selectedPack?.label ?? packLabel}
                  onChange={(e) => setPackLabel(e.target.value)}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-200 bg-background px-3 text-sm font-medium text-foreground focus:border-farm focus:bg-white focus:outline-none"
                >
                  {packOptions.map((pk) => (
                    <option key={pk.label} value={pk.label}>
                      {pk.price > 0 ? `${pk.label} — ₹${pk.price}` : pk.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-muted">
                  Quantity
                </label>
                <div className="mt-1 flex min-h-[44px] items-center justify-between rounded-xl border border-stone-200 bg-background px-2">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-foreground transition hover:bg-cream"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="text-sm font-bold text-foreground">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-foreground transition hover:bg-cream"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-muted">
                Delivery Schedule
              </label>
              <select
                value={frequency}
                onChange={(e) =>
                  setFrequency(e.target.value as DeliveryFrequency)
                }
                className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-200 bg-background px-3 text-sm font-medium text-foreground focus:border-farm focus:bg-white focus:outline-none"
              >
                {DELIVERY_FREQUENCIES.map((freq) => (
                  <option key={freq} value={freq}>
                    {freq}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-muted">
                  Full Name *
                </label>
                <input
                  ref={nameInputRef}
                  type="text"
                  required
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (formError) setFormError("");
                  }}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-200 bg-background px-3.5 text-sm text-foreground focus:border-farm focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-muted">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  inputMode="numeric"
                  required
                  maxLength={10}
                  placeholder="10-digit WhatsApp number"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
                    if (formError) setFormError("");
                  }}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-200 bg-background px-3.5 text-sm text-foreground focus:border-farm focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-muted">
                Delivery Address *
              </label>
              <textarea
                rows={2}
                required
                placeholder="Flat / House No, Apartment, Street & Landmark"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  if (formError) setFormError("");
                }}
                className="mt-1 w-full rounded-xl border border-stone-200 bg-background px-3.5 py-2 text-sm text-foreground focus:border-farm focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-muted">
                Notes (Optional)
              </label>
              <input
                type="text"
                placeholder="Morning gate instructions, preferred time, etc."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-1 min-h-[42px] w-full rounded-xl border border-stone-200 bg-background px-3.5 text-sm text-foreground focus:border-farm focus:bg-white focus:outline-none"
              />
            </div>

            {estimatedAmount > 0 && (
              <div className="flex items-center justify-between rounded-2xl bg-cream/70 px-4 py-2.5 text-sm">
                <span className="font-medium text-slate-muted">
                  Estimated Total per Delivery
                </span>
                <span className="font-extrabold text-farm-dark">
                  ₹{estimatedAmount}
                </span>
              </div>
            )}

            {formError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-2xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>{formError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-farm px-5 py-3 text-sm font-semibold text-white shadow-md shadow-farm/20 transition hover:bg-farm-dark disabled:opacity-60"
            >
              <MessageCircle className="h-4 w-4" />
              {submitting ? "Sending..." : "Send Order to WhatsApp"}
            </button>
          </form>
        )}

        {/* Step 3: Sent Confirmation */}
        {step === "sent" && (
          <div className="mt-5 space-y-4">
            <div className="rounded-2xl border border-farm/20 bg-farm-soft/60 p-4 text-sm text-farm-dark">
              <div className="flex items-center gap-2 font-bold">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-farm" />
                <span>Order details saved &amp; ready on WhatsApp!</span>
              </div>
              <p className="mt-1 text-xs text-slate-muted">
                Your order details have been recorded for our team and opened in
                WhatsApp. If WhatsApp did not open automatically, use the button
                below.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-farm px-4 py-2 text-sm font-semibold text-white transition hover:bg-farm-dark"
              >
                <MessageCircle className="h-4 w-4" />
                Open WhatsApp
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-background px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-cream"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-farm" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Message
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-xl border border-farm/20 py-2.5 text-xs font-bold text-farm-dark transition hover:bg-farm-soft/50"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function SignatureOrderModal({
  item,
  onClose,
}: SignatureOrderModalProps) {
  if (!item) return null;
  return <SignatureOrderModalBody key={item.id} item={item} onClose={onClose} />;
}
