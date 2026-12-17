"use client";

import type { RoomTier } from "../lib/hotelApi";

interface AvailabilitySearchBarProps {
  checkIn: string;
  checkOut: string;
  guests: number;
  tier: "ALL" | RoomTier;
  onChangeCheckIn: (val: string) => void;
  onChangeCheckOut: (val: string) => void;
  onChangeGuests: (val: number) => void;
  onChangeTier: (val: "ALL" | RoomTier) => void;
  onSearch: () => void;
}

export function AvailabilitySearchBar({
  checkIn,
  checkOut,
  guests,
  tier,
  onChangeCheckIn,
  onChangeCheckOut,
  onChangeGuests,
  onChangeTier,
  onSearch,
}: AvailabilitySearchBarProps) {
  return (
    <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:grid-cols-2 lg:grid-cols-5">
      <div>
        <label className="block text-[11px] font-bold uppercase text-slate-500">Check-In</label>
        <input
          type="date"
          value={checkIn}
          onChange={(e) => onChangeCheckIn(e.target.value)}
          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
        />
      </div>
      <div>
        <label className="block text-[11px] font-bold uppercase text-slate-500">Check-Out</label>
        <input
          type="date"
          value={checkOut}
          onChange={(e) => onChangeCheckOut(e.target.value)}
          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
        />
      </div>
      <div>
        <label className="block text-[11px] font-bold uppercase text-slate-500">Guests</label>
        <input
          type="number"
          min={1}
          max={8}
          value={guests}
          onChange={(e) => onChangeGuests(Number(e.target.value) || 1)}
          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900"
        />
      </div>
      <div>
        <label className="block text-[11px] font-bold uppercase text-slate-500">Suite Tier</label>
        <select
          value={tier}
          onChange={(e) => onChangeTier(e.target.value as "ALL" | RoomTier)}
          className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
        >
          <option value="ALL">All Tiers</option>
          <option value="DELUXE">Deluxe</option>
          <option value="LAKEVIEW_SUITE">Lakeview Suite</option>
          <option value="PREMIERE_VILLA">Premiere Villa</option>
          <option value="ROYAL_PENTHOUSE">Royal Penthouse</option>
        </select>
      </div>
      <div className="flex items-end">
        <button
          type="button"
          onClick={onSearch}
          className="w-full rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-amber-700"
        >
          Check Availability
        </button>
      </div>
    </div>
  );
}
