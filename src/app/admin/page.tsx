"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Image as ImageIcon,
  Lock,
  LogOut,
  MapPin,
  Package,
  Plus,
  Save,
  Shield,
  Trash2,
  Type,
  Upload,
  Users,
} from "lucide-react";
import {
  DairyProduct,
  HomeBannerItem,
  IllustrationType,
  PRODUCT_CATEGORIES,
  PackSizeOption,
  ProductCategory,
} from "@/data/dairyConfig";
import { usePincodeCart } from "@/context/PincodeCartContext";
import { ProductIllustration } from "@/components/ProductIllustration";
import { Reveal } from "@/components/Reveal";

const ADMIN_AUTH_KEY = "hdd_admin_authenticated_v1";
const ADMIN_AUTH_EVENT = "hdd-admin-auth-change";

function subscribeAuth(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(ADMIN_AUTH_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(ADMIN_AUTH_EVENT, cb);
  };
}

function readAuth(): boolean {
  try {
    return window.localStorage.getItem(ADMIN_AUTH_KEY) === "true";
  } catch {
    return false;
  }
}

function setAuth(authenticated: boolean) {
  try {
    if (authenticated) {
      window.localStorage.setItem(ADMIN_AUTH_KEY, "true");
    } else {
      window.localStorage.removeItem(ADMIN_AUTH_KEY);
    }
    window.dispatchEvent(new Event(ADMIN_AUTH_EVENT));
  } catch {
    // Ignore storage errors
  }
}

type AdminTab = "overview" | "products" | "pincodes" | "banner";

const CATEGORY_DEFAULT_ILLUSTRATION: Record<
  Exclude<ProductCategory, "All">,
  IllustrationType
> = {
  "Fresh Milk": "a2-milk",
  "Curd & Buttermilk": "clay-curd",
  "Ghee & Butter": "bilona-ghee",
  Paneer: "malai-paneer",
};

