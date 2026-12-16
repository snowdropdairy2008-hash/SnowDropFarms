"use client";

import React from "react";
import { Reveal } from "@/components/Reveal";

function EthicalFarmingIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="h-14 w-14 text-neutral-900"
    >
      {/* Checkmark circle */}
      <circle
        cx="41"
        cy="17"
        r="11"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <path
        d="M36 17.5l3.3 3.3L46.5 13.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Box */}
      <path
        d="M21 25h25v24H21z"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M30 25v8l3.5-2.2L37 33v-8"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Hand cradling box */}
      <path
        d="M12 31h9v17h-9z"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M21 34h8c2.2 0 4 1.6 4 3.6s-1.8 3.4-4 3.4h-4"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M21 47l13 2.5c2 .4 4.1.1 5.8-.9l8.2-4.6c1.5-.8 2.1-2.6 1.3-4.1-.8-1.4-2.5-1.9-4-1.2l-6.3 3"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HygienicSourcingIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="h-14 w-14 text-neutral-900"
    >
      {/* Tall milk bottle in back */}
      <path
        d="M27 10h10v4l-1.5 2.5 3.5 5.5v20H25V22l3.5-5.5L27 14v-4z"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M26.5 10h11"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Cheese wedge on left */}
      <path
        d="M10 38l16-8v19H10V38z"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="43" r="2" fill="currentColor" />
      <circle cx="21.5" cy="38.5" r="1.6" fill="currentColor" />
      {/* Ghee / curd pot on right */}
      <path
        d="M35 28h16c1.5 0 2.5 1 2.5 2.3v1.7H32.5v-1.7c0-1.3 1-2.3 2.5-2.3z"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M34 32h18c2.2 3.2 2.8 7 1.8 11.2-.8 3.2-3 5.8-6.2 5.8H38.4c-3.2 0-5.4-2.6-6.2-5.8-1-4.2-.4-8 1.8-11.2z"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M32.5 38h21"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GlassBottlesIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="h-14 w-14 text-neutral-900"
    >
      {/* Glass milk bottle */}
      <path
        d="M20 11h14v4.5l-1.5 2 4.5 7V50a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 17 50V24.5l4.5-7-1.5-2V11z"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M19 15.5h16"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Cow emblem inside bottle */}
      <rect
        x="21.5"
        y="30"
        width="11"
        height="11"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="24.8" cy="34.5" r="1" fill="currentColor" />
      <circle cx="29.2" cy="34.5" r="1" fill="currentColor" />
      <path
        d="M24 38.2c1.8 1 4.2 1 6 0"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Glass of milk beside bottle */}
      <path
        d="M36 28h14l-1.5 22a2 2 0 0 1-2 1.9h-7a2 2 0 0 1-2-1.9L36 28z"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M36.5 34h13"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function NutritionHeartIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="h-14 w-14 text-neutral-900"
    >
      {/* Heart */}
      <path
        d="M36 37c-7.5-5.6-13.5-10.7-13.5-17.2 0-4.4 3.4-7.8 7.7-7.8 2.5 0 4.8 1.2 5.8 3.2 1-2 3.3-3.2 5.8-3.2 4.3 0 7.7 3.4 7.7 7.8 0 6.5-6 11.6-13.5 17.2z"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Heartbeat pulse */}
      <path
        d="M23.5 23h5.5l2.5-5.5 4 10 3-4.5h9.5"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Open hand */}
      <path
        d="M11 40h8v12h-8z"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M19 41.5h11c2.2 0 4 1.6 4 3.5h6.5c2 0 4.2-.8 6-2l3.8-2.4c1.3-.8 3-.3 3.7 1 .6 1.2.2 2.7-1 3.5l-9.2 6c-1.8 1.2-4 1.8-6.2 1.8H19"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const BELIEF_PILLARS = [
  {
    id: "ethical-farming",
    text: "Ethical and responsible dairy farming",
    icon: EthicalFarmingIcon,
  },
  {
    id: "hygienic-sourcing",
    text: "Hygienic handling and transparent sourcing",
    icon: HygienicSourcingIcon,
  },
  {
    id: "glass-bottles",
    text: "Sustainable packaging through glass bottles",
    icon: GlassBottlesIcon,
  },
  {
    id: "pure-nutrition",
    text: "Delivering nutrition without compromise",
    icon: NutritionHeartIcon,
  },
];

export function BelieveSection() {
  return (
    <section className="relative overflow-hidden bg-[#f8f7f0] py-14 sm:py-16">
      {/* Subtle botanical pasture silhouette along the bottom */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full text-[#8c8870] opacity-[0.11] sm:h-24"
      >
        <defs>
          <pattern
            id="believe-grass-pattern"
            width="160"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            <path
              fill="currentColor"
              d="M0 96V76c8-18 12-38 10-58 6 18 6 38 1 58 10-16 18-34 22-54 2 20-3 38-11 54h16c5-20 4-42-3-62 11 16 14 38 9 62h22c8-22 10-44 5-66 10 20 11 42 3 66h26c5-22 2-44-6-64 12 18 17 40 12 64h28c8-18 13-38 11-58 8 18 8 38 0 58h24V96H0z"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#believe-grass-pattern)" />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="text-sm font-semibold text-[#4a7ba7]">Our Belief</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-[2rem]">
            We Believe In
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-5 gap-y-11 sm:grid-cols-2 lg:grid-cols-4">
          {BELIEF_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} delay={idx * 70} className="h-full">
                <div className="relative flex h-full flex-col items-center rounded-2xl bg-white px-6 pb-8 pt-12 text-center shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="absolute -top-7 flex h-14 w-14 items-center justify-center">
                    <Icon />
                  </div>
                  <p className="text-sm font-semibold leading-snug text-foreground sm:text-[15px]">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
