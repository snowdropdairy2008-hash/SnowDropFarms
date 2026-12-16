"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  History,
  MapPin,
  MessageCircle,
  Minus,
  PackageCheck,
  Plus,
  RotateCcw,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { WHATSAPP_NUMBER } from "@/data/dairyConfig";
import { CustomerOrder, usePincodeCart } from "@/context/PincodeCartContext";
import { ProductIllustration } from "@/components/ProductIllustration";
import { Reveal } from "@/components/Reveal";
import { DeliveryTypeSelect } from "@/components/DeliveryTypeSelect";

type SelectionTab = "selection" | "orders";

export default function SelectionPage() {
  const {
    isHydrated,
    store,
    verifiedLocation,
    cart,
    orders,
    totalItems,
    estimatedTotal,
    openPincodePopup,
    updateItemQuantity,
    updateItemFrequency,
    removeItem,
    clearCart,
    placeOrder,
    reorderItems,
    recordContactSubmission,
  } = usePincodeCart();

  const resolveProductImageUrl = (item: {
    productId: string;
    imageUrl?: string;
  }) =>
    item.imageUrl ||
    store.products.find((p) => p.id === item.productId)?.imageUrl;

  const [activeTab, setActiveTab] = useState<SelectionTab>("selection");
  const [reorderBanner, setReorderBanner] = useState<string | null>(null);

  const lastOrder = orders[0];
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [manualPincode, setManualPincode] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [formErrors, setFormErrors] = useState<{
    fullName?: string;
    phone?: string;
    pincode?: string;
    address?: string;
  }>({});

  const [submittedOrder, setSubmittedOrder] = useState<CustomerOrder | null>(
    null
  );
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const effectiveName = fullName || lastOrder?.customerName || "";
  const effectivePhone = phone || lastOrder?.phone || "";
  const effectiveAddress = address || lastOrder?.address || "";

  const validateAndSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const nextErrors: {
      fullName?: string;
      phone?: string;
      pincode?: string;
      address?: string;
    } = {};

    const cleanName = effectiveName.trim();
    const cleanPhone = effectivePhone.replace(/\D/g, "");
    const cleanAddress = effectiveAddress.trim();
    const effectivePincode = verifiedLocation
      ? verifiedLocation.pincode
      : (manualPincode || lastOrder?.pincode || "").replace(/\D/g, "");
    const effectiveArea = verifiedLocation
      ? verifiedLocation.areaName
      : lastOrder?.areaName || "Hyderabad";

    if (!cleanName) {
      nextErrors.fullName = "Full name is required.";
    }
    if (cleanPhone.length !== 10) {
      nextErrors.phone = "Enter a valid 10-digit mobile number.";
    }
    if (effectivePincode.length !== 6) {
      nextErrors.pincode = "Enter a valid 6-digit pincode.";
    } else if (!store.pincodes[effectivePincode]) {
      nextErrors.pincode = "Delivery not available to your location.";
    }
    if (cleanAddress.length < 6) {
      nextErrors.address =
        "Please enter Flat/House No., Apartment/Street & Landmark.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFormErrors(nextErrors);
      return;
    }
    setFormErrors({});

    const itemsSnapshot = [...cart];
    const orderTotal = estimatedTotal;

    const itemsLines = itemsSnapshot.map((item, idx) => {
      const subtotal = item.unitPrice * item.quantity;
      return `${idx + 1}. ${item.productName} (${item.packLabel}) x ${item.quantity} — ${item.frequency} (₹${subtotal})`;
    });

    const nextOrderNumber = `HDD-${1001 + orders.length}`;

    const formattedMessage = [
      `*New Dairy Order (${nextOrderNumber}) - Hyderabad Delight*`,
      "----------------------------------",
      `*Customer:* ${cleanName}`,
      `*Phone:* ${cleanPhone}`,
      `*Pincode:* ${effectivePincode} (${effectiveArea})`,
      `*Address:* ${cleanAddress}`,
      "",
      "*Ordered Items:*",
      ...itemsLines,
      "",
      `*Estimated Total per Delivery:* ₹${orderTotal}`,
      `*Notes:* ${notes.trim() || "None"}`,
    ].join("\n");

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      formattedMessage
    )}`;

    // Save as an individual order under My Orders & clear items from Current Selection
    const createdOrder = placeOrder({
      items: itemsSnapshot,
      totalAmount: orderTotal,
      customerName: cleanName,
      phone: cleanPhone,
      pincode: effectivePincode,
      areaName: effectiveArea,
      address: cleanAddress,
      notes: notes.trim() || undefined,
      whatsappMessage: formattedMessage,
    });

    setNotes("");
    setReorderBanner(null);
    setSubmittedOrder(createdOrder);
    setSubmittedWaUrl(waUrl);
    setCopied(false);
    setActiveTab("orders");

    window.open(waUrl, "_blank", "noopener,noreferrer");

    await recordContactSubmission({
      name: cleanName,
      phone: cleanPhone,
      pincode: effectivePincode,
      areaOrAddress: `${effectiveArea} — ${cleanAddress}`,
      requirementSummary: itemsSnapshot
        .map(
          (item) =>
            `${item.productName} (${item.packLabel}) x${item.quantity} [${item.frequency}]`
        )
        .join(", "),
      source: "whatsapp-cart",
    });
  };

  const handleReorder = (order: CustomerOrder) => {
    const added = reorderItems(order.items);
    if (added) {
      setReorderBanner(
        `Items from Order #${order.orderNumber} copied to your selection. Add extra items or place your new order below!`
      );
      setActiveTab("selection");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleCopyMessage = async () => {
    if (!submittedOrder) return;
    try {
      await navigator.clipboard.writeText(submittedOrder.whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-64 animate-pulse rounded-3xl bg-white" />
      </div>
    );
  }

  return (
    <div className="pb-20">
      {/* Header + Tabs */}
      <section className="bg-pasture-hero border-b border-farm/10">
        <Reveal className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-farm hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Products
          </Link>

          <div className="mt-3 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h1 className="font-serif text-3xl font-medium text-foreground sm:text-4xl">
                Your Dairy{" "}
                <span className="italic text-farm">
                  {activeTab === "selection"
                    ? "Selection & Checkout"
                    : "Order History"}
                </span>
              </h1>
              <p className="mt-1 text-sm text-slate-muted">
                {activeTab === "selection"
                  ? `${totalItems} ${totalItems === 1 ? "item" : "items"} selected • Review quantities, delivery type, and send directly on WhatsApp.`
                  : `${orders.length} ${orders.length === 1 ? "order" : "orders"} placed • Reorder past orders with one click and add any extra items.`}
              </p>
            </div>

            {/* Section Tabs: Current Selection | My Orders */}
            <div
              role="tablist"
              aria-label="Selection and Orders tabs"
              className="grid w-full grid-cols-2 rounded-2xl border border-farm/15 bg-white p-1 shadow-2xs sm:inline-flex sm:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "selection"}
                onClick={() => setActiveTab("selection")}
                className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition sm:gap-2 sm:px-4 sm:text-sm ${
                  activeTab === "selection"
                    ? "bg-farm text-white shadow-sm"
                    : "text-slate-muted hover:text-foreground"
                }`}
              >
                <ShoppingBag className="h-4 w-4 shrink-0" />
                <span className="truncate">Current Selection</span>
                <span
                  className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                    activeTab === "selection"
                      ? "bg-white text-farm-dark"
                      : "bg-farm-soft text-farm-dark"
                  }`}
                >
                  {totalItems}
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "orders"}
                onClick={() => setActiveTab("orders")}
                className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition sm:gap-2 sm:px-4 sm:text-sm ${
                  activeTab === "orders"
                    ? "bg-farm text-white shadow-sm"
                    : "text-slate-muted hover:text-foreground"
                }`}
              >
                <History className="h-4 w-4 shrink-0" />
                <span className="truncate">My Orders</span>
                <span
                  className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                    activeTab === "orders"
                      ? "bg-white text-farm-dark"
                      : "bg-cream text-foreground"
                  }`}
                >
                  {orders.length}
                </span>
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {activeTab === "selection" ? (
          <>
            {reorderBanner && (
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-farm/25 bg-farm-soft/80 px-5 py-3.5 text-sm text-farm-dark">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-farm" />
                  <span className="font-medium">{reorderBanner}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    href="/products"
                    className="rounded-xl bg-farm px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-farm-dark"
                  >
                    + Add Add-ons
                  </Link>
                  <button
                    type="button"
                    onClick={() => setReorderBanner(null)}
                    aria-label="Dismiss banner"
                    className="rounded-lg p-1 text-farm-dark/70 hover:bg-white/60"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {cart.length === 0 ? (
              <Reveal>
                <div className="flex flex-col items-center justify-center rounded-3xl border border-stone-200 bg-white px-6 py-16 text-center shadow-xs">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cream text-farm">
                    <ShoppingBag className="h-8 w-8" />
                  </div>
                  <h2 className="mt-4 font-serif text-2xl font-medium text-foreground">
                    Your dairy selection is empty
                  </h2>
                  <p className="mt-1.5 max-w-md text-sm text-slate-muted">
                    Explore our fresh A2 cow milk, buffalo milk, pot-set curd,
                    bilona ghee, and malai paneer, or reorder from your past
                    orders.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <Link
                      href="/products"
                      className="inline-flex min-h-[46px] items-center justify-center rounded-2xl bg-farm px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-farm/20 transition hover:bg-farm-dark"
                    >
                      Browse Products
                    </Link>
                    {orders.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setActiveTab("orders")}
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-farm/25 bg-farm-soft px-5 py-2.5 text-sm font-semibold text-farm-dark transition hover:bg-farm-soft/80"
                      >
                        <History className="h-4 w-4" />
                        View My Orders ({orders.length})
                      </button>
                    )}
                  </div>
                </div>
              </Reveal>
            ) : (
              <div className="grid items-start gap-8 lg:grid-cols-12">
                {/* Left Column: Selected Items */}
                <Reveal className="space-y-4 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-serif text-2xl font-medium text-foreground">
                      Selected Items ({totalItems})
                    </h2>
                    <div className="flex items-center gap-4">
                      <Link
                        href="/products"
                        className="text-xs font-bold text-farm hover:underline"
                      >
                        + Add More Products
                      </Link>
                      <button
                        type="button"
                        onClick={clearCart}
                        className="text-xs font-semibold text-red-600 hover:underline"
                      >
                        Clear All
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {cart.map((item) => {
                      const itemSubtotal = item.unitPrice * item.quantity;
                      return (
                        <div
                          key={item.key}
                          className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white p-4 shadow-2xs sm:flex-row sm:items-center"
                        >
                          <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-cream/75">
                            <ProductIllustration
                              type={item.illustrationType}
                              imageUrl={resolveProductImageUrl(item)}
                              alt={item.productName}
                              className={
                                resolveProductImageUrl(item)
                                  ? "h-full w-full"
                                  : "h-16 w-16"
                              }
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h3 className="font-serif text-lg font-semibold text-foreground">
                                  {item.productName}
                                </h3>
                                <p className="text-xs text-slate-muted">
                                  {item.packLabel} • ₹{item.unitPrice} each
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.key)}
                                aria-label={`Remove ${item.productName}`}
                                className="rounded-xl p-1.5 text-stone-400 transition hover:bg-red-50 hover:text-red-600"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                              <div className="flex flex-wrap items-center gap-2.5">
                                <div className="flex items-center rounded-xl border border-stone-200 bg-background">
                                  <button
                                    type="button"
                                    aria-label="Decrease quantity"
                                    onClick={() =>
                                      updateItemQuantity(item.key, -1)
                                    }
                                    className="flex h-9 w-9 items-center justify-center text-foreground hover:bg-white"
                                  >
                                    <Minus className="h-3.5 w-3.5" />
                                  </button>
                                  <span className="w-7 text-center text-xs font-bold">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    aria-label="Increase quantity"
                                    onClick={() =>
                                      updateItemQuantity(item.key, 1)
                                    }
                                    className="flex h-9 w-9 items-center justify-center text-foreground hover:bg-white"
                                  >
                                    <Plus className="h-3.5 w-3.5" />
                                  </button>
                                </div>

                                <DeliveryTypeSelect
                                  value={item.frequency}
                                  onChange={(freq) =>
                                    updateItemFrequency(item.key, freq)
                                  }
                                  variant="compact"
                                  label={`Delivery type for ${item.productName}`}
                                />
                              </div>

                              <span className="text-base font-bold text-farm-dark">
                                ₹{itemSubtotal}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-farm/20 bg-farm-soft/80 px-5 py-4">
                    <span className="text-sm font-semibold text-farm-dark">
                      Estimated Total per Delivery
                    </span>
                    <span className="text-xl font-bold text-farm-dark">
                      ₹{estimatedTotal}
                    </span>
                  </div>
                </Reveal>

                {/* Right Column: Customer Delivery Details Form */}
                <Reveal delay={100} className="lg:col-span-5">
                  <form
                    onSubmit={validateAndSubmit}
                    className="space-y-4 rounded-3xl border border-farm/20 bg-white p-6 shadow-xl shadow-farm/5"
                  >
                    <h2 className="font-serif text-2xl font-medium text-foreground">
                      Customer Delivery Details
                    </h2>

                    {/* Verified Pincode Read-only Pill or Input */}
                    {verifiedLocation ? (
                      <div className="flex items-center justify-between rounded-xl border border-farm/20 bg-farm-soft/60 px-3.5 py-2.5">
                        <div className="flex items-center gap-2 text-xs sm:text-sm">
                          <MapPin className="h-4 w-4 shrink-0 text-farm" />
                          <span className="font-semibold text-farm-dark">
                            {verifiedLocation.areaName} –{" "}
                            {verifiedLocation.pincode}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={openPincodePopup}
                          className="text-xs font-bold text-farm underline underline-offset-2 hover:text-farm-dark"
                        >
                          Change
                        </button>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-center justify-between">
                          <label
                            htmlFor="selection-pincode"
                            className="block text-xs font-semibold text-foreground"
                          >
                            6-Digit Pincode{" "}
                            <span className="text-red-500">*</span>
                          </label>
                          <button
                            type="button"
                            onClick={openPincodePopup}
                            className="text-xs font-semibold text-farm hover:underline"
                          >
                            Verify via Popup
                          </button>
                        </div>
                        <input
                          id="selection-pincode"
                          type="text"
                          inputMode="numeric"
                          maxLength={6}
                          placeholder="e.g. 500033"
                          value={manualPincode || lastOrder?.pincode || ""}
                          onChange={(e) => {
                            setManualPincode(
                              e.target.value.replace(/\D/g, "").slice(0, 6)
                            );
                            if (formErrors.pincode)
                              setFormErrors((prev) => ({
                                ...prev,
                                pincode: undefined,
                              }));
                          }}
                          className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-200 bg-background px-3.5 text-sm text-foreground focus:border-farm focus:bg-white focus:outline-none focus:ring-2 focus:ring-farm/15"
                        />
                        {formErrors.pincode && (
                          <p className="mt-1 text-xs text-red-600">
                            {formErrors.pincode}
                          </p>
                        )}
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block text-xs font-semibold text-foreground"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        placeholder="e.g. Ananya Reddy"
                        value={effectiveName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (formErrors.fullName)
                            setFormErrors((prev) => ({
                              ...prev,
                              fullName: undefined,
                            }));
                        }}
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-200 bg-background px-3.5 text-sm text-foreground focus:border-farm focus:bg-white focus:outline-none focus:ring-2 focus:ring-farm/15"
                      />
                      {formErrors.fullName && (
                        <p className="mt-1 text-xs text-red-600">
                          {formErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="customer-phone"
                        className="block text-xs font-semibold text-foreground"
                      >
                        Mobile Number (10 digits){" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="customer-phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        placeholder="e.g. 9876543210"
                        value={effectivePhone}
                        onChange={(e) => {
                          setPhone(
                            e.target.value.replace(/\D/g, "").slice(0, 10)
                          );
                          if (formErrors.phone)
                            setFormErrors((prev) => ({
                              ...prev,
                              phone: undefined,
                            }));
                        }}
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-200 bg-background px-3.5 text-sm text-foreground focus:border-farm focus:bg-white focus:outline-none focus:ring-2 focus:ring-farm/15"
                      />
                      {formErrors.phone && (
                        <p className="mt-1 text-xs text-red-600">
                          {formErrors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="customer-address"
                        className="block text-xs font-semibold text-foreground"
                      >
                        Flat / House No., Apartment / Street &amp; Landmark{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="customer-address"
                        rows={2}
                        placeholder="e.g. Flat 402, Green Park Residency, Road No. 36, near Peddamma Temple"
                        value={effectiveAddress}
                        onChange={(e) => {
                          setAddress(e.target.value);
                          if (formErrors.address)
                            setFormErrors((prev) => ({
                              ...prev,
                              address: undefined,
                            }));
                        }}
                        className="mt-1 w-full rounded-xl border border-stone-200 bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-farm focus:bg-white focus:outline-none focus:ring-2 focus:ring-farm/15"
                      />
                      {formErrors.address && (
                        <p className="mt-1 text-xs text-red-600">
                          {formErrors.address}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="customer-notes"
                        className="block text-xs font-semibold text-foreground"
                      >
                        Additional Notes (Optional)
                      </label>
                      <input
                        id="customer-notes"
                        type="text"
                        placeholder="e.g. Leave in milk bag at door, Ring bell"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-200 bg-background px-3.5 text-sm text-foreground focus:border-farm focus:bg-white focus:outline-none focus:ring-2 focus:ring-farm/15"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-farm px-5 py-3 text-sm font-bold text-white shadow-lg shadow-farm/25 transition hover:bg-farm-dark sm:text-base"
                    >
                      <MessageCircle className="h-5 w-5" />
                      Place Order on WhatsApp (₹{estimatedTotal})
                    </button>
                  </form>
                </Reveal>
              </div>
            )}
          </>
        ) : (
          /* MY ORDERS TAB */
          <div className="space-y-5">
            {orders.length === 0 ? (
              <Reveal>
                <div className="flex flex-col items-center justify-center rounded-3xl border border-stone-200 bg-white px-6 py-16 text-center shadow-xs">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cream text-farm">
                    <History className="h-8 w-8" />
                  </div>
                  <h2 className="mt-4 font-serif text-2xl font-medium text-foreground">
                    No orders placed yet
                  </h2>
                  <p className="mt-1.5 max-w-md text-sm text-slate-muted">
                    Once you place an order from your selection, each order is
                    saved individually here so you can reorder anytime.
                  </p>
                  <Link
                    href="/products"
                    className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-2xl bg-farm px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-farm/20 transition hover:bg-farm-dark"
                  >
                    Browse Products
                  </Link>
                </div>
              </Reveal>
            ) : (
              orders.map((order, idx) => (
                <Reveal key={order.id} delay={(idx % 5) * 60}>
                  <article className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6">
                    <div className="flex flex-col justify-between gap-4 border-b border-stone-100 pb-4 sm:flex-row sm:items-center">
                      <div className="flex items-start gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-farm-soft text-farm">
                          <PackageCheck className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="font-serif text-xl font-semibold text-foreground">
                              Order #{order.orderNumber}
                            </h2>
                            <span className="rounded-full bg-farm-soft px-2.5 py-0.5 text-[11px] font-bold text-farm-dark">
                              Sent on WhatsApp
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-muted">
                            {new Date(order.createdAt).toLocaleString()} •{" "}
                            {order.customerName} ({order.phone}) •{" "}
                            {order.areaName} ({order.pincode})
                          </p>
                          <p className="mt-0.5 text-xs text-slate-muted">
                            {order.address}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <div className="text-left sm:text-right">
                          <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-muted">
                            Order Total
                          </span>
                          <span className="text-xl font-bold text-farm-dark">
                            ₹{order.totalAmount}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleReorder(order)}
                          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-farm px-4 py-2 text-xs font-bold text-white shadow-sm shadow-farm/20 transition hover:bg-farm-dark sm:w-auto sm:text-sm"
                        >
                          <RotateCcw className="h-4 w-4" />
                          Reorder to Selection
                        </button>
                      </div>
                    </div>

                    {/* Items inside this individual order */}
                    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {order.items.map((item) => (
                        <div
                          key={`${order.id}-${item.key}`}
                          className="flex items-center gap-3 rounded-2xl border border-stone-100 bg-background p-3"
                        >
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-cream/80">
                            <ProductIllustration
                              type={item.illustrationType}
                              imageUrl={resolveProductImageUrl(item)}
                              alt={item.productName}
                              className={
                                resolveProductImageUrl(item)
                                  ? "h-full w-full"
                                  : "h-10 w-10"
                              }
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-foreground">
                              {item.productName}
                            </p>
                            <p className="text-xs text-slate-muted">
                              {item.packLabel} × {item.quantity} •{" "}
                              <span className="font-semibold text-farm-dark">
                                {item.frequency}
                              </span>
                            </p>
                          </div>
                          <span className="text-sm font-bold text-farm-dark">
                            ₹{item.unitPrice * item.quantity}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-3 text-xs text-slate-muted">
                      <span>
                        Notes: {order.notes ? order.notes : "None"}
                      </span>
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                          order.whatsappMessage
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-farm hover:underline"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Open WhatsApp Message
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))
            )}
          </div>
        )}
      </section>

      {/* Confirmation Modal with Copy Message Fallback */}
      {submittedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-confirm-title"
        >
          <div className="relative w-full max-w-lg rounded-3xl border border-farm/20 bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setSubmittedOrder(null)}
              aria-label="Close confirmation dialog"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-slate-muted hover:bg-cream hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-farm-soft text-farm">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <h3
                  id="wa-confirm-title"
                  className="font-serif text-xl font-semibold text-foreground"
                >
                  Order #{submittedOrder.orderNumber} Saved!
                </h3>
                <p className="text-xs text-slate-muted">
                  Your selection has been cleared and saved under{" "}
                  <strong>My Orders</strong>. Send the WhatsApp message below.
                </p>
              </div>
            </div>

            <pre className="mt-4 max-h-60 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-stone-200 bg-background p-4 font-sans text-xs leading-relaxed text-foreground">
              {submittedOrder.whatsappMessage}
            </pre>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-farm bg-farm-soft px-4 py-2.5 text-sm font-semibold text-farm-dark transition hover:bg-farm-soft/80"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-farm" />
                    Copied to Clipboard!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Message
                  </>
                )}
              </button>

              {submittedWaUrl && (
                <a
                  href={submittedWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-farm px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-farm-dark"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
