"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, MapPin, Search, Sparkles } from "lucide-react";
import {
  DairyProduct,
  PRODUCT_CATEGORIES,
  ProductCategory,
} from "@/data/dairyConfig";
import { usePincodeCart } from "@/context/PincodeCartContext";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetailsModal } from "@/components/ProductDetailsModal";
import { Reveal } from "@/components/Reveal";

export default function ProductsPage() {
  const { isHydrated, store, verifiedLocation, openPincodePopup } =
    usePincodeCart();
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<DairyProduct | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return store.products.filter((p) => {
      const matchesCategory =
        selectedCategory === "All" || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [store.products, selectedCategory, searchQuery]);

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="animate-pulse space-y-6">
          <div className="h-10 w-64 rounded-xl bg-cream" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-96 rounded-3xl border border-stone-200 bg-white"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24">
      {/* Page Header */}
      <section className="bg-pasture-hero border-b border-farm/10">
        <Reveal className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-farm-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-farm-dark">
                <Sparkles className="h-3.5 w-3.5 text-ghee" />
                Farm-Fresh Dairy Products
              </span>
              <h1 className="mt-2.5 font-serif text-3xl font-medium text-foreground sm:text-4xl">
                Our Complete{" "}
                <span className="italic text-farm">Morning Dairy Catalog</span>
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-muted">
                Open any product to explore full nutritional details, available
                measurements, costs, and flexible delivery plans.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {verifiedLocation ? (
                <button
                  type="button"
                  onClick={openPincodePopup}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-farm/25 bg-white px-4 py-2 text-xs font-semibold text-farm-dark shadow-2xs"
                >
                  <CheckCircle2 className="h-4 w-4 text-farm" />
                  <span>
                    {verifiedLocation.areaName} ({verifiedLocation.pincode})
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={openPincodePopup}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-farm/25 bg-white px-4 py-2 text-xs font-semibold text-farm-dark shadow-2xs transition hover:bg-farm-soft"
                >
                  <MapPin className="h-4 w-4 text-farm" />
                  Check Delivery Pincode
                </button>
              )}
              <Link
                href="/contact"
                className="inline-flex min-h-[42px] items-center rounded-full bg-farm px-4 py-2 text-xs font-semibold text-white transition hover:bg-farm-dark"
              >
                Bulk / Custom Inquiry
              </Link>
            </div>
          </div>

          {/* Search & Category Tabs */}
          <div className="mt-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-2" role="tablist">
              {PRODUCT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? "bg-farm text-white shadow-md shadow-farm/20"
                        : "border border-stone-200 bg-white text-slate-muted hover:border-farm/40 hover:text-foreground"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-muted" />
              <input
                type="search"
                placeholder="Search milk, ghee, paneer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="min-h-[42px] w-full rounded-full border border-stone-200 bg-white pl-10 pr-4 text-sm text-foreground placeholder:text-stone-400 focus:border-farm focus:outline-none focus:ring-2 focus:ring-farm/15"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Product Cards Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-stone-200 bg-white p-12 text-center">
            <p className="font-serif text-xl font-bold text-foreground">
              No matching products found
            </p>
            <p className="mt-1 text-sm text-slate-muted">
              Try clearing your search filter or selecting &ldquo;All&rdquo;.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, idx) => (
              <Reveal key={product.id} delay={(idx % 6) * 60}>
                <ProductCard
                  product={product}
                  onOpenDetails={(prod) => setActiveProduct(prod)}
                />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* Product Details Modal */}
      <ProductDetailsModal
        key={activeProduct?.id ?? "none"}
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </div>
  );
}
