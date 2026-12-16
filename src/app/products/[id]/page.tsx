"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import {
  DELIVERY_FREQUENCIES,
  DeliveryFrequency,
} from "@/data/dairyConfig";
import { usePincodeCart } from "@/context/PincodeCartContext";
import { ProductIllustration } from "@/components/ProductIllustration";
import { Reveal } from "@/components/Reveal";

function ProductDetailSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="animate-pulse space-y-6">
        <div className="h-6 w-40 rounded-lg bg-cream" />
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="h-80 rounded-3xl bg-cream lg:col-span-5" />
          <div className="h-96 rounded-3xl bg-white lg:col-span-7" />
        </div>
      </div>
    </div>
  );
}

function ProductDetailContent() {
  const params = useParams<{ id: string }>();
  const productId = useMemo(() => {
    const raw = params?.id ?? "";
    try {
      return decodeURIComponent(raw);
    } catch {
      return raw;
    }
  }, [params?.id]);

  const {
    isHydrated,
    store,
    addToCart,
    totalItems,
    verifiedLocation,
    openPincodePopup,
  } = usePincodeCart();

  const product = useMemo(
    () => store.products.find((p) => p.id === productId) ?? null,
    [store.products, productId]
  );

  const relatedProducts = useMemo(
    () =>
      store.products
        .filter((p) => p.id !== productId)
        .slice(0, 3),
    [store.products, productId]
  );

  const [selectedPackIdx, setSelectedPackIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [frequencyOverride, setFrequencyOverride] =
    useState<DeliveryFrequency | null>(null);
  const [justAdded, setJustAdded] = useState(false);

  if (!isHydrated) {
    return <ProductDetailSkeleton />;
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-stone-200 bg-white p-10 shadow-xs">
          <h1 className="font-serif text-3xl font-medium text-foreground">
            Product Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-muted">
            This dairy item may have been removed or renamed in the catalog.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-farm px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-farm-dark"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Products
          </Link>
        </div>
      </div>
    );
  }

  const defaultFrequency: DeliveryFrequency =
    product.category === "Ghee & Butter" || product.category === "Paneer"
      ? "One-Time Order"
      : "Daily";
  const frequency = frequencyOverride ?? defaultFrequency;

  const safePackIdx =
    selectedPackIdx < product.packSizes.length ? selectedPackIdx : 0;
  const selectedPack = product.packSizes[safePackIdx] ??
    product.packSizes[0] ?? { label: "Standard", price: 0 };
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
      setTimeout(() => setJustAdded(false), 1800);
    }
  };

  return (
    <div className="pb-24">
      {/* Top Breadcrumb Bar */}
      <section className="border-b border-farm/10 bg-cream/45">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-farm transition hover:text-farm-dark hover:underline sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Products
          </Link>

          <div className="flex items-center gap-2">
            {verifiedLocation ? (
              <button
                type="button"
                onClick={openPincodePopup}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-farm/20 bg-white px-3 py-1 text-xs font-semibold text-farm-dark shadow-2xs"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-farm" />
                <span>
                  {verifiedLocation.areaName} ({verifiedLocation.pincode})
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={openPincodePopup}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-farm/20 bg-white px-3 py-1 text-xs font-semibold text-farm-dark shadow-2xs transition hover:bg-farm-soft"
              >
                <MapPin className="h-3.5 w-3.5 text-farm" />
                <span>Check Pincode</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Product Showcase */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        <Reveal>
          <div className="grid gap-8 rounded-3xl border border-farm/15 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Image / Illustration + Purity Notes */}
            <div className="lg:col-span-5">
              <div
                className={`relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-3xl ${
                  product.imageUrl ? "bg-cream/40" : "bg-cream/80 p-8"
                }`}
              >
                <ProductIllustration
                  type={product.illustrationType}
                  imageUrl={product.imageUrl}
                  alt={product.name}
                  className={
                    product.imageUrl
                      ? "h-full w-full"
                      : "h-52 w-52 sm:h-64 sm:w-64"
                  }
                />
                {product.badge && (
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-ghee-soft px-3 py-1 text-xs font-bold text-amber-800">
                    <Sparkles className="h-3.5 w-3.5 text-ghee" />
                    {product.badge}
                  </span>
                )}
              </div>

              {(product.nutritionNote || product.shelfLife) && (
                <div className="mt-4 space-y-2.5 rounded-2xl border border-farm/15 bg-farm-soft/60 p-4 text-xs text-farm-dark sm:text-sm">
                  {product.nutritionNote && (
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-farm" />
                      <span>{product.nutritionNote}</span>
                    </div>
                  )}
                  {product.shelfLife && (
                    <div className="flex items-start gap-2.5">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-farm" />
                      <span>{product.shelfLife}</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Product Details, Measurements & Order Controls */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <span className="inline-flex rounded-full bg-farm-soft px-3 py-1 text-xs font-bold text-farm-dark">
                  {product.category}
                </span>

                <h1 className="mt-3 font-serif text-3xl font-medium text-foreground sm:text-4xl">
                  {product.name}
                </h1>
                <p className="mt-1.5 text-sm font-semibold text-farm-light">
                  {product.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-muted sm:text-[15px]">
                  {product.description}
                </p>

                {/* Highlights */}
                {product.highlights.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {product.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-xl border border-farm/15 bg-background px-3 py-1.5 text-xs font-medium text-farm-dark"
                      >
                        ✓ {h}
                      </span>
                    ))}
                  </div>
                )}

                {/* Measurements & Cost */}
                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-muted">
                    Available Measurements &amp; Cost
                  </p>
                  <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {product.packSizes.map((pack, idx) => {
                      const active = idx === safePackIdx;
                      return (
                        <button
                          key={`${pack.label}-${idx}`}
                          type="button"
                          onClick={() => setSelectedPackIdx(idx)}
                          className={`flex flex-col items-start rounded-2xl border p-3.5 text-left transition ${
                            active
                              ? "border-farm bg-farm-soft ring-2 ring-farm/25"
                              : "border-stone-200 bg-background hover:border-farm/40"
                          }`}
                        >
                          <span className="text-xs font-semibold text-slate-muted">
                            {pack.label}
                          </span>
                          <span className="mt-0.5 text-xl font-extrabold text-farm-dark">
                            ₹{pack.price}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Delivery Frequency */}
                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-muted">
                    Delivery Frequency
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {DELIVERY_FREQUENCIES.map((freq) => {
                      const active = frequency === freq;
                      return (
                        <button
                          key={freq}
                          type="button"
                          onClick={() => setFrequencyOverride(freq)}
                          className={`min-h-[40px] rounded-xl px-3 py-2 text-xs font-semibold transition ${
                            active
                              ? "bg-farm text-white shadow-xs"
                              : "border border-stone-200 bg-white text-slate-muted hover:border-farm/40"
                          }`}
                        >
                          {freq}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Quantity & CTA Buttons */}
              <div className="mt-7 border-t border-stone-100 pt-5">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center rounded-xl border border-stone-200 bg-background p-0.5">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-white"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-9 text-center text-sm font-bold">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                      aria-label="Increase quantity"
                      className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-white"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl bg-farm px-6 py-3 text-sm font-semibold text-white shadow-md shadow-farm/20 transition hover:bg-farm-dark"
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

                  {totalItems > 0 && (
                    <Link
                      href="/selection"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border border-farm/25 bg-farm-soft px-5 py-3 text-sm font-bold text-farm-dark transition hover:bg-farm hover:text-white sm:w-auto"
                    >
                      <span>View Selection ({totalItems})</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>

                <div className="mt-4">
                  <Link
                    href={`/contact?product=${encodeURIComponent(product.name)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-farm hover:underline sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Need bulk or custom inquiry? Contact Us via WhatsApp
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-serif text-2xl font-medium text-foreground">
              More From <span className="italic text-farm">Hyderabad Delight</span>
            </h2>
            <Link
              href="/products"
              className="text-xs font-bold text-farm hover:underline sm:text-sm"
            >
              View All →
            </Link>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {relatedProducts.map((item) => {
              const minPrice = Math.min(...item.packSizes.map((p) => p.price));
              const firstPack = item.packSizes[0]?.label ?? "";
              return (
                <Link
                  key={item.id}
                  href={`/products/${encodeURIComponent(item.id)}`}
                  className="group flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs transition hover:-translate-y-0.5 hover:border-farm/35 hover:shadow-md"
                >
                  <div className="flex h-18 w-18 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-cream/75">
                    <ProductIllustration
                      type={item.illustrationType}
                      imageUrl={item.imageUrl}
                      alt={item.name}
                      className={item.imageUrl ? "h-full w-full" : "h-14 w-14"}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-bold text-farm">
                      {item.category}
                    </span>
                    <h3 className="truncate font-serif text-lg font-semibold text-foreground group-hover:text-farm">
                      {item.name}
                    </h3>
                    <p className="text-xs font-bold text-farm-dark">
                      From ₹{minPrice}{" "}
                      <span className="font-normal text-slate-muted">
                        / {firstPack}
                      </span>
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <ProductDetailContent />
    </Suspense>
  );
}
