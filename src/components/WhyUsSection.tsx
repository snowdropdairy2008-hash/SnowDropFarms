"use client";

import React from "react";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

function FarmSourcingIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-5 w-5 text-white"
    >
      <path
        d="M3 10.5L12 4l9 6.5v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 20.5v-5.5a3.5 3.5 0 0 1 7 0v5.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="10" r="1.4" fill="currentColor" />
    </svg>
  );
}

function Pure100Icon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-5 w-5 text-white"
    >
      <path
        d="M12 3.5c3.5 0 6.5 2.5 6.5 6.2 0 1.2-.4 2.3-1 3.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M10.5 7.5c2.2-1.8 5-1.8 5.5 1.2.4 2.4-1.8 4.4-4.3 3.6-1.8-.6-2.5-3.2-1.2-4.8z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <rect
        x="4"
        y="13.5"
        width="16"
        height="6.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M7.2 15.2v3.1M10.8 15.2v3.1M10.8 15.2h1.6v3.1h-1.6M14.7 15.2h1.6v3.1h-1.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EthicalDairyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-5 w-5 text-white"
    >
      <path
        d="M4 14.5c0-1.6 1.3-2.8 3-2.8h5.5c1.5 0 2.5.9 2.5 2.3v5h-1.8v-3H6.5v3H4.8v-3.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.2 11.8l-1-1.5M14 11.7l1.3-1.4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M16.5 4.5h3.5v2.2l1.2 1.8v10.5h-4.7V8.5l1.2-1.8V4.5z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GlassPackagingIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-5 w-5 text-white"
    >
      <path
        d="M7 4h5v2l-0.8 1.2 1.8 2.8v9.5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V10l1.8-2.8L7 6V4z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M7 11.5h5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M14.5 11h5l-0.7 9a1 1 0 0 1-1 .8h-1.6a1 1 0 0 1-1-.8l-.7-9z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TraditionalExpertiseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-5 w-5 text-white"
    >
      <path
        d="M7 14c0-2 2.2-3.5 5-3.5s5 1.5 5 3.5v2.5c0 2.2-2.2 4-5 4s-5-1.8-5-4V14z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M12 3.5v11.5M9.5 6h5M8 4.5v15M16 4.5v15"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

const DIFFERENTIATORS = [
  {
    id: "direct-sourcing",
    title: "Direct Farm Sourcing",
    description: "Complete control over quality from origin to delivery.",
    icon: FarmSourcingIcon,
  },
  {
    id: "pure-a2",
    title: "100% Pure A2 Dairy",
    description:
      "No water, no preservatives, no hormones, and no unnecessary processing.",
    icon: Pure100Icon,
  },
  {
    id: "ethical-practices",
    title: "Ethical Dairy Practices",
    description:
      "Responsible animal care and sustainable farming methods.",
    icon: EthicalDairyIcon,
  },
  {
    id: "glass-packaging",
    title: "Premium Glass Packaging",
    description:
      "Enhances shelf life while preserving quality and freshness.",
    icon: GlassPackagingIcon,
  },
  {
    id: "traditional-expertise",
    title: "Traditional Expertise",
    description:
      "Curd and ghee prepared using time-tested methods for authentic taste and nutrition.",
    icon: TraditionalExpertiseIcon,
  },
];

export function WhyUsSection() {
  return (
    <section id="why-us" className="bg-white py-14 sm:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <Reveal className="lg:col-span-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/why-us-showcase.png"
            alt="Hyderabad Delight A2 Milk, Curd and Bilona Ghee — Quality is not a claim, it is a commitment"
            className="mx-auto h-auto w-full max-w-[380px] object-contain sm:max-w-[430px]"
          />
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <p className="text-sm font-semibold text-[#4a7ba7]">Why Us</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-[2rem]">
            Why Hyderabad Delight?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-muted sm:text-[15px]">
            At Hyderabad Delight, quality is not a claim, it is a commitment.
            We combine traditional dairy values with modern quality standards
            to deliver products that are pure, consistent, and trustworthy.
            Every step of our process, from farm management to doorstep
            delivery, is designed to maintain integrity and transparency.
          </p>

          <h3 className="mt-5 text-base font-bold text-foreground">
            What Sets Us Apart:
          </h3>

          <ul className="mt-4 space-y-3.5">
            {DIFFERENTIATORS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id} className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#548ec2] shadow-2xs">
                    <Icon />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      {item.title}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-muted sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <Link
            href="/why-hyderabad-delight"
            className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#357c54] px-8 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#276642]"
          >
            Read More
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
