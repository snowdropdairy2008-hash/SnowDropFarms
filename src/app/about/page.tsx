import React from "react";
import Link from "next/link";
import { Check, Eye, Target } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const VALUES_LIST = [
  {
    id: "purity",
    title: "Purity",
    description:
      "We believe dairy should remain natural and free from adulteration or preservatives.",
  },
  {
    id: "animal-care",
    title: "Animal Care",
    description:
      "Healthy and happy cattle are essential for producing the best quality milk.",
  },
  {
    id: "freshness",
    title: "Freshness",
    description:
      "Our products are delivered fresh daily to ensure natural taste and nutrition.",
  },
  {
    id: "trust",
    title: "Trust",
    description:
      "We build long-term relationships with our customers through honesty and consistent quality.",
  },
];

const PILLARS_LIST = [
  {
    id: "farm-freshness",
    title: "Farm to Home Freshness",
    description:
      "Milk and dairy products delivered directly from our farm to your doorstep.",
  },
  {
    id: "traditional-methods",
    title: "Traditional Methods",
    description:
      "Preserving authentic dairy practices such as the Bilona method for ghee preparation.",
  },
  {
    id: "hygienic-processing",
    title: "Hygienic Processing",
    description:
      "Minimal human contact and strict hygiene standards throughout the production process.",
  },
  {
    id: "quality-assurance",
    title: "Quality Assurance",
    description:
      "Every product reflects our commitment to purity, nutrition, and freshness.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white pb-16">
      {/* 1. Our Story */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/story-collage.png"
              alt="Hyderabad Delight Dairy cattle on open pasture with A2 Milk bottles"
              className="mx-auto h-auto w-full max-w-[460px] object-contain"
            />
          </Reveal>

          <Reveal delay={90} className="lg:col-span-6">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-[2.25rem]">
              Our Story
            </h1>

            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-muted sm:text-[15px]">
              <p>
                At{" "}
                <strong className="font-semibold text-foreground">
                  Hyderabad Delight Dairy
                </strong>
                , our journey began with a simple belief —{" "}
                <strong className="font-semibold text-foreground">
                  pure milk should reach homes just as nature intended
                </strong>
                . In a time when dairy products are often processed, preserved,
                and diluted, we chose a different path: returning to the purity
                of traditional farming and honest dairy practices.
              </p>
              <p>
                Nestled in a calm and natural farm environment, our dairy is
                built on the idea that{" "}
                <strong className="font-semibold text-foreground">
                  healthy cattle produce the healthiest milk
                </strong>
                . Our cows and buffaloes are raised in clean, open surroundings
                where they are cared for with attention, respect, and proper
                nutrition. Stress-free animals and hygienic farming practices
                ensure that every drop of milk maintains its natural quality.
              </p>
              <p>
                From milking to packaging, we follow{" "}
                <strong className="font-semibold text-foreground">
                  strict hygienic processes with minimal human contact
                </strong>
                , using modern handling systems to preserve purity. The result
                is dairy that stays true to its natural taste, nutrition, and
                freshness.
              </p>
              <p>
                Every morning, Hyderabad Delight Dairy delivers farm-fresh milk
                and traditional dairy products directly to your doorstep —
                bringing you closer to the authenticity of real dairy.
              </p>
            </div>

            <Link
              href="/contact"
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#2e854c] px-8 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#236b3c]"
            >
              Contact Us Now
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 2. Our Farm + Vision & Mission */}
      <section className="border-t border-stone-100 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-[2.15rem]">
                Our Farm
              </h2>
              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-muted sm:text-[15px]">
                <p>
                  Our farm is designed to provide a{" "}
                  <strong className="font-semibold text-foreground">
                    natural and comfortable environment for our cattle
                  </strong>
                  . Surrounded by open space and clean air, our cows and
                  buffaloes are raised with proper care, balanced nutrition, and
                  hygienic shelter.
                </p>
                <p>
                  We maintain high standards of cleanliness and animal welfare
                  to ensure the well-being of every animal on the farm. Our
                  automated milking and handling systems reduce human contact,
                  preserving the purity and hygiene of the milk.
                </p>
                <p>
                  Healthy cattle, clean surroundings, and ethical farming
                  practices are the foundation of everything we produce.
                </p>
              </div>
            </Reveal>

            <Reveal delay={90} className="lg:col-span-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/story-farm.jpg"
                alt="Healthy buffaloes feeding at Hyderabad Delight Dairy farm"
                className="h-auto w-full rounded-2xl object-cover shadow-md"
              />
            </Reveal>
          </div>

          {/* Vision & Mission Cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal delay={60}>
              <div className="flex h-full flex-col items-center rounded-2xl bg-[#e3e3e3] px-7 py-9 text-center">
                <Eye className="h-8 w-8 text-neutral-900" strokeWidth={2.2} />
                <h3 className="mt-2 text-2xl font-bold text-[#4a84be]">
                  Our Vision
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-700 sm:text-[15px]">
                  To become a trusted dairy brand that delivers{" "}
                  <strong className="font-semibold text-foreground">
                    pure, natural, and farm-fresh dairy products
                  </strong>
                  , reconnecting families with the authentic taste of traditional
                  milk and ghee.
                </p>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="flex h-full flex-col items-center rounded-2xl bg-[#e3e3e3] px-7 py-9 text-center">
                <Target
                  className="h-8 w-8 text-neutral-900"
                  strokeWidth={2.2}
                />
                <h3 className="mt-2 text-2xl font-bold text-[#4a84be]">
                  Our Mission
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-700 sm:text-[15px]">
                  Our mission is to provide high-quality dairy products sourced
                  from well-cared-for cattle and processed with strict hygiene
                  standards. We aim to deliver{" "}
                  <strong className="font-semibold text-foreground">
                    fresh, nutritious, and unadulterated dairy
                  </strong>{" "}
                  directly from farm to home while maintaining transparency,
                  sustainability, and trust.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Our Values & Our Pillars */}
      <section className="border-t border-stone-100 bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:gap-14 lg:px-8">
          <Reveal>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Our Values
            </h2>
            <ul className="mt-6 space-y-5">
              {VALUES_LIST.map((item) => (
                <li key={item.id} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#4c88c4] text-white shadow-2xs">
                    <Check className="h-4 w-4 stroke-[2.6]" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-muted sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={90}>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Our Pillars
            </h2>
            <ul className="mt-6 space-y-5">
              {PILLARS_LIST.map((item) => (
                <li key={item.id} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#4c88c4] text-white shadow-2xs">
                    <Check className="h-4 w-4 stroke-[2.6]" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-muted sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 4. A Story of Purity */}
      <section className="border-t border-stone-100 bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-[2.15rem]">
              A Story of Purity
            </h2>
            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-muted sm:text-[15px]">
              <p>
                Hyderabad Delight Dairy was born from a simple question:{" "}
                <strong className="font-semibold text-foreground">
                  Why should pure milk be difficult to find?
                </strong>
              </p>
              <p>
                When we visited many dairy farms, we realized that the quality
                of milk always begins with the care given to the cattle. We
                believe that if animals are raised in a clean, calm, and natural
                environment, the milk they produce will naturally carry that
                purity.
              </p>
              <p>
                So we created a farm where cattle are cared for with patience
                and respect, where hygiene is a priority, and where technology
                helps maintain purity by reducing unnecessary human contact.
              </p>
              <p>
                Today, every bottle of milk, every bowl of curd, and every jar
                of ghee carries the same promise —{" "}
                <strong className="font-semibold text-foreground">
                  real dairy, untouched by shortcuts, delivered fresh from our
                  farm to your family.
                </strong>
              </p>
            </div>
          </Reveal>

          <Reveal delay={90} className="lg:col-span-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/story-purity-herd.jpg"
              alt="Indigenous Gir cows grazing in green pastures at Hyderabad Delight Dairy"
              className="h-auto w-full rounded-2xl object-cover shadow-md"
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
