import React from "react";
import { Check, CheckSquare } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const WHY_CHOOSE_POINTS = [
  {
    id: "pure-natural",
    title: "Pure and Natural Dairy",
    description:
      "Our milk and dairy products come from carefully raised cows and buffaloes, ensuring natural taste and wholesome nutrition without any adulteration or preservatives.",
  },
  {
    id: "healthy-cattle",
    title: "Healthy and Well-Cared-For Cattle",
    description:
      "We maintain a clean, stress-free farm environment where our cattle are provided proper nutrition, open space, and hygienic shelter. Healthy cattle naturally produce better quality milk.",
  },
  {
    id: "minimal-contact",
    title: "Minimal Human Contact",
    description:
      "To maintain purity and hygiene, our milking and handling processes are designed to reduce human contact. This helps preserve the natural quality of milk and dairy products.",
  },
  {
    id: "farm-freshness",
    title: "Farm to Home Freshness",
    description:
      "Milk is collected fresh every morning and delivered directly to your doorstep, ensuring you receive dairy that is as fresh as it is nutritious.",
  },
  {
    id: "traditional-goodness",
    title: "Traditional Goodness",
    description:
      "Our dairy products, especially ghee, are prepared using traditional methods that retain the authentic aroma, taste, and nutritional value loved in Indian kitchens.",
  },
  {
    id: "trusted-quality",
    title: "Trusted Quality Every Day",
    description:
      "At Hyderabad Delight Dairy, consistency matters. Every product you receive is prepared with the same care, quality standards, and commitment to purity that define our brand.",
  },
];

const GLASS_BOTTLE_CARDS = [
  {
    id: "purity",
    title: "Purity Without Contamination",
    imageUrl: "/highlights/a2-milk.png",
  },
  {
    id: "hygiene",
    title: "Better Hygiene",
    imageUrl: "/highlights/cow-ghee.png",
  },
  {
    id: "freshness",
    title: "Freshness Preserved",
    imageUrl: "/highlights/a2-milk.png",
  },
  {
    id: "eco",
    title: "Eco-Friendly and Reusable",
    imageUrl: "/highlights/buffalo-ghee.png",
  },
];

export default function WhyHyderabadDelightPage() {
  return (
    <div className="pb-12">
      {/* Section 1: Why Choose Hyderabad Delight Dairy */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <h1 className="text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-[2rem]">
              Why Choose Hyderabad Delight Dairy
            </h1>
            <p className="mt-3 text-xs leading-relaxed text-slate-muted sm:text-sm">
              At Hyderabad Delight Dairy, we believe dairy should be pure,
              natural, and trustworthy. Every product we deliver reflects our
              commitment to quality, hygiene, and traditional goodness. From the
              way our cattle are cared for to the way milk reaches your home,
              every step is designed to preserve freshness and authenticity.
            </p>

            <ul className="mt-6 space-y-4">
              {WHY_CHOOSE_POINTS.map((point) => (
                <li key={point.id} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#4c88c4] text-white shadow-2xs">
                    <Check className="h-4 w-4 stroke-[2.6]" />
                  </span>
                  <div>
                    <h2 className="text-sm font-bold text-foreground sm:text-[15px]">
                      {point.title}
                    </h2>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-muted sm:text-[13px]">
                      {point.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6">
            <div className="mx-auto max-w-[460px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/why-choose-products.jpg"
                alt="Hyderabad Delight Dairy A2 Milk, Curd, Cow Ghee and Buffalo Ghee"
                className="h-auto w-full rounded-2xl object-cover shadow-md"
              />
              <p className="mt-5 text-base font-medium leading-relaxed text-[#467eae] sm:text-lg">
                Choosing Hyderabad Delight Dairy means choosing honest dairy,
                natural nutrition, and the authentic taste of farm-fresh
                goodness for your family every day.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 2: Why Glass Bottles? */}
      <section className="relative bg-white py-14 sm:py-16">
        {/* Cream top band with subtle botanical grass silhouette */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[360px] overflow-hidden bg-[#f8f7f0] sm:h-[385px]"
        >
          <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full text-[#8c8870] opacity-[0.11] sm:h-24">
            <defs>
              <pattern
                id="why-glass-grass-pattern"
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
            <rect
              width="100%"
              height="100%"
              fill="url(#why-glass-grass-pattern)"
            />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <p className="text-sm font-semibold text-[#4a7ba7]">
              Why Glass Bottles?
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-[2.1rem]">
              We choose glass for purity and sustainability.
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-xs text-slate-muted sm:text-sm">
              Glass protects taste, nutrients, and ensures safe storage without
              chemical leaching.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GLASS_BOTTLE_CARDS.map((card, idx) => (
              <Reveal key={card.id} delay={idx * 70}>
                <div className="flex flex-col items-center">
                  <div className="w-full overflow-hidden rounded-xl bg-[#ebe9da] shadow-xs">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.imageUrl}
                      alt={card.title}
                      className="block aspect-square w-full object-cover"
                    />
                  </div>
                  <div className="relative z-10 -mt-10 w-[86%] rounded-xl bg-white px-4 pb-6 pt-9 text-center shadow-lg shadow-stone-200/75">
                    <span className="absolute -top-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-lg bg-[#4c88c4] text-white shadow-sm">
                      <CheckSquare className="h-5 w-5" />
                    </span>
                    <h3 className="text-sm font-bold leading-snug text-foreground sm:text-[15px]">
                      {card.title}
                    </h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
