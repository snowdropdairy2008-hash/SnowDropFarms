"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { usePincodeCart } from "@/context/PincodeCartContext";
import { ProductCard } from "@/components/ProductCard";
import { ProductIllustration } from "@/components/ProductIllustration";
import { Reveal } from "@/components/Reveal";

export default function ProductsPage() {
  const { isHydrated, store } = usePincodeCart();

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="animate-pulse space-y-10">
          {[1, 2, 3].map((n) => (
            <div key={n} className="grid gap-8 lg:grid-cols-12">
              <div className="h-64 rounded-2xl bg-cream lg:col-span-6" />
              <div className="h-64 rounded-2xl bg-white lg:col-span-6" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white pb-24">
      {/* About Each Product (Alternating Story + Image Showcase) */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        {store.products.length === 0 ? (
          <div className="rounded-3xl border border-stone-200 bg-white p-12 text-center">
            <p className="font-serif text-xl font-bold text-foreground">
              No products available yet
            </p>
            <p className="mt-1 text-sm text-slate-muted">
              Add dairy products in the Admin Panel to showcase them here.
            </p>
          </div>
        ) : (
          <div className="space-y-14 sm:space-y-16">
            {store.products.map((product, idx) => {
              const matterSource =
                product.aboutMatter?.trim() || product.description;
              const paragraphs = matterSource
                .split(/\n\s*\n|\n/)
                .map((p) => p.trim())
                .filter(Boolean);
              const imageFirst = idx % 2 === 1;

              return (
                <Reveal key={product.id} delay={(idx % 4) * 50}>
                  <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                    <div
                      className={`lg:col-span-6 ${
                        imageFirst ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        {product.name}
                      </h2>
                      <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-muted sm:text-[15px]">
                        {paragraphs.map((para, pIdx) => (
                          <p key={pIdx}>{para}</p>
                        ))}
                      </div>
                      <Link
                        href={`/products/${encodeURIComponent(product.id)}`}
                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-farm transition hover:text-farm-dark hover:underline"
                      >
                        View Measurements &amp; Order
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>

                    <div
                      className={`lg:col-span-6 ${
                        imageFirst ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="flex aspect-[5/4] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#f2f1e4] p-3 shadow-xs sm:p-4">
                        {product.imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="h-full w-full rounded-xl object-contain"
                          />
                        ) : (
                          <ProductIllustration
                            type={product.illustrationType}
                            alt={product.name}
                            className="h-44 w-44"
                          />
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </section>

      {/* Interactive Product Cards & Quick Order Grid */}
      {store.products.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
          <Reveal className="border-t border-stone-200 pt-12">
            <h2 className="font-serif text-2xl font-medium text-foreground sm:text-3xl">
              Measurements, Pricing &amp;{" "}
              <span className="italic text-farm">Quick Selection</span>
            </h2>
            <p className="mt-1 text-sm text-slate-muted">
              Choose your preferred pack size, quantity, and delivery schedule
              to add directly to your Selection.
            </p>
          </Reveal>

          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {store.products.map((product, idx) => (
              <Reveal key={product.id} delay={(idx % 6) * 60}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
