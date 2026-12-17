"use client";

import React from "react";
import { MapPin } from "lucide-react";

interface DeliverablePincodesListProps {
  pincodes: Record<string, string>;
  selectedPincode?: string;
  onSelectPincode: (pincode: string) => void;
}

/** Displays clickable deliverable pincode chips from the active store list. */
export function DeliverablePincodesList({
  pincodes,
  selectedPincode,
  onSelectPincode,
}: DeliverablePincodesListProps) {
  const entries = Object.entries(pincodes).sort(([a], [b]) =>
    a.localeCompare(b)
  );

  if (entries.length === 0) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-farm/15 bg-farm-soft/40 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-farm-dark">
          <MapPin className="h-3.5 w-3.5 text-farm" />
          Deliverable Pincodes ({entries.length})
        </span>
        <span className="text-[11px] font-medium text-slate-muted">
          Tap to select
        </span>
      </div>
      <div className="mt-2.5 flex max-h-32 flex-wrap gap-1.5 overflow-y-auto pr-0.5">
        {entries.map(([pin, area]) => {
          const isSelected = selectedPincode === pin;
          return (
            <button
              key={pin}
              type="button"
              onClick={() => onSelectPincode(pin)}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-xs transition ${
                isSelected
                  ? "border-farm bg-farm font-semibold text-white shadow-2xs"
                  : "border-farm/20 bg-white font-medium text-foreground hover:border-farm hover:bg-farm-soft"
              }`}
            >
              <span className="font-bold">{pin}</span>
              <span
                className={isSelected ? "text-white/85" : "text-slate-muted"}
              >
                · {area}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
