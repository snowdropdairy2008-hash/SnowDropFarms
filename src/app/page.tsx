"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Snowflake,
  Sunrise,
} from "lucide-react";
import { DairyProduct, HomeBannerItem } from "@/data/dairyConfig";
import { usePincodeCart } from "@/context/PincodeCartContext";
import { ProductIllustration } from "@/components/ProductIllustration";
import { ProductDetailsModal } from "@/components/ProductDetailsModal";
import { Reveal } from "@/components/Reveal";

function HeroBannerCarousel({
  banners,
  verifiedLocation,
  onOpenPincode,
}: {
  banners: HomeBannerItem[];
  verifiedLocation: { areaName: string; pincode: string } | null;
  onOpenPincode: () => void;
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const pointerStartX = useRef<number | null>(null);

  const safeIdx = slideIdx < banners.length ? slideIdx : 0;

  // Automatically scroll to the next banner every 5 seconds (and reset timer on manual change)
  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setTimeout(() => {
      setSlideIdx((safeIdx + 1) % banners.length);
    }, 5000);
    return () => clearTimeout(timer);
  }, [banners.length, safeIdx]);

  const handleSwipeEnd = (endX: number) => {
    if (pointerStartX.current === null || banners.length <= 1) return;
    const delta = endX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) {
      setSlideIdx((safeIdx + 1) % banners.length);
    } else {
      setSlideIdx((safeIdx - 1 + banners.length) % banners.length);
    }
  };

  if (banners.length === 0) return null;

  return (
    <div
      className="relative"
      onTouchStart={(e) => {
        pointerStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const x = e.changedTouches[0]?.clientX;
        if (typeof x === "number") handleSwipeEnd(x);
      }}
      onMouseDown={(e) => {
        pointerStartX.current = e.clientX;
      }}
      onMouseUp={(e) => {
        handleSwipeEnd(e.clientX);
      }}
    >
      <div className="overflow-hidden">
        <div
          className="flex items-center transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${safeIdx * 100}%)` }}
        >
          {banners.map((item) => (
            <div key={item.id} className="w-full shrink-0">
              {item.type === "text" ? (
                <div className="grid items-center gap-6 sm:gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-farm/20 bg-white px-2.5 py-1 text-[11px] font-bold text-farm-dark shadow-2xs sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-xs">
                      <Droplets className="h-3 w-3 shrink-0 text-farm sm:h-3.5 sm:w-3.5" />
                      <span className="truncate">{item.badgeText}</span>
                    </div>

                    <h1 className="mt-2.5 font-serif text-[24px] font-medium leading-[1.14] tracking-tight text-foreground sm:mt-4 sm:text-4xl lg:text-[2.85rem]">
                      {item.headline}{" "}
                      <span className="italic text-farm">
                        {item.highlightedHeadline}
                      </span>
                    </h1>

                    <p className="mt-2 max-w-xl text-xs leading-relaxed text-slate-muted sm:mt-3.5 sm:text-[15px]">
                      {item.subtitle}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                      <Link
                        href="/products"
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-farm px-3 py-2 text-xs font-semibold text-white shadow-md shadow-farm/20 transition hover:bg-farm-dark sm:min-h-[48px] sm:gap-2 sm:rounded-2xl sm:px-6 sm:py-3 sm:text-sm sm:shadow-lg"
                      >
                        <span className="truncate">{item.ctaText}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                      </Link>

                      <button
                        type="button"
                        onClick={onOpenPincode}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-farm/25 bg-white px-3 py-2 text-xs font-semibold text-farm-dark shadow-2xs transition hover:bg-farm-soft sm:min-h-[48px] sm:gap-2 sm:rounded-2xl sm:px-5 sm:py-3 sm:text-sm"
                      >
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-farm sm:h-4 sm:w-4" />
                        <span className="truncate">
                          {verifiedLocation
                            ? `${verifiedLocation.areaName} (${verifiedLocation.pincode})`
                            : "Check Pincode"}
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="hidden justify-center lg:col-span-5 lg:flex lg:justify-end">
                    <div className="flex w-full max-w-sm flex-col items-center rounded-3xl border border-farm/15 bg-white p-6 text-center shadow-xl shadow-farm/10 sm:p-8">
                      <div className="relative h-40 w-48 sm:h-60 sm:w-68">
                        <Image
                          src="/brand-logo.png"
                          alt="Snow Drop Farms Logo"
                          fill
                          sizes="272px"
                          unoptimized
                          className="object-contain"
                          priority
                        />
                      </div>
                      <p className="mt-3 font-serif text-xl font-semibold text-farm-dark">
                        Snow Drop Farms
                      </p>
                      <p className="mt-1 text-xs font-medium text-slate-muted">
                        Pure • Unprocessed • Farm-Fresh Daily
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-farm/15 bg-white shadow-xl shadow-farm/10 sm:rounded-3xl">
                  {item.linkHref ? (
                    <Link href={item.linkHref} className="block">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imageUrl}
                        alt={item.altText || "Snow Drop Farms Banner"}
                        draggable={false}
                        className="aspect-video w-full bg-white object-contain"
                      />
                    </Link>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.imageUrl}
                      alt={item.altText || "Snow Drop Farms Banner"}
                      draggable={false}
                      className="aspect-video w-full bg-white object-contain"
                    />
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Carousel Dots when > 1 Banner */}
      {banners.length > 1 && (
        <div className="mt-4 flex items-center justify-center gap-2 sm:mt-6">
          {banners.map((b, i) => (
            <button
              key={b.id}
              type="button"
              aria-label={`Show banner ${i + 1}`}
              onClick={() => setSlideIdx(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === safeIdx
                  ? "w-7 bg-farm"
                  : "w-2.5 bg-farm/25 hover:bg-farm/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  const { isHydrated, store, verifiedLocation, openPincodePopup } =
    usePincodeCart();
  const [activeProduct, setActiveProduct] = useState<DairyProduct | null>(null);

  // Pick a clean 4-product glimpse (1 representative per category where available)
  const featuredProducts = useMemo(() => {
    const seenCategories = new Set<string>();
    const picks: DairyProduct[] = [];
    for (const prod of store.products) {
      if (!seenCategories.has(prod.category)) {
        seenCategories.add(prod.category);
        picks.push(prod);
      }
      if (picks.length === 4) break;
    }
    if (picks.length < 4) {
      for (const prod of store.products) {
        if (!picks.some((p) => p.id === prod.id)) {
          picks.push(prod);
        }
        if (picks.length === 4) break;
      }
    }
    return picks;
  }, [store.products]);

  return (
    <div className="pb-16">
      {/* 1. Home Hero Banner Carousel (Text & Image Banners Rotate Independently) */}
      <section className="bg-pasture-hero border-b border-farm/10">
        <Reveal className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <HeroBannerCarousel
            banners={store.banners}
            verifiedLocation={verifiedLocation}
            onOpenPincode={openPincodePopup}
          />
        </Reveal>
      </section>

      {/* 2. Concise Glimpse of Our Dairy Farm (Links to /about) */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-farm/15 bg-cream/65 p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-wider text-farm">
              Our Farm Promise
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-foreground sm:text-[1.85rem]">
              From 4 AM Milking to <span className="italic text-farm">Your Doorstep</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-muted">
              Single-origin, hormone-free dairy chilled to 4°C and checked daily
              for purity before morning dispatch.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-farm-dark shadow-2xs">
              <Sunrise className="h-4 w-4 text-ghee" />4 AM Fresh Harvest
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-farm-dark shadow-2xs">
              <Snowflake className="h-4 w-4 text-farm" />
              4°C Cold-Chain
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-farm-dark shadow-2xs">
              <ShieldCheck className="h-4 w-4 text-farm" />
              100% Unadulterated
            </span>
            <Link
              href="/about"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-farm px-4 py-2 text-xs font-bold text-white transition hover:bg-farm-dark"
            >
              About Our Farm
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          </div>
        </Reveal>
      </section>

      {/* 3. Featured Products Glimpse (4 clean cards, full catalog on /products) */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-farm">
              Morning Essentials
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-foreground sm:text-[1.85rem]">
              A Glimpse of <span className="italic text-farm">Our Dairy</span>
            </h2>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-farm hover:text-farm-dark hover:underline"
          >
            Browse All {isHydrated ? store.products.length : ""} Products &amp;
            Measurements
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, idx) => {
            const minPrice = Math.min(
              ...product.packSizes.map((pk) => pk.price)
            );
            const firstPack = product.packSizes[0]?.label ?? "";
            return (
              <Reveal key={product.id} delay={idx * 80} className="h-full">
                <button
                  type="button"
                  onClick={() => setActiveProduct(product)}
                  className="group flex h-full w-full flex-col items-start rounded-3xl border border-stone-200/80 bg-white p-5 text-left shadow-2xs transition hover:-translate-y-0.5 hover:border-farm/35 hover:shadow-lg hover:shadow-farm/10"
                >
                <div className="flex w-full items-center justify-center rounded-2xl bg-cream/75 py-5">
                  <ProductIllustration
                    type={product.illustrationType}
                    imageUrl={product.imageUrl}
                    alt={product.name}
                    className="h-28 w-28 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <span className="mt-4 rounded-full bg-farm-soft px-2.5 py-0.5 text-[11px] font-bold text-farm-dark">
                  {product.category}
                </span>

                <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-foreground group-hover:text-farm">
                  {product.name}
                </h3>

                <div className="mt-auto flex w-full items-center justify-between pt-3">
                  <span className="text-sm font-extrabold text-farm">
                    From ₹{minPrice}{" "}
                    <span className="text-xs font-normal text-slate-muted">
                      / {firstPack}
                    </span>
                  </span>
                  <span className="text-xs font-semibold text-farm-light group-hover:underline">
                    Details →
                  </span>
                </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120} className="mt-8 text-center">
          <Link
            href="/products"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-farm px-7 py-3 text-sm font-semibold text-white shadow-md shadow-farm/20 transition hover:bg-farm-dark"
          >
            Browse All Products &amp; Pricing
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>

      {/* 4. Compact Contact Glimpse (Links to /contact) */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-stone-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-serif text-2xl font-medium text-foreground">
              Want Daily Morning Delivery or{" "}
              <span className="italic text-farm">Bulk Orders?</span>
            </h2>
            <p className="mt-1 text-sm text-slate-muted">
              Share your address and product requirements directly via WhatsApp,
              or view our Hyderabad hub map.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-2xl border border-farm bg-farm-soft px-5 py-2.5 text-sm font-bold text-farm-dark transition hover:bg-farm hover:text-white"
          >
            <MessageCircle className="h-4 w-4" />
            Contact Us &amp; Order
          </Link>
          </div>
        </Reveal>
      </section>

      {/* Quick Product Details Modal when clicking a featured card */}
      <ProductDetailsModal
        key={activeProduct?.id ?? "none"}
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </div>
  );
}
