"use client";

import { useState } from "react";
import type { HotelRoom } from "../lib/hotelApi";

interface ReservationFormCardProps {
  selectedRoom: HotelRoom | null;
  checkIn: string;
  checkOut: string;
  guestsCount: number;
  onBook: (input: {
    roomId: string;
    guestName: string;
    guestEmail: string;
    guestsCount: number;
    checkInDate: string;
    checkOutDate: string;
  }) => Promise<void>;
}

export function ReservationFormCard({
  selectedRoom,
  checkIn,
  checkOut,
  guestsCount,
  onBook,
}: ReservationFormCardProps) {
  const [guestName, setGuestName] = useState("Abdikadir");
  const [guestEmail, setGuestEmail] = useState("guest@serenesarovar.com");
  const [submitting, setSubmitting] = useState(false);

  const nights = Math.max(
    1,
    Math.round((Date.parse(checkOut) - Date.parse(checkIn)) / (1000 * 60 * 60 * 24)) || 1
  );
  const estimateUsd = selectedRoom ? selectedRoom.nightlyRateUsd * nights : 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedRoom || submitting) return;
    setSubmitting(true);
    try {
      await onBook({
        roomId: selectedRoom.roomId,
        guestName,
        guestEmail,
        guestsCount,
        checkInDate: checkIn,
        checkOutDate: checkOut,
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
    >
      <h2 className="text-base font-extrabold text-slate-950">Instant Guest Reservation</h2>

      {selectedRoom ? (
        <div className="rounded-xl bg-amber-50/80 p-3.5 ring-1 ring-amber-200">
          <p className="text-xs font-bold uppercase text-amber-900">
            Room {selectedRoom.roomNumber} · {selectedRoom.name}
          </p>
          <p className="mt-1 text-xs text-slate-700">
            {checkIn} → {checkOut} ({nights} {nights === 1 ? "night" : "nights"}) · {guestsCount}{" "}
            {guestsCount === 1 ? "guest" : "guests"}
          </p>
          <p className="mt-1.5 text-lg font-extrabold text-slate-950">
            Estimated Total: ${estimateUsd.toFixed(2)}
          </p>
        </div>
      ) : (
        <p className="rounded-xl bg-slate-50 p-3.5 text-xs text-slate-500">
          Select a suite or room on the left to complete your reservation.
        </p>
      )}

      <div>
        <label className="block text-xs font-semibold text-slate-700">Guest Full Name</label>
        <input
          type="text"
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
          required
          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700">Confirmation Email</label>
        <input
          type="email"
          value={guestEmail}
          onChange={(e) => setGuestEmail(e.target.value)}
          required
          className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <button
        type="submit"
        disabled={!selectedRoom || submitting}
        className="w-full rounded-xl bg-slate-950 py-2.5 text-sm font-bold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {submitting ? "Confirming Stay..." : "Confirm Reservation"}
      </button>
    </form>
  );
}
