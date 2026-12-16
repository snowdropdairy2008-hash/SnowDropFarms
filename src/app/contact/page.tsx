"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Trash2,
} from "lucide-react";
import {
  DELIVERY_FREQUENCIES,
  DeliveryFrequency,
  FARM_CONTACT_INFO,
  WHATSAPP_NUMBER,
} from "@/data/dairyConfig";
import { usePincodeCart } from "@/context/PincodeCartContext";
import { Reveal } from "@/components/Reveal";

interface RequirementRow {
  id: string;
  productId: string;
  measurementLabel: string;
  quantity: number;
  frequency: DeliveryFrequency;
}

export default function ContactPage() {
  const { isHydrated, store, verifiedLocation, recordContactSubmission } =
    usePincodeCart();

  const firstProduct = store.products[0];
  const firstPack = firstProduct?.packSizes[0]?.label ?? "500 ml";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [pincode, setPincode] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const [rows, setRows] = useState<RequirementRow[]>(() => [
    {
      id: "row-1",
      productId: firstProduct?.id ?? "",
      measurementLabel: firstPack,
      quantity: 1,
      frequency: "Daily",
    },
  ]);

  const [errors, setErrors] = useState<string>("");
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const effectivePincode = pincode || verifiedLocation?.pincode || "";

  const resolvedRows = useMemo(() => {
    return rows.map((row) => {
      const product =
        store.products.find((p) => p.id === row.productId) ?? store.products[0];
      const pack =
        product?.packSizes.find((pk) => pk.label === row.measurementLabel) ??
        product?.packSizes[0];
      const unitPrice = pack?.price ?? 0;
      return {
        ...row,
        product,
        pack,
        unitPrice,
        subtotal: unitPrice * row.quantity,
      };
    });
  }, [rows, store.products]);

  const totalEstimate = useMemo(
    () => resolvedRows.reduce((sum, r) => sum + r.subtotal, 0),
    [resolvedRows]
  );

  const handleAddRow = () => {
    const prod = store.products[0];
    if (!prod) return;
    setRows((prev) => [
      ...prev,
      {
        id: `row-${Date.now()}`,
        productId: prod.id,
        measurementLabel: prod.packSizes[0]?.label ?? "",
        quantity: 1,
        frequency: "Daily",
      },
    ]);
  };

  const handleProductChange = (rowId: string, nextProductId: string) => {
    const prod = store.products.find((p) => p.id === nextProductId);
    const defaultPack = prod?.packSizes[0]?.label ?? "";
    const defaultFreq: DeliveryFrequency =
      prod?.category === "Ghee & Butter" || prod?.category === "Paneer"
        ? "One-Time Order"
        : "Daily";
    setRows((prev) =>
      prev.map((r) =>
        r.id === rowId
          ? {
              ...r,
              productId: nextProductId,
              measurementLabel: defaultPack,
              frequency: defaultFreq,
            }
          : r
      )
    );
  };

  const handleRowUpdate = (
    rowId: string,
    patch: Partial<Omit<RequirementRow, "id">>
  ) => {
    setRows((prev) =>
      prev.map((r) => (r.id === rowId ? { ...r, ...patch } : r))
    );
  };

  const handleRemoveRow = (rowId: string) => {
    setRows((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== rowId) : prev));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\D/g, "");
    const cleanPin = effectivePincode.replace(/\D/g, "").slice(0, 6);
    const cleanAddress = address.trim();

    if (!cleanName) {
      setErrors("Please enter your full name.");
      return;
    }
    if (cleanPhone.length !== 10) {
      setErrors("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (cleanPin.length !== 6) {
      setErrors("Please enter a valid 6-digit pincode.");
      return;
    }
    if (!store.pincodes[cleanPin]) {
      setErrors("Delivery not available to your location.");
      return;
    }
    if (cleanAddress.length < 5) {
      setErrors("Please enter your complete delivery address.");
      return;
    }

    setErrors("");

    const areaLabel = store.pincodes[cleanPin]
      ? `${cleanPin} (${store.pincodes[cleanPin]})`
      : cleanPin;

    const requirementLines = resolvedRows.map((r, idx) => {
      const pName = r.product?.name ?? "Dairy Product";
      const mLabel = r.pack?.label ?? r.measurementLabel;
      return `${idx + 1}. ${pName} — Measurement: ${mLabel} x ${r.quantity} (${r.frequency}) = ₹${r.subtotal}`;
    });

    const formattedMessage = [
      "*Contact & Product Inquiry - Hyderabad Delight*",
      "----------------------------------",
      `*Name:* ${cleanName}`,
      `*Mobile:* ${cleanPhone}`,
      email.trim() ? `*Email:* ${email.trim()}` : null,
      `*Pincode:* ${areaLabel}`,
      `*Address:* ${cleanAddress}`,
      "",
      "*Product Requirements & Measurements:*",
      ...requirementLines,
      "",
      `*Estimated Per-Delivery Value:* ₹${totalEstimate}`,
      `*Additional Message / Requirements:* ${notes.trim() || "None"}`,
    ]
      .filter((line) => line !== null)
      .join("\n");

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      formattedMessage
    )}`;

    setSubmittedMsg(formattedMessage);
    setSubmittedUrl(waUrl);
    setCopied(false);

    window.open(waUrl, "_blank", "noopener,noreferrer");

    await recordContactSubmission({
      name: cleanName,
      phone: cleanPhone,
      pincode: cleanPin,
      areaOrAddress: cleanAddress,
      requirementSummary: resolvedRows
        .map(
          (r) =>
            `${r.product?.name ?? "Product"} (${r.pack?.label ?? r.measurementLabel}) x${r.quantity}`
        )
        .join(", "),
      source: "contact-form",
    });
  };

  const handleCopy = async () => {
    if (!submittedMsg) return;
    try {
      await navigator.clipboard.writeText(submittedMsg);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="pb-24">
      {/* Header */}
      <section className="bg-pasture-hero border-b border-farm/10">
        <Reveal className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-farm-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-farm-dark">
            <MessageCircle className="h-3.5 w-3.5 text-farm" />
            Contact Hyderabad Delight
          </span>
          <h1 className="mt-3 font-serif text-3xl font-medium text-foreground sm:text-4xl">
            Visit Our Dairy Hub or{" "}
            <span className="italic text-farm">Send Your Requirements</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-muted">
            Have a daily family milk requirement, bulk event order, or delivery
            question? Fill in the form below to send a pre-typed WhatsApp
            message directly to our farm owner.
          </p>
        </Reveal>
      </section>

      {/* Contact Details + Address Map */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Contact Details Card */}
          <Reveal className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
            <div>
              <h2 className="font-serif text-xl font-semibold text-foreground sm:text-2xl">
                Contact Details &amp; Address
              </h2>
              <p className="mt-1 text-sm text-slate-muted">
                {FARM_CONTACT_INFO.brandName}
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-farm-soft text-farm">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-muted">
                      Farm Distribution Hub
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-foreground">
                      {FARM_CONTACT_INFO.addressLine1}
                      <br />
                      {FARM_CONTACT_INFO.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-farm-soft text-farm">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-muted">
                      Phone &amp; WhatsApp
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-foreground">
                      {FARM_CONTACT_INFO.phoneDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-farm-soft text-farm">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-muted">
                      Email Support
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-foreground">
                      {FARM_CONTACT_INFO.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ghee-soft text-ghee">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-muted">
                      Support Hours
                    </p>
                    <p className="mt-0.5 text-sm text-foreground">
                      {FARM_CONTACT_INFO.supportHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={FARM_CONTACT_INFO.mapLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-farm/25 bg-farm-soft px-4 py-2.5 text-sm font-semibold text-farm-dark transition hover:bg-farm-soft/80"
            >
              <ExternalLink className="h-4 w-4" />
              Open Hub Location in Google Maps
            </a>
          </Reveal>

          {/* Interactive Address Map */}
          <Reveal
            delay={120}
            className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm lg:col-span-7"
          >
            <div className="flex items-center justify-between border-b border-stone-100 px-5 py-3.5">
              <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                <MapPin className="h-4 w-4 text-farm" />
                <span>Hyderabad Delight Hub Map (Gachibowli – 500032)</span>
              </div>
              <span className="rounded-full bg-farm-soft px-2.5 py-0.5 text-[11px] font-semibold text-farm-dark">
                Live Map
              </span>
            </div>
            <div className="h-[340px] w-full bg-cream sm:h-[400px]">
              <iframe
                title="Hyderabad Delight Address Map"
                src={FARM_CONTACT_INFO.mapEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact & Product Requirement WhatsApp Form */}
      <section className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl border border-farm/20 bg-white p-6 shadow-xl shadow-farm/5 sm:p-10">
          <div className="border-b border-stone-100 pb-5">
            <span className="inline-flex rounded-full bg-ghee-soft px-3 py-1 text-xs font-bold text-amber-800">
              Direct Owner WhatsApp Inquiry
            </span>
            <h2 className="mt-2 font-serif text-2xl font-medium text-foreground sm:text-[1.75rem]">
              Send Your Contact Details &amp;{" "}
              <span className="italic text-farm">Dairy Requirements</span>
            </h2>
            <p className="mt-1 text-sm text-slate-muted">
              Select the products and measurements you need below. Submitting
              generates a pre-typed WhatsApp message to the farm owner so we can
              review and contact you promptly.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-6">
            {/* User Details */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-foreground">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Karthik Rao"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-stone-200 bg-background px-3.5 text-sm text-foreground focus:border-farm focus:bg-white focus:outline-none focus:ring-2 focus:ring-farm/15"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground">
                  Mobile Number (10 digits){" "}
                  <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="e.g. 9876543210"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-stone-200 bg-background px-3.5 text-sm text-foreground focus:border-farm focus:bg-white focus:outline-none focus:ring-2 focus:ring-farm/15"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-stone-200 bg-background px-3.5 text-sm text-foreground focus:border-farm focus:bg-white focus:outline-none focus:ring-2 focus:ring-farm/15"
                />
              </div>
            </div>

            {/* Address & Pincode */}
            <div className="grid gap-4 sm:grid-cols-12">
              <div className="sm:col-span-4">
                <label className="block text-xs font-semibold text-foreground">
                  Delivery Pincode <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="e.g. 500033"
                  value={effectivePincode}
                  onChange={(e) => {
                    setPincode(e.target.value.replace(/\D/g, "").slice(0, 6));
                    if (errors) setErrors("");
                  }}
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-stone-200 bg-background px-3.5 text-sm text-foreground focus:border-farm focus:bg-white focus:outline-none focus:ring-2 focus:ring-farm/15"
                />
                {effectivePincode.length === 6 &&
                  (store.pincodes[effectivePincode] ? (
                    <p className="mt-1 text-xs font-semibold text-farm">
                      ✓ Serving {store.pincodes[effectivePincode]}
                    </p>
                  ) : (
                    <p className="mt-1 text-xs font-semibold text-red-600">
                      Delivery not available to your location.
                    </p>
                  ))}
              </div>

              <div className="sm:col-span-8">
                <label className="block text-xs font-semibold text-foreground">
                  Complete Delivery Address &amp; Landmark{" "}
                  <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="House/Flat No., Apartment, Street, Area"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-stone-200 bg-background px-3.5 text-sm text-foreground focus:border-farm focus:bg-white focus:outline-none focus:ring-2 focus:ring-farm/15"
                />
              </div>
            </div>

            {/* Product Requirements & Measurements */}
            <div className="rounded-2xl border border-farm/15 bg-cream/55 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-lg font-bold text-foreground">
                    Product Requirements &amp; Measurements
                  </h3>
                  <p className="text-xs text-slate-muted">
                    Choose products, exact measurements, quantities, and
                    schedule.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddRow}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-farm-soft px-3.5 py-1.5 text-xs font-bold text-farm-dark transition hover:bg-farm hover:text-white"
                >
                  <Plus className="h-4 w-4" />
                  Add Another Product
                </button>
              </div>

              {isHydrated && (
                <div className="mt-4 space-y-3">
                  {resolvedRows.map((row) => {
                    const packOptions = row.product?.packSizes ?? [];
                    return (
                      <div
                        key={row.id}
                        className="grid items-end gap-3 rounded-2xl border border-stone-200 bg-white p-3.5 sm:grid-cols-12"
                      >
                        <div className="sm:col-span-4">
                          <label className="block text-[11px] font-bold uppercase text-slate-muted">
                            Product
                          </label>
                          <select
                            value={row.product?.id ?? ""}
                            onChange={(e) =>
                              handleProductChange(row.id, e.target.value)
                            }
                            className="mt-1 min-h-[42px] w-full rounded-xl border border-stone-200 bg-background px-3 text-xs font-semibold text-foreground focus:border-farm focus:outline-none sm:text-sm"
                          >
                            {store.products.map((prod) => (
                              <option key={prod.id} value={prod.id}>
                                {prod.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="sm:col-span-3">
                          <label className="block text-[11px] font-bold uppercase text-slate-muted">
                            Measurement
                          </label>
                          <select
                            value={row.pack?.label ?? ""}
                            onChange={(e) =>
                              handleRowUpdate(row.id, {
                                measurementLabel: e.target.value,
                              })
                            }
                            className="mt-1 min-h-[42px] w-full rounded-xl border border-stone-200 bg-background px-3 text-xs font-semibold text-foreground focus:border-farm focus:outline-none sm:text-sm"
                          >
                            {packOptions.map((pk) => (
                              <option key={pk.label} value={pk.label}>
                                {pk.label} (₹{pk.price})
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-bold uppercase text-slate-muted">
                            Qty
                          </label>
                          <input
                            type="number"
                            min={1}
                            max={50}
                            value={row.quantity}
                            onChange={(e) =>
                              handleRowUpdate(row.id, {
                                quantity: Math.max(
                                  1,
                                  Number(e.target.value) || 1
                                ),
                              })
                            }
                            className="mt-1 min-h-[42px] w-full rounded-xl border border-stone-200 bg-background px-3 text-sm font-bold text-foreground focus:border-farm focus:outline-none"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-bold uppercase text-slate-muted">
                            Frequency
                          </label>
                          <select
                            value={row.frequency}
                            onChange={(e) =>
                              handleRowUpdate(row.id, {
                                frequency: e.target.value as DeliveryFrequency,
                              })
                            }
                            className="mt-1 min-h-[42px] w-full rounded-xl border border-stone-200 bg-background px-2.5 text-xs font-semibold text-foreground focus:border-farm focus:outline-none"
                          >
                            {DELIVERY_FREQUENCIES.map((freq) => (
                              <option key={freq} value={freq}>
                                {freq}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="flex items-center justify-between gap-2 sm:col-span-1 sm:justify-end">
                          <span className="text-xs font-bold text-farm sm:hidden">
                            Subtotal: ₹{row.subtotal}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveRow(row.id)}
                            disabled={rows.length === 1}
                            aria-label="Remove product requirement row"
                            className="flex h-10 w-10 items-center justify-center rounded-xl text-stone-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-35"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="mt-4 flex items-center justify-between rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-farm-dark">
                <span>Estimated Per-Delivery Total</span>
                <span className="text-lg">₹{totalEstimate}</span>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-semibold text-foreground">
                Additional Notes / Custom Requirements (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="e.g. Looking for daily 1L A2 cow milk subscription + 500ml bilona ghee every month. Please call before morning drop."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-stone-200 bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-farm focus:bg-white focus:outline-none focus:ring-2 focus:ring-farm/15"
              />
            </div>

            {errors && (
              <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
                {errors}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-farm px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-farm/25 transition hover:bg-farm-dark"
            >
              <MessageCircle className="h-5 w-5" />
              Send Pre-Typed WhatsApp Message to Owner
            </button>
          </form>

          {/* Pre-Typed WhatsApp Preview & Copy Fallback */}
          {submittedMsg && (
            <div className="mt-7 rounded-2xl border border-farm/25 bg-farm-soft/60 p-5">
              <div className="flex items-center gap-2.5 text-farm-dark">
                <CheckCircle2 className="h-5 w-5 text-farm" />
                <h3 className="font-serif text-lg font-bold">
                  WhatsApp Message Ready!
                </h3>
              </div>
              <p className="mt-1 text-xs text-slate-muted">
                Your inquiry has been logged and WhatsApp was opened with this
                pre-typed message for the farm owner to review.
              </p>

              <pre className="mt-3 max-h-56 overflow-y-auto whitespace-pre-wrap rounded-xl border border-stone-200 bg-white p-4 font-sans text-xs leading-relaxed text-foreground">
                {submittedMsg}
              </pre>

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-farm bg-white px-4 py-2 text-xs font-bold text-farm-dark hover:bg-cream"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-farm" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Message
                    </>
                  )}
                </button>

                {submittedUrl && (
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-farm px-4 py-2 text-xs font-bold text-white hover:bg-farm-dark"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open WhatsApp Chat
                  </a>
                )}
              </div>
            </div>
          )}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
