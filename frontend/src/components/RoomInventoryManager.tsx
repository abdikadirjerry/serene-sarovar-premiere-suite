"use client";

import { useState } from "react";
import type { HotelRoom, RoomOperationalStatus, RoomTier } from "../lib/hotelApi";

interface RoomInventoryManagerProps {
  rooms: HotelRoom[];
  onCreateRoom: (input: {
    roomNumber: string;
    name: string;
    tier: RoomTier;
    capacity: number;
    nightlyRateUsd: number;
    amenities: string[];
  }) => Promise<void>;
  onToggleStatus: (roomId: string, status: RoomOperationalStatus) => Promise<void>;
}

export function RoomInventoryManager({
  rooms,
  onCreateRoom,
  onToggleStatus,
}: RoomInventoryManagerProps) {
  const [roomNumber, setRoomNumber] = useState("501");
  const [name, setName] = useState("Sunset Terrace Suite");
  const [tier, setTier] = useState<RoomTier>("LAKEVIEW_SUITE");
  const [capacity, setCapacity] = useState(3);
  const [nightlyRateUsd, setNightlyRateUsd] = useState(210);
  const [saving, setSaving] = useState(false);

  async function handleAddRoom(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !roomNumber.trim() || saving) return;
    setSaving(true);
    try {
      await onCreateRoom({
        roomNumber,
        name,
        tier,
        capacity,
        nightlyRateUsd,
        amenities: ["Terrace View", "Espresso Bar", "High-Speed Wi-Fi"],
      });
      setRoomNumber("");
      setName("");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <form
        onSubmit={handleAddRoom}
        className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs lg:col-span-5"
      >
        <h2 className="text-base font-extrabold text-slate-950">Add Hotel Room / Suite</h2>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="text"
            value={roomNumber}
            onChange={(e) => setRoomNumber(e.target.value)}
            placeholder="Room #"
            required
            className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
          <select
            value={tier}
            onChange={(e) => setTier(e.target.value as RoomTier)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="DELUXE">DELUXE</option>
            <option value="LAKEVIEW_SUITE">LAKEVIEW_SUITE</option>
            <option value="PREMIERE_VILLA">PREMIERE_VILLA</option>
            <option value="ROYAL_PENTHOUSE">ROYAL_PENTHOUSE</option>
          </select>
        </div>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Suite or room title..."
          required
          className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min={1}
            max={10}
            value={capacity}
            onChange={(e) => setCapacity(Number(e.target.value))}
            aria-label="Max guests"
            className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="number"
            min={20}
            step="5"
            value={nightlyRateUsd}
            onChange={(e) => setNightlyRateUsd(Number(e.target.value))}
            aria-label="Nightly rate USD"
            className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="w-full rounded-xl bg-amber-600 py-2.5 text-sm font-bold text-white hover:bg-amber-700"
        >
          {saving ? "Saving Room..." : "Add Room to Inventory"}
        </button>
      </form>

      <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs lg:col-span-7">
        <h2 className="text-base font-extrabold text-slate-950">Room Status &amp; Housekeeping</h2>
        {rooms.map((room) => (
          <div
            key={room.roomId}
            className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
          >
            <div>
              <p className="text-sm font-bold text-slate-900">
                #{room.roomNumber} · {room.name}
              </p>
              <p className="text-xs text-slate-500">
                {room.tier} · Max {room.capacity} guests · ${room.nightlyRateUsd}/night
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onToggleStatus(
                  room.roomId,
                  room.status === "AVAILABLE" ? "MAINTENANCE" : "AVAILABLE"
                )
              }
              className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                room.status === "AVAILABLE"
                  ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                  : "bg-amber-100 text-amber-900 hover:bg-amber-200"
              }`}
            >
              {room.status}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
