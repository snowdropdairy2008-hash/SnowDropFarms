"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  Clock,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import {
  DELIVERY_FREQUENCIES,
  DairyProduct,
  DeliveryFrequency,
} from "@/data/dairyConfig";
import { usePincodeCart } from "@/context/PincodeCartContext";
import { ProductIllustration } from "./ProductIllustration";

interface ProductDetailsModalProps {
  product: DairyProduct | null;
  onClose: () => void;
}

export function ProductDetailsModal({
  product,
  onClose,
}: ProductDetailsModalProps) {
  const { addToCart } = usePincodeCart();
  const [selectedPackIdx, setSelectedPackIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [frequency, setFrequency] = useState<DeliveryFrequency>(() =>
    product &&
    (product.category === "Ghee & Butter" || product.category === "Paneer")
      ? "One-Time Order"
      : "Daily"
  );
  const [justAdded, setJustAdded] = useState(false);

  if (!product) return null;

  const selectedPack =
    product.packSizes[selectedPackIdx] ?? product.packSizes[0];
  const subtotal = selectedPack.price * quantity;

  const handleAdd = () => {
    addToCart({
      productId: product.id,
      productName: product.name,
      category: product.category,
      packLabel: selectedPack.label,
      unitPrice: selectedPack.price,
      quantity,
      frequency,
      illustrationType: product.illustrationType,
      imageUrl: product.imageUrl,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
    >
      <div className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-farm/20 bg-white p-5 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="sticky top-0 z-10 float-right flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-background text-foreground transition hover:bg-cream sm:h-10 sm:w-10"
        >
          <X className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
        </button>

        <div className="grid gap-5 md:grid-cols-12 md:gap-6">
          {/* Left Visual & Highlights */}
          <div className="md:col-span-5">
            <div className="relative flex items-center justify-center rounded-2xl bg-cream/80 py-5 sm:py-8">
              <ProductIllustration
                type={product.illustrationType}
                imageUrl={product.imageUrl}
                alt={product.name}
                className="h-32 w-32 sm:h-40 sm:w-40"
              />
              {product.badge && (
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-ghee-soft px-2.5 py-1 text-[11px] font-bold text-amber-800">
                  <Sparkles className="h-3 w-3 text-ghee" />
                  {product.badge}
                </span>
              )}
            </div>

            <div className="mt-4 space-y-2 rounded-2xl border border-farm/15 bg-farm-soft/60 p-3.5 text-xs text-farm-dark">
              {product.nutritionNote && (
                <div className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-farm" />
                  <span>{product.nutritionNote}</span>
                </div>
              )}
              {product.shelfLife && (
                <div className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-farm" />
                  <span>{product.shelfLife}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Full Details, Measurements & Cost */}
          <div className="md:col-span-7">
            <span className="inline-flex rounded-full bg-farm-soft px-3 py-1 text-xs font-bold text-farm-dark">
              {product.category}
            </span>

            <h2
              id="product-detail-title"
              className="mt-2 font-serif text-2xl font-bold text-foreground sm:text-3xl"
            >
              {product.name}
            </h2>
            <p className="mt-1 text-xs font-semibold text-farm-light">
              {product.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-muted">
              {product.description}
            </p>

            {/* Highlights */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {product.highlights.map((h) => (
                <span
                  key={h}
                  className="rounded-lg border border-farm/15 bg-background px-2.5 py-1 text-xs font-medium text-farm-dark"
                >
                  ✓ {h}
                </span>
              ))}
            </div>

            {/* All Measurements & Costs Table */}
            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-muted">
                Available Measurements &amp; Cost
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {product.packSizes.map((pack, idx) => {
                  const active = idx === selectedPackIdx;
                  return (
                    <button
                      key={pack.label}
                      type="button"
                      onClick={() => setSelectedPackIdx(idx)}
                      className={`flex flex-col items-start rounded-2xl border p-3 text-left transition ${
                        active
                          ? "border-farm bg-farm-soft ring-2 ring-farm/25"
                          : "border-stone-200 bg-background hover:border-farm/40"
                      }`}
                    >
                      <span className="text-xs font-semibold text-slate-muted">
                        {pack.label}
                      </span>
                      <span className="mt-0.5 text-lg font-extrabold text-farm-dark">
                        ₹{pack.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Frequency */}
            <div className="mt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-muted">
                Delivery Frequency
              </p>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {DELIVERY_FREQUENCIES.map((freq) => {
                  const active = frequency === freq;
                  return (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => setFrequency(freq)}
                      className={`min-h-[38px] rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                        active
                          ? "bg-farm text-white"
                          : "border border-stone-200 bg-white text-slate-muted hover:border-farm/40"
                      }`}
                    >
                      {freq}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-xl border border-stone-200 bg-background p-0.5">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-white"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-sm font-bold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-white"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-farm px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-farm/20 transition hover:bg-farm-dark"
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added to Selection (₹{subtotal})
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    Add to Selection • ₹{subtotal}
                  </>
                )}
              </button>
            </div>

            <div className="mt-3">
              <Link
                href={`/contact?product=${encodeURIComponent(product.name)}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-farm hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Need bulk or custom inquiry? Contact Us via WhatsApp
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
