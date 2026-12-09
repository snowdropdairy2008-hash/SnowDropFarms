"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Eye, Minus, Plus, ShoppingBag, Sparkles } from "lucide-react";
import { DairyProduct, DeliveryFrequency } from "@/data/dairyConfig";
import { usePincodeCart } from "@/context/PincodeCartContext";
import { ProductIllustration } from "./ProductIllustration";
import { DeliveryTypeSelect } from "./DeliveryTypeSelect";

interface ProductCardProps {
  product: DairyProduct;
}

function getDefaultFrequency(category: DairyProduct["category"]): DeliveryFrequency {
  return category === "Ghee & Butter" || category === "Paneer"
    ? "One-Time Order"
    : "Daily";
}

export function ProductCard({ product }: ProductCardProps) {
  const productHref = `/products/${encodeURIComponent(product.id)}`;
  const { addToCart } = usePincodeCart();
  const [selectedPackIdx, setSelectedPackIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [frequency, setFrequency] = useState<DeliveryFrequency>(() =>
    getDefaultFrequency(product.category)
  );
  const [justAdded, setJustAdded] = useState(false);

  const safeIdx =
    selectedPackIdx < product.packSizes.length ? selectedPackIdx : 0;
  const selectedPack = product.packSizes[safeIdx] ?? {
    label: "Standard",
    price: 0,
  };
  const subtotal = selectedPack.price * quantity;

  const handleAdd = () => {
    const added = addToCart({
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
    if (added) {
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1600);
    }
  };

  return (
    <article className="group flex flex-col justify-between rounded-3xl border border-stone-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-farm/30 hover:shadow-xl hover:shadow-farm/10">
      <div>
        {/* Clickable Visual Header */}
        <Link
          href={productHref}
          className={`relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl ${
            product.imageUrl ? "bg-cream/40" : "bg-cream/75 p-6"
          }`}
        >
          <ProductIllustration
            type={product.illustrationType}
            imageUrl={product.imageUrl}
            alt={product.name}
            className={
              product.imageUrl
                ? "h-full w-full transition-transform duration-300 group-hover:scale-105"
                : "h-36 w-36 transition-transform duration-300 group-hover:scale-105"
            }
          />

          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-farm-dark shadow-xs">
            {product.category}
          </span>

          {product.badge && (
            <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-ghee-soft px-2.5 py-1 text-[11px] font-bold text-amber-800">
              <Sparkles className="h-3 w-3 text-ghee" />
              {product.badge}
            </span>
          )}
        </Link>

        {/* Concise Title & Price */}
        <div className="mt-4">
          <div className="flex items-start justify-between gap-2">
            <Link
              href={productHref}
              className="font-serif text-xl font-semibold leading-snug text-foreground transition hover:text-farm"
            >
              {product.name}
            </Link>
            <div className="shrink-0 text-right">
              <span className="text-lg font-bold text-farm">
                ₹{selectedPack.price}
              </span>
              <span className="block text-[11px] font-medium text-slate-muted">
                / {selectedPack.label}
              </span>
            </div>
          </div>

          <p className="mt-1 line-clamp-1 text-xs font-medium text-slate-muted">
            {product.tagline}
          </p>

          <Link
            href={productHref}
            className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-farm hover:text-farm-dark hover:underline"
          >
            <Eye className="h-3.5 w-3.5" />
            View Details &amp; Measurements
          </Link>
        </div>
      </div>

      {/* Clean Measurement, Delivery Type & Add Controls */}
      <div className="mt-4 space-y-3 border-t border-stone-100 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {product.packSizes.map((pack, idx) => {
            const active = idx === safeIdx;
            return (
              <button
                key={`${pack.label}-${idx}`}
                type="button"
                onClick={() => setSelectedPackIdx(idx)}
                className={`min-h-[34px] rounded-xl px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? "bg-farm text-white shadow-xs"
                    : "border border-stone-200 bg-background text-foreground hover:border-farm/40 hover:bg-farm-soft/50"
                }`}
              >
                {pack.label} • ₹{pack.price}
              </button>
            );
          })}
        </div>

        {/* Customer-Selectable Delivery Type */}
        <DeliveryTypeSelect
          value={frequency}
          onChange={setFrequency}
          variant="card"
        />

        <div className="flex items-center gap-2.5">
          <div className="flex items-center rounded-xl border border-stone-200 bg-background p-0.5">
            <button
              type="button"
              aria-label={`Decrease ${product.name} quantity`}
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition hover:bg-white"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-7 text-center text-sm font-bold text-foreground">
              {quantity}
            </span>
            <button
              type="button"
              aria-label={`Increase ${product.name} quantity`}
              onClick={() => setQuantity((q) => Math.min(20, q + 1))}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition hover:bg-white"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-sm transition ${
              justAdded
                ? "bg-farm-light"
                : "bg-farm hover:bg-farm-dark"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" />
                Added (₹{subtotal})
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                Add • ₹{subtotal}
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
