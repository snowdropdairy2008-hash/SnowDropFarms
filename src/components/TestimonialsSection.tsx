"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface TestimonialItem {
  id: string;
  name: string;
  quote: string;
  rating: number;
  avatarUrl?: string;
  initials: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "ananya-reddy",
    name: "Ananya Reddy",
    quote:
      "What I appreciate most is their commitment to purity and hygiene. The glass bottle packaging and the quality of their curd and ghee show real care in how the products are made and delivered.",
    rating: 5,
    avatarUrl: "/testimonials/ananya.jpg",
    initials: "AR",
  },
  {
    id: "rohit-sharma",
    name: "Rohit Sharma",
    quote:
      "We started using Hyderabad Delight A2 Milk a few weeks ago, and the difference is noticeable. The milk is naturally creamy, fresh every morning, and my family loves the taste. It reminds us of the milk we used to get directly from farms.",
    rating: 5,
    avatarUrl: "/testimonials/rohit.jpg",
    initials: "RS",
  },
  {
    id: "lakshmi-narayana",
    name: "Lakshmi Narayana",
    quote:
      "Their pot-set curd and traditional bilona cow ghee taste just like homemade. Morning delivery arrives reliably every day in spotless reusable glass bottles.",
    rating: 5,
    initials: "LN",
  },
  {
    id: "sneha-kulkarni",
    name: "Sneha Kulkarni",
    quote:
      "Switching to Hyderabad Delight glass-bottled A2 milk for our family was the best decision. Zero preservatives, rich natural cream, and prompt doorstep delivery across Jubilee Hills.",
    rating: 5,
    initials: "SK",
  },
];

export function TestimonialsSection() {
  const [startIdx, setStartIdx] = useState(0);

  const handlePrev = () => {
    setStartIdx(
      (prev) => (prev - 2 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setStartIdx((prev) => (prev + 2) % TESTIMONIALS.length);
  };

  const visibleTestimonials = [
    TESTIMONIALS[startIdx % TESTIMONIALS.length],
    TESTIMONIALS[(startIdx + 1) % TESTIMONIALS.length],
  ];

  return (
    <section className="relative overflow-hidden bg-[#f8f7f0] py-14 sm:py-16">
      {/* Subtle barn & pasture sketch watermark at bottom-left */}
      <svg
        aria-hidden="true"
        viewBox="0 0 520 140"
        fill="none"
        className="pointer-events-none absolute bottom-0 left-0 h-28 w-[420px] text-[#8c8870] opacity-[0.09] sm:h-36 sm:w-[520px]"
      >
        <path
          d="M18 128h484M38 128V82l42-22 42 22v46M52 128V96h24v32M165 128V70l48-34 48 34v58M190 128V86h46v42M190 86l46 42M236 86l-46 42M200 54h26v18h-26zM285 128V96c0-18 14-32 32-32s32 14 32 32v32M368 128c-6-22 8-44 28-44s34 22 28 44M438 128c-4-16 6-32 22-32s26 16 22 32"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Intro & Vertical Arrows */}
        <Reveal className="lg:col-span-5">
          <div className="flex items-end justify-between gap-4">
            <div className="max-w-sm">
              <p className="text-sm font-semibold text-[#4a7ba7]">
                Our Testimonials
              </p>
              <h2 className="mt-1 text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-[2rem]">
                What They&apos;re Talking About Us
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-slate-muted sm:text-sm">
                At Hyderabad Delight, we source our A2 milk directly from our
                farms, ensuring complete control over quality and hygiene. Our
                milk is never diluted, never processed unnecessarily, and never
                treated with preservatives or hormones.
              </p>

              <Link
                href="/contact"
                className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#2e854c] px-8 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#236b3c]"
              >
                Contact Now
              </Link>
            </div>

            {/* Up / Down Controls matching reference */}
            <div className="flex shrink-0 flex-col gap-2.5 pb-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonials"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-white text-foreground shadow-2xs transition hover:border-farm/40 hover:text-farm"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonials"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-white text-foreground shadow-2xs transition hover:border-farm/40 hover:text-farm"
              >
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Right 2 Stacked Testimonial Cards */}
        <Reveal delay={90} className="space-y-4 lg:col-span-7">
          {visibleTestimonials.map((item) => (
            <article
              key={item.id}
              className="flex flex-col-reverse items-center justify-between gap-5 rounded-2xl bg-white p-6 shadow-xs sm:flex-row sm:px-7 sm:py-6"
            >
              <div className="flex-1 text-center sm:text-left">
                <p className="text-xs leading-relaxed text-slate-muted sm:text-[13.5px]">
                  {item.quote}
                </p>
                <div className="mt-4 flex flex-col items-center justify-between gap-2 sm:flex-row">
                  <h3 className="text-base font-bold text-foreground sm:text-lg">
                    {item.name}
                  </h3>
                  <div
                    className="flex items-center gap-0.5 text-amber-400"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Circular Avatar + Dashed Ring + Green Quote Badge */}
              <div className="relative shrink-0 pb-3">
                <div className="h-24 w-24 rounded-full border-2 border-dashed border-[#c2b86d] p-1">
                  {item.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.avatarUrl}
                      alt={item.name}
                      className="h-full w-full rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-farm-soft text-lg font-bold text-farm-dark">
                      {item.initials}
                    </div>
                  )}
                </div>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-[#22b14c] text-base font-black leading-none text-white shadow-xs"
                >
                  &rdquo;
                </span>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