function ProductImageControl({
  imageUrl,
  fallbackIllustration,
  productName,
  onChange,
}: {
  imageUrl?: string;
  fallbackIllustration: IllustrationType;
  productName: string;
  onChange: (nextUrl: string | undefined) => void;
}) {
  const [uploadError, setUploadError] = useState("");
  const isDataUrl = Boolean(imageUrl?.startsWith("data:"));

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError("");
    try {
      const compressed = await resizeImageFileToDataUrl(file, 800);
      onChange(compressed);
    } catch {
      setUploadError("Could not process the selected image file.");
    }
    e.target.value = "";
  };

  return (
    <div className="rounded-2xl border border-farm/15 bg-background/80 p-3">
      <div className="flex flex-wrap items-center gap-3">
        <div
          className={`flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-stone-200 bg-cream/80 ${
            imageUrl ? "p-0" : "p-1"
          }`}
        >
          <ProductIllustration
            type={fallbackIllustration}
            imageUrl={imageUrl}
            alt={productName || "Product preview"}
            className={imageUrl ? "h-full w-full" : "h-14 w-14"}
          />
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl bg-farm px-3 py-1.5 text-xs font-bold text-white shadow-2xs transition hover:bg-farm-dark">
              <Upload className="h-3.5 w-3.5" />
              <span>{imageUrl ? "Replace Image" : "Upload from Device"}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            {imageUrl && (
              <button
                type="button"
                onClick={() => onChange(undefined)}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-red-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Remove
              </button>
            )}
          </div>

          {isDataUrl ? (
            <p className="text-[11px] font-semibold text-farm-dark">
              Uploaded custom image from device
            </p>
          ) : (
            <input
              type="text"
              placeholder="Or paste image URL (https://...)"
              value={imageUrl ?? ""}
              onChange={(e) => onChange(e.target.value || undefined)}
              className="min-h-[36px] w-full rounded-xl border border-stone-200 bg-white px-3 text-xs focus:border-farm focus:outline-none"
            />
          )}

          {uploadError && (
            <p className="text-[11px] font-medium text-red-600">
              {uploadError}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function ProductEditorCard({
  product,
  onSave,
  onDelete,
}: {
  product: DairyProduct;
  onSave: (updated: DairyProduct) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [draft, setDraft] = useState<DairyProduct>(product);
  const [savedBanner, setSavedBanner] = useState(false);

  const handlePackChange = (
    idx: number,
    patch: Partial<PackSizeOption>
  ) => {
    setDraft((prev) => ({
      ...prev,
      packSizes: prev.packSizes.map((pk, i) =>
        i === idx ? { ...pk, ...patch } : pk
      ),
    }));
  };

  const handleAddPack = () => {
    setDraft((prev) => ({
      ...prev,
      packSizes: [...prev.packSizes, { label: "250 ml", price: 50 }],
    }));
  };

  const handleRemovePack = (idx: number) => {
    if (draft.packSizes.length <= 1) return;
    setDraft((prev) => ({
      ...prev,
      packSizes: prev.packSizes.filter((_, i) => i !== idx),
    }));
  };

  const handleSave = async () => {
    await onSave({
      ...draft,
      packSizes: draft.packSizes.filter((p) => p.label.trim().length > 0),
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 1800);
  };

  return (
    <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-100 pb-4">
        <div>
          <span className="rounded-full bg-farm-soft px-2.5 py-0.5 text-[11px] font-bold text-farm-dark">
            {draft.category}
          </span>
          <h3 className="mt-1.5 font-serif text-xl font-bold text-foreground">
            {draft.name}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-farm px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-farm-dark"
          >
            <Save className="h-3.5 w-3.5" />
            {savedBanner ? "Saved!" : "Save Product"}
          </button>
          <button
            type="button"
            onClick={() => onDelete(product.id)}
            aria-label={`Delete ${product.name}`}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-red-200 text-red-600 transition hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-muted">
            Product Name
          </label>
          <input
            type="text"
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-200 bg-background px-3 text-sm font-medium focus:border-farm focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-muted">
            Category
          </label>
          <select
            value={draft.category}
            onChange={(e) =>
              setDraft({
                ...draft,
                category: e.target.value as Exclude<ProductCategory, "All">,
              })
            }
            className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-200 bg-background px-3 text-sm font-medium focus:border-farm focus:outline-none"
          >
            {PRODUCT_CATEGORIES.filter((c) => c !== "All").map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-muted">
            Tagline
          </label>
          <input
            type="text"
            value={draft.tagline}
            onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
            className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-200 bg-background px-3 text-sm focus:border-farm focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase text-slate-muted">
            Badge (Optional)
          </label>
          <input
            type="text"
            placeholder="e.g. Bestseller"
            value={draft.badge ?? ""}
            onChange={(e) => setDraft({ ...draft, badge: e.target.value })}
            className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-200 bg-background px-3 text-sm focus:border-farm focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-[11px] font-bold uppercase text-slate-muted">
            Product Image
          </label>
          <div className="mt-1">
            <ProductImageControl
              imageUrl={draft.imageUrl}
              fallbackIllustration={draft.illustrationType}
              productName={draft.name}
              onChange={(nextUrl) =>
                setDraft({ ...draft, imageUrl: nextUrl })
              }
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-[11px] font-bold uppercase text-slate-muted">
            Short Description
          </label>
          <textarea
            rows={2}
            value={draft.description}
            onChange={(e) =>
              setDraft({ ...draft, description: e.target.value })
            }
            className="mt-1 w-full rounded-xl border border-stone-200 bg-background px-3 py-2 text-sm focus:border-farm focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-[11px] font-bold uppercase text-slate-muted">
            Product Matter / About Product (Shown on Our Products Page)
          </label>
          <textarea
            rows={5}
            placeholder="Write detailed paragraphs about this product (separate paragraphs with a blank line)..."
            value={draft.aboutMatter ?? ""}
            onChange={(e) =>
              setDraft({ ...draft, aboutMatter: e.target.value })
            }
            className="mt-1 w-full rounded-xl border border-stone-200 bg-background px-3 py-2 text-sm leading-relaxed focus:border-farm focus:outline-none"
          />
        </div>
      </div>

      {/* Measurements & Prices */}
      <div className="mt-4 rounded-2xl border border-farm/15 bg-cream/55 p-3.5">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-wider text-farm-dark">
            Available Measurements &amp; Prices (₹)
          </p>
          <button
            type="button"
            onClick={handleAddPack}
            className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-farm-dark shadow-2xs hover:bg-farm-soft"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Measurement
          </button>
        </div>

        <div className="mt-2.5 space-y-2">
          {draft.packSizes.map((pack, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Measurement (e.g. 500 ml)"
                value={pack.label}
                onChange={(e) =>
                  handlePackChange(idx, { label: e.target.value })
                }
                className="min-h-[38px] flex-1 rounded-xl border border-stone-200 bg-white px-3 text-xs font-semibold focus:border-farm focus:outline-none"
              />
              <div className="relative w-28">
                <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-muted">
                  ₹
                </span>
                <input
                  type="number"
                  min={1}
                  value={pack.price}
                  onChange={(e) =>
                    handlePackChange(idx, {
                      price: Math.max(1, Number(e.target.value) || 0),
                    })
                  }
                  className="min-h-[38px] w-full rounded-xl border border-stone-200 bg-white pl-6 pr-2.5 text-xs font-bold focus:border-farm focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => handleRemovePack(idx)}
                disabled={draft.packSizes.length <= 1}
                aria-label="Remove measurement"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-stone-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-35"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function resizeImageFileToDataUrl(
  file: File,
  maxW = 1400
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("Invalid image"));
      img.onload = () => {
        const scale = img.width > maxW ? maxW / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/webp", 0.85));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function BannerEditorSection({
  initialBanners,
  onSave,
}: {
  initialBanners: HomeBannerItem[];
  onSave: (banners: HomeBannerItem[]) => Promise<void>;
}) {
  const [bannersDraft, setBannersDraft] =
    useState<HomeBannerItem[]>(initialBanners);
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [saved, setSaved] = useState(false);

  const handleAddTextBanner = () => {
    const newTextBanner: HomeBannerItem = {
      id: `banner-text-${Date.now()}`,
      type: "text",
      badgeText: "Hyderabad Delight • Pure Dairy",
      headline: "Farm-Fresh Dairy,",
      highlightedHeadline: "Delivered Pure to Your Home",
      subtitle:
        "Experience unprocessed A2 Desi Cow Milk, thick curd, and traditional Bilona Ghee straight from our farm.",
      ctaText: "Explore Products",
    };
    setBannersDraft((prev) => [...prev, newTextBanner]);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploadError("");
    try {
      const dataUrls = await Promise.all(
        Array.from(files).map((f) => resizeImageFileToDataUrl(f))
      );
      const newSlides: HomeBannerItem[] = dataUrls.map((url, idx) => ({
        id: `banner-img-${Date.now()}-${idx}`,
        type: "image",
        imageUrl: url,
        altText: "Hyderabad Delight Banner",
      }));
      setBannersDraft((prev) => [...prev, ...newSlides]);
    } catch {
      setUploadError("Could not process one of the selected image files.");
    }
    e.target.value = "";
  };

  const handleAddImageUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    const newSlide: HomeBannerItem = {
      id: `banner-img-${Date.now()}`,
      type: "image",
      imageUrl: trimmed,
      altText: "Hyderabad Delight Banner",
    };
    setBannersDraft((prev) => [...prev, newSlide]);
    setImageUrlInput("");
  };

  const handleUpdateBanner = (id: string, patch: Partial<HomeBannerItem>) => {
    setBannersDraft((prev) =>
      prev.map((item) =>
        item.id === id ? ({ ...item, ...patch } as HomeBannerItem) : item
      )
    );
  };

  const handleMoveBanner = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= bannersDraft.length) return;
    setBannersDraft((prev) => {
      const next = [...prev];
      const [moved] = next.splice(idx, 1);
      next.splice(target, 0, moved);
      return next;
    });
  };

  const handleRemoveBanner = (id: string) => {
    if (bannersDraft.length <= 1) return;
    setBannersDraft((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (bannersDraft.length === 0) return;
    await onSave(bannersDraft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-foreground">
            Home Page Banners &amp; Carousel ({bannersDraft.length})
          </h2>
          <p className="text-xs text-slate-muted">
            Add separate Text Banners and Image Banners. Multiple banners move
            automatically in a carousel on the Home page.
          </p>
        </div>
        <button
          type="submit"
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-farm px-5 py-2 text-sm font-bold text-white transition hover:bg-farm-dark"
        >
          <Save className="h-4 w-4" />
          {saved ? "All Banners Saved!" : "Save All Banners"}
        </button>
      </div>

      {/* Separate Add Controls: Text Banner vs Image Banner */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Add Text Banner Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-farm/20 bg-farm-soft/45 p-4">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-farm-dark">
              <Type className="h-4 w-4 text-farm" />
              <span>Add a Text Banner Slide</span>
            </div>
            <p className="mt-1 text-xs text-slate-muted">
              Headline, subtext, CTA button, and the Hyderabad Delight crest.
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddTextBanner}
            className="mt-3 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-farm-dark shadow-2xs ring-1 ring-farm/20 transition hover:bg-farm hover:text-white"
          >
            <Plus className="h-4 w-4" />
            Add Text Banner
          </button>
        </div>

        {/* Add Image Banner Card */}
        <div className="rounded-2xl border border-ghee/25 bg-cream/60 p-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-foreground">
              <ImageIcon className="h-4 w-4 text-ghee" />
              <span>Add Image Banner Slide(s)</span>
            </div>
            <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl bg-farm px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-farm-dark">
              <Upload className="h-3.5 w-3.5" />
              <span>Upload</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>
          </div>

          <div className="mt-3 flex gap-2">
            <input
              type="url"
              placeholder="Or paste image URL (https://...)"
              value={imageUrlInput}
              onChange={(e) => setImageUrlInput(e.target.value)}
              className="min-h-[38px] flex-1 rounded-xl border border-stone-200 bg-white px-3 text-xs text-foreground focus:border-farm focus:outline-none"
            />
            <button
              type="button"
              onClick={handleAddImageUrl}
              className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-farm/25 bg-white px-3 text-xs font-bold text-farm-dark hover:bg-farm-soft"
            >
              <Plus className="h-3.5 w-3.5" />
              Add URL
            </button>
          </div>

          {uploadError && (
            <p className="mt-2 text-xs font-medium text-red-600">
              {uploadError}
            </p>
          )}
        </div>
      </div>

      {/* Individual Banner Slides List */}
      <div className="space-y-4">
        {bannersDraft.map((item, idx) => (
          <div
            key={item.id}
            className="rounded-2xl border border-stone-200 bg-background p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200/80 pb-3">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-extrabold text-foreground shadow-2xs">
                  Slide {idx + 1}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    item.type === "text"
                      ? "bg-farm-soft text-farm-dark"
                      : "bg-ghee-soft text-amber-800"
                  }`}
                >
                  {item.type === "text" ? (
                    <>
                      <Type className="h-3 w-3" /> Text Banner
                    </>
                  ) : (
                    <>
                      <ImageIcon className="h-3 w-3" /> Image Banner
                    </>
                  )}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleMoveBanner(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move slide up"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-foreground hover:bg-cream disabled:opacity-35"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMoveBanner(idx, 1)}
                  disabled={idx === bannersDraft.length - 1}
                  aria-label="Move slide down"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-foreground hover:bg-cream disabled:opacity-35"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleRemoveBanner(item.id)}
                  disabled={bannersDraft.length <= 1}
                  aria-label={`Remove slide ${idx + 1}`}
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-35"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            </div>

            {item.type === "text" ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-muted">
                    Top Badge Text
                  </label>
                  <input
                    type="text"
                    value={item.badgeText}
                    onChange={(e) =>
                      handleUpdateBanner(item.id, { badgeText: e.target.value })
                    }
                    className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-200 bg-white px-3 text-sm focus:border-farm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-muted">
                    CTA Button Text
                  </label>
                  <input
                    type="text"
                    value={item.ctaText}
                    onChange={(e) =>
                      handleUpdateBanner(item.id, { ctaText: e.target.value })
                    }
                    className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-200 bg-white px-3 text-sm focus:border-farm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-muted">
                    Headline (First Part)
                  </label>
                  <input
                    type="text"
                    value={item.headline}
                    onChange={(e) =>
                      handleUpdateBanner(item.id, { headline: e.target.value })
                    }
                    className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-200 bg-white px-3 text-sm focus:border-farm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-muted">
                    Highlighted Headline (Green Italic)
                  </label>
                  <input
                    type="text"
                    value={item.highlightedHeadline}
                    onChange={(e) =>
                      handleUpdateBanner(item.id, {
                        highlightedHeadline: e.target.value,
                      })
                    }
                    className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-200 bg-white px-3 text-sm focus:border-farm focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold uppercase text-slate-muted">
                    Subtitle Description
                  </label>
                  <textarea
                    rows={2}
                    value={item.subtitle}
                    onChange={(e) =>
                      handleUpdateBanner(item.id, { subtitle: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm focus:border-farm focus:outline-none"
                  />
                </div>
              </div>
            ) : (
              <div className="mt-4 grid items-center gap-4 sm:grid-cols-12">
                <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white sm:col-span-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.altText || `Banner slide ${idx + 1}`}
                    className="h-36 w-full object-cover"
                  />
                </div>
                <div className="space-y-3 sm:col-span-7">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-muted">
                      Image Alt / Caption (Accessibility)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Fresh A2 Milk Offer Banner"
                      value={item.altText ?? ""}
                      onChange={(e) =>
                        handleUpdateBanner(item.id, { altText: e.target.value })
                      }
                      className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-200 bg-white px-3 text-sm focus:border-farm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-slate-muted">
                      Optional Click Link (e.g. /products)
                    </label>
                    <input
                      type="text"
                      placeholder="/products (leave blank for non-clickable)"
                      value={item.linkHref ?? ""}
                      onChange={(e) =>
                        handleUpdateBanner(item.id, {
                          linkHref: e.target.value,
                        })
                      }
                      className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-200 bg-white px-3 text-sm focus:border-farm focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </form>
  );
}

export default function AdminPage() {
  const isHydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const isAuthenticated = useSyncExternalStore(
    subscribeAuth,
    readAuth,
    () => false
  );

  const {
    store,
    updateBanners,
    upsertPincode,
    deletePincode,
    updateProduct,
    addProduct,
    deleteProduct,
  } = usePincodeCart();

  // Admin Profile Menu State
  const [adminMenuOpen, setAdminMenuOpen] = useState(false);
  const adminMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!adminMenuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (
        adminMenuRef.current &&
        !adminMenuRef.current.contains(e.target as Node)
      ) {
        setAdminMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAdminMenuOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [adminMenuOpen]);

  // Login Form State
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Admin Dashboard State
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [newPincode, setNewPincode] = useState("");
  const [newAreaName, setNewAreaName] = useState("");
  const [pincodeMsg, setPincodeMsg] = useState("");

  // Add Product Form State
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProdName, setNewProdName] = useState("");
  const [newProdCategory, setNewProdCategory] =
    useState<Exclude<ProductCategory, "All">>("Fresh Milk");
  const [newProdTagline, setNewProdTagline] = useState("");
  const [newProdDesc, setNewProdDesc] = useState("");
  const [newProdAboutMatter, setNewProdAboutMatter] = useState("");
  const [newProdPackLabel, setNewProdPackLabel] = useState("500 ml");
  const [newProdPackPrice, setNewProdPackPrice] = useState(60);
  const [newProdImageUrl, setNewProdImageUrl] = useState<string | undefined>(
    undefined
  );

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() === "admin" && password === "12345") {
      setLoginError("");
      setAuth(true);
    } else {
      setLoginError("Invalid credentials. Use username: admin, password: 12345");
    }
  };

  const handleAddPincode = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newPincode.replace(/\D/g, "").slice(0, 6);
    if (cleaned.length !== 6 || !newAreaName.trim()) {
      setPincodeMsg("Enter a valid 6-digit pincode and area name.");
      return;
    }
    await upsertPincode(cleaned, newAreaName.trim());
    setNewPincode("");
    setNewAreaName("");
    setPincodeMsg(`Saved ${cleaned} (${newAreaName.trim()})!`);
    setTimeout(() => setPincodeMsg(""), 2000);
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;
    const id = `${newProdName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;
    await addProduct({
      id,
      name: newProdName.trim(),
      category: newProdCategory,
      tagline: newProdTagline.trim() || "Farm-fresh morning batch",
      description:
        newProdDesc.trim() ||
        "Pure, unadulterated dairy delivered chilled from our farm.",
      aboutMatter: newProdAboutMatter.trim() || undefined,
      highlights: ["100% Pure", "Chilled at 4°C", "Farm Direct"],
      imageUrl: newProdImageUrl?.trim() || undefined,
      illustrationType: CATEGORY_DEFAULT_ILLUSTRATION[newProdCategory],
      packSizes: [
        {
          label: newProdPackLabel.trim() || "500 ml",
          price: Math.max(1, newProdPackPrice || 50),
        },
      ],
    });
    setNewProdName("");
    setNewProdTagline("");
    setNewProdDesc("");
    setNewProdAboutMatter("");
    setNewProdImageUrl(undefined);
    setShowAddProduct(false);
  };

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="h-48 animate-pulse rounded-3xl bg-white" />
      </div>
    );
  }

  // Admin Login View
  if (!isAuthenticated) {
    return (
      <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-16 sm:py-24">
        <div className="rounded-3xl border border-farm/20 bg-white p-7 shadow-xl shadow-farm/10 sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-farm-soft text-farm">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-serif text-3xl font-bold text-foreground">
            Admin Panel Login
          </h1>
          <p className="mt-1 text-sm text-slate-muted">
            Sign in to manage products, measurements, prices, valid pincodes,
            home banner, and user contact inquiries.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-bold uppercase text-slate-muted"
              >
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-1 min-h-[46px] w-full rounded-xl border border-stone-200 bg-background px-3.5 text-sm font-medium focus:border-farm focus:bg-white focus:outline-none focus:ring-2 focus:ring-farm/15"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold uppercase text-slate-muted"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                placeholder="•••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 min-h-[46px] w-full rounded-xl border border-stone-200 bg-background px-3.5 text-sm font-medium focus:border-farm focus:bg-white focus:outline-none focus:ring-2 focus:ring-farm/15"
              />
            </div>

            {loginError && (
              <p className="rounded-xl bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-farm px-5 py-3 text-sm font-bold text-white shadow-md shadow-farm/20 transition hover:bg-farm-dark"
            >
              <Shield className="h-4 w-4" />
              Sign In to Admin Panel
            </button>
          </form>
        </div>
      </div>
    );
  }

  const pincodeEntries = Object.entries(store.pincodes);

  const handleLogout = () => {
    setAdminMenuOpen(false);
    setUsername("");
    setPassword("");
    setLoginError("");
    setAuth(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 pb-20 sm:px-6 sm:py-8 sm:pb-24 lg:px-8">
      {/* Minimal Admin Header: Heading + Top-Right "A" Logout Icon */}
      <div className="flex items-center justify-between gap-3 border-b border-farm/10 pb-4 sm:gap-4 sm:pb-5">
        <h1 className="font-serif text-2xl font-medium text-foreground sm:text-[2.15rem]">
          Hyderabad Delight{" "}
          <span className="italic text-farm">Management</span>
        </h1>

        <div ref={adminMenuRef} className="relative">
          <button
            type="button"
            onClick={() => setAdminMenuOpen((prev) => !prev)}
            aria-label="Admin account menu"
            aria-expanded={adminMenuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-farm text-base font-bold text-white shadow-sm shadow-farm/20 transition hover:bg-farm-dark focus:outline-none focus:ring-2 focus:ring-farm/40"
          >
            A
          </button>

          {adminMenuOpen && (
            <div className="absolute right-0 z-40 mt-2 w-44 rounded-2xl border border-farm/15 bg-white p-1.5 shadow-xl shadow-farm/10">
              <div className="border-b border-stone-100 px-3 py-2 text-xs">
                <p className="font-bold text-foreground">Admin</p>
                <p className="text-[11px] text-slate-muted">Signed in</p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-bold text-red-600 transition hover:bg-red-50"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* KPI Cards */}
      <Reveal delay={80}>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-farm/20 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-muted">
              Users Contacted
            </span>
            <Users className="h-5 w-5 text-farm" />
          </div>
          <p className="mt-2 font-serif text-3xl font-extrabold text-farm-dark">
            {store.contactCount}
          </p>
          <p className="mt-1 text-xs text-slate-muted">
            Total WhatsApp &amp; contact inquiries submitted
          </p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-muted">
              Active Products
            </span>
            <Package className="h-5 w-5 text-ghee" />
          </div>
          <p className="mt-2 font-serif text-3xl font-extrabold text-foreground">
            {store.products.length}
          </p>
          <p className="mt-1 text-xs text-slate-muted">
            Editable prices &amp; measurements
          </p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-muted">
              Valid Pincodes
            </span>
            <MapPin className="h-5 w-5 text-farm" />
          </div>
          <p className="mt-2 font-serif text-3xl font-extrabold text-foreground">
            {pincodeEntries.length}
          </p>
          <p className="mt-1 text-xs text-slate-muted">
            Deliverable Hyderabad neighborhoods
          </p>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-muted">
              Home Banners
            </span>
            <ImageIcon className="h-5 w-5 text-farm-light" />
          </div>
          <p className="mt-2 font-serif text-3xl font-extrabold text-foreground">
            {store.banners.length}
          </p>
          <p className="mt-1 text-xs text-slate-muted">
            Text &amp; image slides in Home carousel
          </p>
        </div>
        </div>
      </Reveal>

      {/* Navigation Tabs */}
      <div className="mt-7 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {[
          {
            id: "overview" as const,
            label: `Contacted Users (${store.contactCount})`,
            icon: Users,
          },
          {
            id: "products" as const,
            label: `Products & Prices (${store.products.length})`,
            icon: Package,
          },
          {
            id: "pincodes" as const,
            label: `Valid Pincodes (${pincodeEntries.length})`,
            icon: MapPin,
          },
          {
            id: "banner" as const,
            label: `Home Banners (${store.banners.length})`,
            icon: ImageIcon,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl px-3 py-2 text-center text-xs font-bold transition sm:justify-start sm:gap-2 sm:px-4 sm:text-sm ${
                active
                  ? "bg-farm text-white shadow-md shadow-farm/20"
                  : "border border-stone-200 bg-white text-slate-muted hover:border-farm/40 hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Contacted Users */}
      {activeTab === "overview" && (
        <div className="mt-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground">
                Users Contacted ({store.contactCount})
              </h2>
              <p className="text-xs text-slate-muted">
                Every WhatsApp inquiry from Quick Order, the Contact Us form, or
                the Selection page is recorded here.
              </p>
            </div>
          </div>

          {store.contactSubmissions.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-muted">
              No users have submitted a contact inquiry yet. Submit one from{" "}
              <span className="font-semibold text-farm">/contact</span> or the
              Selection Drawer to test!
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-stone-200 bg-cream/60 text-xs font-bold uppercase text-slate-muted">
                    <th className="rounded-tl-xl px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Phone &amp; Pincode</th>
                    <th className="px-4 py-3">Address</th>
                    <th className="px-4 py-3">Products &amp; Measurements</th>
                    <th className="rounded-tr-xl px-4 py-3">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {store.contactSubmissions.map((entry) => (
                    <tr key={entry.id} className="hover:bg-farm-soft/20">
                      <td className="px-4 py-3 font-semibold text-foreground">
                        {entry.name}
                        <span className="mt-0.5 block text-[11px] font-normal text-farm">
                          {entry.source === "contact-form"
                            ? "Contact Form"
                            : entry.source === "quick-order"
                            ? "Quick Order"
                            : "Basket Checkout"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-mono text-xs font-bold text-foreground">
                          {entry.phone}
                        </span>
                        <span className="block text-xs text-slate-muted">
                          PIN: {entry.pincode}
                        </span>
                      </td>
                      <td className="max-w-xs px-4 py-3 text-xs text-slate-muted">
                        {entry.areaOrAddress}
                      </td>
                      <td className="max-w-sm px-4 py-3 text-xs font-medium text-foreground">
                        {entry.requirementSummary}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-muted">
                        {new Date(entry.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Products & Measurements */}
      {activeTab === "products" && (
        <div className="mt-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              Update Products, Measurements &amp; Prices
            </h2>
            <button
              type="button"
              onClick={() => setShowAddProduct((v) => !v)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-farm px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-farm-dark sm:text-sm"
            >
              <Plus className="h-4 w-4" />
              {showAddProduct ? "Cancel New Product" : "Add New Product"}
            </button>
          </div>

          {showAddProduct && (
            <form
              onSubmit={handleCreateProduct}
              className="rounded-3xl border border-farm/25 bg-farm-soft/50 p-6"
            >
              <h3 className="font-serif text-xl font-bold text-farm-dark">
                Create New Dairy Product
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-6">
                <input
                  type="text"
                  required
                  placeholder="Product Name (e.g. Organic Lassi)"
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  className="min-h-[42px] rounded-xl border border-stone-200 bg-white px-3 text-sm sm:col-span-2"
                />
                <select
                  value={newProdCategory}
                  onChange={(e) =>
                    setNewProdCategory(
                      e.target.value as Exclude<ProductCategory, "All">
                    )
                  }
                  className="min-h-[42px] rounded-xl border border-stone-200 bg-white px-3 text-sm sm:col-span-2"
                >
                  {PRODUCT_CATEGORIES.filter((c) => c !== "All").map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Tagline"
                  value={newProdTagline}
                  onChange={(e) => setNewProdTagline(e.target.value)}
                  className="min-h-[42px] rounded-xl border border-stone-200 bg-white px-3 text-sm sm:col-span-2"
                />
                <input
                  type="text"
                  placeholder="Initial Measurement (e.g. 500 ml)"
                  value={newProdPackLabel}
                  onChange={(e) => setNewProdPackLabel(e.target.value)}
                  className="min-h-[42px] rounded-xl border border-stone-200 bg-white px-3 text-sm sm:col-span-3"
                />
                <input
                  type="number"
                  min={1}
                  placeholder="Price (₹)"
                  value={newProdPackPrice}
                  onChange={(e) =>
                    setNewProdPackPrice(Number(e.target.value) || 0)
                  }
                  className="min-h-[42px] rounded-xl border border-stone-200 bg-white px-3 text-sm sm:col-span-3"
                />
                <div className="sm:col-span-6">
                  <label className="mb-1 block text-xs font-bold uppercase text-farm-dark">
                    Product Image (Upload from Device or Paste URL)
                  </label>
                  <ProductImageControl
                    imageUrl={newProdImageUrl}
                    fallbackIllustration={
                      CATEGORY_DEFAULT_ILLUSTRATION[newProdCategory]
                    }
                    productName={newProdName}
                    onChange={setNewProdImageUrl}
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Short description..."
                  value={newProdDesc}
                  onChange={(e) => setNewProdDesc(e.target.value)}
                  className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm sm:col-span-6"
                />
                <textarea
                  rows={4}
                  placeholder="Detailed product matter for the Our Products page (separate paragraphs with a blank line)..."
                  value={newProdAboutMatter}
                  onChange={(e) => setNewProdAboutMatter(e.target.value)}
                  className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm leading-relaxed sm:col-span-6"
                />
              </div>
              <button
                type="submit"
                className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-farm px-5 py-2 text-sm font-bold text-white hover:bg-farm-dark"
              >
                <Plus className="h-4 w-4" />
                Save New Product
              </button>
            </form>
          )}

          <div className="grid gap-6 lg:grid-cols-2">
            {store.products.map((product) => (
              <ProductEditorCard
                key={product.id}
                product={product}
                onSave={updateProduct}
                onDelete={deleteProduct}
              />
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Valid Pincodes */}
      {activeTab === "pincodes" && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs lg:col-span-5">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              Add / Update Valid Pincode
            </h2>
            <p className="mt-1 text-xs text-slate-muted">
              Only pincodes in this list are marked as deliverable in the
              website pincode popup.
            </p>

            <form onSubmit={handleAddPincode} className="mt-5 space-y-3">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-muted">
                  6-Digit Pincode
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="e.g. 500018"
                  value={newPincode}
                  onChange={(e) =>
                    setNewPincode(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-200 bg-background px-3.5 text-sm font-bold tracking-wider focus:border-farm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-muted">
                  Area / Locality Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Sanathnagar"
                  value={newAreaName}
                  onChange={(e) => setNewAreaName(e.target.value)}
                  className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-200 bg-background px-3.5 text-sm focus:border-farm focus:outline-none"
                />
              </div>

              {pincodeMsg && (
                <p className="flex items-center gap-1.5 text-xs font-semibold text-farm-dark">
                  <CheckCircle2 className="h-4 w-4 text-farm" />
                  {pincodeMsg}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-farm px-4 py-2.5 text-sm font-bold text-white hover:bg-farm-dark"
              >
                <Plus className="h-4 w-4" />
                Save Deliverable Pincode
              </button>
            </form>
          </div>

          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs lg:col-span-7">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              Active Serviceable Pincodes ({pincodeEntries.length})
            </h2>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {pincodeEntries.map(([pin, area]) => (
                <div
                  key={pin}
                  className="flex items-center justify-between rounded-2xl border border-farm/15 bg-farm-soft/55 px-4 py-3"
                >
                  <div>
                    <p className="font-mono text-sm font-extrabold text-farm-dark">
                      {pin}
                    </p>
                    <p className="text-xs font-medium text-slate-muted">
                      {area}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deletePincode(pin)}
                    aria-label={`Remove pincode ${pin}`}
                    className="flex h-9 w-9 items-center justify-center rounded-xl text-red-600 transition hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Home Page Banners */}
      {activeTab === "banner" && (
        <div className="mt-6">
          <BannerEditorSection
            key={JSON.stringify(store.banners)}
            initialBanners={store.banners}
            onSave={updateBanners}
          />
        </div>
      )}
    </div>
  );
}
