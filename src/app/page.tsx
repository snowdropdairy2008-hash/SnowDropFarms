"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  MapPin,
  MessageCircle,
} from "lucide-react";
import {
  DEFAULT_STORE_DATA,
  DairyProduct,
  HomeBannerItem,
} from "@/data/dairyConfig";
import { usePincodeCart } from "@/context/PincodeCartContext";
import { ProductIllustration } from "@/components/ProductIllustration";
import { Reveal } from "@/components/Reveal";
import { BelieveSection } from "@/components/BelieveSection";
import { WhyUsSection } from "@/components/WhyUsSection";
import { GlassBottlesSection } from "@/components/GlassBottlesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import {
  SignatureHighlightItem,
  SignatureOrderModal,
} from "@/components/SignatureOrderModal";

const emptySubscribe = () => () => {};

function HeroBannerCarousel({
  banners,
  verifiedLocation,
  onOpenPincode,
}: {
  banners: HomeBannerItem[];
  verifiedLocation: { areaName: string; pincode: string } | null;
  onOpenPincode: () => void;
}) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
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
      {/* Torn-paper edge seamlessly extending the cream header onto the top of the banner */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1004 28"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -top-px z-10 h-4 w-full sm:h-6"
      >
        <defs>
          <linearGradient id="navbar-torn-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#eae9e3" />
            <stop offset="50%" stopColor="#f4f3ed" />
            <stop offset="100%" stopColor="#eae9e3" />
          </linearGradient>
        </defs>
        <path
          fill="url(#navbar-torn-gradient)"
          d="M0 0 H1004 V8.8 L1000 8.8 L992 12.0 L984 15.2 L976 13.6 L968 13.6 L960 13.6 L952 15.2 L944 15.2 L936 12.0 L928 12.0 L920 15.2 L912 15.2 L904 15.2 L896 20.0 L888 20.0 L880 18.4 L872 18.4 L864 21.6 L856 21.6 L848 20.0 L840 21.6 L832 21.6 L824 20.0 L816 21.6 L808 18.4 L800 18.4 L792 20.0 L784 20.0 L776 20.0 L768 16.8 L760 18.4 L752 16.8 L744 16.8 L736 18.4 L728 20.0 L720 20.0 L712 18.4 L704 16.8 L696 16.8 L688 16.8 L680 13.6 L672 15.2 L664 10.4 L656 10.4 L648 12.0 L640 13.6 L632 13.6 L624 12.0 L616 15.2 L608 20.0 L600 20.0 L592 18.4 L584 18.4 L576 18.4 L568 18.4 L560 15.2 L552 18.4 L544 15.2 L536 18.4 L528 18.4 L520 16.8 L512 15.2 L504 18.4 L496 15.2 L488 15.2 L480 15.2 L472 13.6 L464 13.6 L456 12.0 L448 13.6 L440 15.2 L432 13.6 L424 13.6 L416 13.6 L408 12.0 L400 13.6 L392 10.4 L384 5.6 L376 8.8 L368 4.0 L360 5.6 L352 4.0 L344 4.0 L336 4.0 L328 5.6 L320 5.6 L312 10.4 L304 10.4 L296 8.8 L288 8.8 L280 10.4 L272 7.2 L264 5.6 L256 10.4 L248 13.6 L240 12.0 L232 10.4 L224 8.8 L216 10.4 L208 4.0 L200 5.6 L192 12.0 L184 12.0 L176 12.0 L168 18.4 L160 16.8 L152 16.8 L144 20.0 L136 21.6 L128 21.6 L120 20.0 L112 16.8 L104 15.2 L96 18.4 L88 21.6 L80 21.6 L72 20.0 L64 20.0 L56 18.4 L48 15.2 L40 12.0 L32 13.6 L24 13.6 L16 13.6 L8 13.6 L0 12.0 Z"
        />
      </svg>

      <div className="overflow-hidden">
        <div
          className="flex items-start transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${safeIdx * 100}%)` }}
        >
          {banners.map((item) => (
            <div key={item.id} className="w-full shrink-0">
              {item.type === "text" ? (
                <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 pt-8 pb-6 sm:gap-10 sm:px-6 sm:pt-12 sm:pb-10 lg:grid-cols-12 lg:px-8">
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
                          {mounted && verifiedLocation
                            ? `${verifiedLocation.areaName} (${verifiedLocation.pincode})`
                            : "Check Pincode"}
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="hidden justify-center lg:col-span-5 lg:flex lg:justify-end">
                    <div className="flex w-full max-w-sm flex-col items-center rounded-3xl border border-farm/15 bg-white p-6 text-center shadow-xl shadow-farm/10 sm:p-8">
                      <div className="relative h-40 w-56 sm:h-52 sm:w-72">
                        <Image
                          src="/brand-logo.png"
                          alt="Hyderabad Delight Logo"
                          fill
                          sizes="288px"
                          unoptimized
                          className="object-contain"
                          priority
                        />
                      </div>
                      <p className="mt-3 font-serif text-xl font-semibold text-farm-dark">
                        Hyderabad Delight
                      </p>
                      <p className="mt-1 text-xs font-medium text-slate-muted">
                        Pure • Unprocessed • Farm-Fresh Daily
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="w-full overflow-hidden bg-white">
                  {(() => {
                    const img = (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.imageUrl}
                        alt={item.altText || "Hyderabad Delight Banner"}
                        draggable={false}
                        className="block h-auto w-full"
                      />
                    );
                    return item.linkHref ? (
                      <Link href={item.linkHref} className="block w-full">
                        {img}
                      </Link>
                    ) : (
                      img
                    );
                  })()}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Carousel Dots when > 1 Banner */}
      {banners.length > 1 && (
        <div className="flex items-center justify-center gap-2 py-2.5 sm:py-3">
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

function toOrderHighlight(product: DairyProduct): SignatureHighlightItem {
  return {
    id: product.id,
    title: product.name,
    subtitle: product.badge ?? "",
    imageUrl: product.imageUrl,
    illustrationType: product.illustrationType,
    productId: product.id,
    defaultPacks: product.packSizes,
    defaultFrequency:
      product.category === "Ghee & Butter" || product.category === "Paneer"
        ? "One-Time Order"
        : "Daily",
  };
}

export default function HomePage() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { store, verifiedLocation, openPincodePopup } =
    usePincodeCart();
  const [selectedHighlight, setSelectedHighlight] =
    useState<SignatureHighlightItem | null>(null);

  const showcaseProducts = mounted
    ? store.products
    : DEFAULT_STORE_DATA.products;

  const gridColsClass =
    showcaseProducts.length === 5
      ? "lg:grid-cols-5"
      : showcaseProducts.length === 3
      ? "lg:grid-cols-3"
      : showcaseProducts.length <= 2
      ? "mx-auto max-w-3xl lg:grid-cols-2"
      : "lg:grid-cols-4";

  return (
    <div className="pb-16">
      {/* 1. Home Hero Banner Carousel (Text & Image Banners Rotate Independently) */}
      <section className="bg-pasture-hero border-b border-farm/10">
        <Reveal className="w-full">
          <HeroBannerCarousel
            banners={store.banners}
            verifiedLocation={verifiedLocation}
            onOpenPincode={openPincodePopup}
          />
        </Reveal>
      </section>

      {/* 2. Products Showcase Section (Dynamic from Admin / Store) */}
      <section className="relative pt-6 pb-10 sm:pt-8 sm:pb-12">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-14 bottom-0 bg-[#278455] sm:top-16"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${gridColsClass}`}>
            {showcaseProducts.map((product, idx) => (
              <Reveal key={product.id} delay={(idx % 5) * 70} className="h-full">
                <div className="flex h-full flex-col items-center overflow-hidden rounded-[20px] bg-[#ebe9da] pb-6 text-center shadow-md transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="flex aspect-square w-full items-center justify-center overflow-hidden bg-[#ebe9da] p-3">
                    {product.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <ProductIllustration
                        type={product.illustrationType}
                        alt={product.name}
                        className="h-32 w-32"
                      />
                    )}
                  </div>
                  <h3 className="mt-1 px-3 text-lg font-semibold leading-snug tracking-tight text-[#25744a]">
                    {product.name}
                  </h3>
                  <p className="mt-0.5 min-h-[18px] px-3 text-xs font-medium text-[#25744a]/85">
                    {product.category}
                  </p>
                  <div className="mt-auto pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedHighlight(toOrderHighlight(product))}
                      className="inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-full bg-[#357c54] px-7 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-[#276642]"
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SignatureOrderModal
        item={selectedHighlight}
        onClose={() => setSelectedHighlight(null)}
      />

      {/* 3. About Us Showcase Section */}
      <section className="relative overflow-hidden bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <Reveal className="lg:col-span-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/about-showcase.png"
              alt="Hyderabad Delight Dairy Farm, A2 Milk and Bilona Ghee"
              className="mx-auto h-auto w-full max-w-[380px] object-contain sm:max-w-[420px]"
            />
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#4a7ba7]">About Us</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-[1.95rem]">
              Rooted in Hyderabad. Delivered with Purity.
            </h2>
            <p className="mt-2.5 text-base font-semibold leading-snug text-[#467eae] sm:text-lg">
              Hyderabad Delight was born from a simple belief — dairy should be
              pure, honest, and true to its origin.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-muted sm:text-[15px]">
              The name Hyderabad Delight represents the rich land of Telangana
              and Hyderabad — a region known for its heritage, resilience, and
              deep-rooted traditions. Inspired by this legacy, we set out to
              bring back the authenticity of farm-fresh dairy, just the way it
              was meant to be.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-muted sm:text-[15px]">
              At Hyderabad Delight, we source our A2 milk directly from our
              farms, ensuring complete control over quality and hygiene. Our milk
              is never diluted, never processed unnecessarily, and never treated
              with preservatives or hormones. From fresh A2 milk to thick,
              naturally set curd and traditionally prepared cow and buffalo
              ghee, every product reflects our commitment to purity.
            </p>
            <p className="mt-4 text-sm font-bold text-foreground">
              FSSAI: 13626010000316
            </p>
            <Link
              href="/about"
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#357c54] px-8 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#276642]"
            >
              Know More
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 4. We Believe In Section */}
      <BelieveSection />

      {/* 5. Why Hyderabad Delight Section */}
      <WhyUsSection />

      {/* 6. Why We Deliver Milk in Glass Bottles Section */}
      <GlassBottlesSection />

      {/* 7. Customer Testimonials Section */}
      <TestimonialsSection />

      {/* 8. Compact Contact Glimpse (Links to /contact) */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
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
    </div>
  );
}
