import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Eye,
  HeartHandshake,
  Leaf,
  Target,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

export default function AboutPage() {
  return (
    <div className="pb-20">
      {/* Hero / About the Dairy Farm */}
      <section className="bg-pasture-hero border-b border-farm/10">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-farm-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-farm-dark">
                <Leaf className="h-3.5 w-3.5 text-farm" />
                Our Farm Story
              </span>
              <h1 className="mt-3 font-serif text-3xl font-medium leading-[1.14] text-foreground sm:text-4xl">
                Pure Dairy Raised With{" "}
                <span className="italic text-farm">Honesty &amp; Care</span>
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-slate-muted sm:text-[15px]">
                Established in 2008,{" "}
                <strong className="font-semibold text-foreground">
                  Snow Drop Farms
                </strong>{" "}
                was founded with a singular, uncompromising mission: to bring
                authentic, farm-fresh, and 100% unadulterated milk and dairy
                products directly to households across Hyderabad. In an era
                dominated by processed carton milk and adulterated ghee, we
                believe every family deserves real, natural nutrition straight
                from healthy, grass-fed cows and buffaloes.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-muted sm:text-[15px]">
                Our Gir, Sahiwal, and Murrah herds graze openly on pesticide-free
                green fodder and mineral-balanced dry feed. Zero synthetic
                oxytocin, zero preservatives, and zero middlemen — from our
                milking parlor at 4:00 AM straight to your doorstep chilled at
                4°C.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-farm px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-farm/20 transition hover:bg-farm-dark"
                >
                  Explore Dairy Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-farm/25 bg-white px-5 py-2.5 text-sm font-semibold text-farm-dark transition hover:bg-farm-soft"
                >
                  Visit / Contact Us
                </Link>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-5">
              <div className="rounded-3xl border border-farm/15 bg-white p-8 text-center shadow-xl shadow-farm/10">
                <div className="relative mx-auto h-56 w-64 sm:h-60 sm:w-68">
                  <Image
                    src="/brand-logo.png"
                    alt="Snow Drop Farms Logo"
                    fill
                    sizes="272px"
                    unoptimized
                    className="object-contain"
                  />
                </div>
                <h2 className="mt-3 font-serif text-xl font-semibold text-farm-dark">
                  Snow Drop Farms
                </h2>
                <p className="mt-1 text-xs text-slate-muted">
                  Serving Hyderabad neighborhoods with single-origin morning
                  milk, curd, bilona ghee &amp; paneer.
                </p>

                <div className="mt-6 grid grid-cols-3 gap-2 border-t border-stone-100 pt-5 text-center">
                  <div>
                    <p className="font-serif text-2xl font-semibold text-farm">
                      2008
                    </p>
                    <p className="text-[11px] font-medium text-slate-muted">
                      Established
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-semibold text-farm">
                      4°C
                    </p>
                    <p className="text-[11px] font-medium text-slate-muted">
                      Flash Chilled
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-semibold text-farm">
                      100%
                    </p>
                    <p className="text-[11px] font-medium text-slate-muted">
                      Unadulterated
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Vision & Mission */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-farm-dark">
            <Eye className="h-3.5 w-3.5 text-farm" />
            Our Vision &amp; Values
          </span>
          <h2 className="mt-3 font-serif text-2xl font-medium text-foreground sm:text-[1.85rem]">
            Building India&apos;s Most Transparent{" "}
            <span className="italic text-farm">Neighborhood Dairy</span>
          </h2>
        </Reveal>

        <div className="mt-9 grid gap-6 md:grid-cols-3">
          <Reveal delay={0} className="h-full">
            <div className="h-full rounded-3xl border border-stone-200/80 bg-white p-6 shadow-xs">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-farm-soft text-farm">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
                Our Vision
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                To ensure every household in Hyderabad has effortless morning
                access to chemical-free, lab-verified A2 milk and traditional
                artisanal dairy while preserving indigenous Indian cattle breeds.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100} className="h-full">
            <div className="h-full rounded-3xl border border-stone-200/80 bg-white p-6 shadow-xs">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ghee-soft text-ghee">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
                Our Mission
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                Eliminate cold-storage delays and adulteration by managing our own
                fodder, veterinary care, rapid chilling, and insulated morning
                deliveries directly to your doorstep within hours of milking.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200} className="h-full">
            <div className="h-full rounded-3xl border border-stone-200/80 bg-white p-6 shadow-xs">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-farm-soft text-farm-dark">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">
                Ethical Herd Care
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                Calves always receive their share first. Our cows live in
                ventilated, stress-free paddocks with regular veterinary checkups
                and zero hormonal boosters.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
