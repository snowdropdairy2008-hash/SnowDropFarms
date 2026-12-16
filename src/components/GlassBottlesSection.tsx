"use client";

import React from "react";
import { Reveal } from "@/components/Reveal";

type BadgeGlyph = "drop" | "hygiene" | "fresh" | "recycle";

function GlassBottleCircleIcon({ badge }: { badge: BadgeGlyph }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-5 w-5 text-white"
    >
      {/* Bottle silhouette */}
      <path
        d="M9.5 3.5h5v2l-0.8 1.2 1.8 2.8v10a1.5 1.5 0 0 1-1.5 1.5h-4a1.5 1.5 0 0 1-1.5-1.5v-10l1.8-2.8L9.5 5.5v-2z"
        fill="currentColor"
      />
      {/* Inner cutout glyph representing each benefit */}
      {badge === "drop" && (
        <path
          d="M12 11.2c1.2 1.5 1.8 2.6 1.8 3.6a1.8 1.8 0 0 1-3.6 0c0-1 .6-2.1 1.8-3.6z"
          fill="#2e854c"
        />
      )}
      {badge === "hygiene" && (
        <path
          d="M12 11.5v4.5M9.8 13.8h4.4"
          stroke="#2e854c"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
      {badge === "fresh" && (
        <path
          d="M10.2 14.8c0-1.6 1.4-2.8 3.4-2.8 0 1.8-1.1 3.1-2.8 3.1-.2 0-.4-.1-.6-.3z"
          fill="#2e854c"
        />
      )}
      {badge === "recycle" && (
        <circle
          cx="12"
          cy="14"
          r="2"
          stroke="#2e854c"
          strokeWidth="1.6"
          strokeDasharray="3 1.2"
        />
      )}
    </svg>
  );
}

const GLASS_BENEFITS: {
  id: string;
  title: string;
  description: string;
  badge: BadgeGlyph;
}[] = [
  {
    id: "purity",
    title: "Purity Without Contamination",
    description:
      "Glass is non-reactive and does not release chemicals into milk. Unlike plastic, it preserves the natural taste, aroma, and nutritional quality of fresh dairy.",
    badge: "drop",
  },
  {
    id: "hygiene",
    title: "Better Hygiene",
    description:
      "Glass bottles can be thoroughly cleaned and sterilized before every use. This helps maintain high hygiene standards and ensures the milk remains safe and pure.",
    badge: "hygiene",
  },
  {
    id: "freshness",
    title: "Freshness Preserved",
    description:
      "Glass helps keep milk naturally fresh and maintains its original flavor without affecting its quality.",
    badge: "fresh",
  },
  {
    id: "eco",
    title: "Eco-Friendly and Reusable",
    description:
      "Glass bottles are reusable and environmentally friendly. By choosing glass packaging, we reduce plastic waste and contribute to a cleaner environment.",
    badge: "recycle",
  },
];

export function GlassBottlesSection() {
  return (
    <section className="border-t border-stone-100 bg-white py-14 sm:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <Reveal className="lg:col-span-6">
          <h2 className="text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-[2rem]">
            Why We Deliver Milk in Glass Bottles?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-muted sm:text-[15px]">
            At Hyderabad Delight Dairy, the way milk reaches your home is just
            as important as the milk itself. That is why we choose to deliver
            our fresh dairy in glass bottles.
          </p>

          <ul className="mt-6 space-y-4">
            {GLASS_BENEFITS.map((item) => (
              <li key={item.id} className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2e854c] shadow-2xs">
                  <GlassBottleCircleIcon badge={item.badge} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground sm:text-[15px]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-muted sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-xs leading-relaxed text-slate-muted sm:text-sm">
            By delivering milk in glass bottles, Hyderabad Delight Dairy stays
            true to its promise of purity, sustainability, and traditional dairy
            goodness.
          </p>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/glass-bottles-showcase.jpg"
            alt="Hyderabad Delight Dairy A2 Milk 1L and 500ml Glass Bottles on pasture"
            className="mx-auto h-auto w-full max-w-[430px] rounded-2xl object-cover shadow-md sm:max-w-[460px]"
          />
        </Reveal>
      </div>
    </section>
  );
}
