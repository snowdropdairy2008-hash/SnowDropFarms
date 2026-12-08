"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { DELIVERY_FREQUENCIES, DeliveryFrequency } from "@/data/dairyConfig";

interface DeliveryTypeSelectProps {
  value: DeliveryFrequency;
  onChange: (freq: DeliveryFrequency) => void;
  variant?: "card" | "compact";
  label?: string;
}

export function DeliveryTypeSelect({
  value,
  onChange,
  variant = "card",
  label = "Delivery Type",
}: DeliveryTypeSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      {variant === "card" ? (
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className={`flex min-h-[40px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-1.5 text-left transition ${
            open
              ? "border-farm bg-white ring-2 ring-farm/15"
              : "border-stone-200 bg-background hover:border-farm/40 hover:bg-white"
          }`}
        >
          <span className="text-[11px] font-semibold text-slate-muted">
            {label}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-farm-dark">
            <span>{value}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-farm transition-transform duration-200 ${
                open ? "rotate-180" : ""
              }`}
            />
          </span>
        </button>
      ) : (
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border px-3 py-1 text-xs font-semibold transition ${
            open
              ? "border-farm bg-farm-soft text-farm-dark ring-2 ring-farm/15"
              : "border-farm/20 bg-farm-soft text-farm-dark hover:border-farm/40"
          }`}
        >
          <span>{value}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 text-farm transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      )}

      {open && (
        <ul
          role="listbox"
          aria-label={label}
          className={`absolute z-30 mt-1.5 overflow-hidden rounded-2xl border border-farm/15 bg-white p-1.5 shadow-xl shadow-farm/10 ${
            variant === "card" ? "left-0 right-0" : "left-0 min-w-[180px]"
          }`}
        >
          {DELIVERY_FREQUENCIES.map((freq) => {
            const active = freq === value;
            return (
              <li key={freq} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(freq);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold transition ${
                    active
                      ? "bg-farm-soft text-farm-dark"
                      : "text-foreground hover:bg-cream/70"
                  }`}
                >
                  <span>{freq}</span>
                  {active && <Check className="h-3.5 w-3.5 text-farm" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
