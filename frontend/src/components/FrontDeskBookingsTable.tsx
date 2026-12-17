"use client";

import type { BookingStatus, RoomBooking } from "../lib/hotelApi";

interface FrontDeskBookingsTableProps {
  bookings: RoomBooking[];
  onTransition: (bookingId: string, nextStatus: BookingStatus) => Promise<void>;
}

export function FrontDeskBookingsTable({ bookings, onTransition }: FrontDeskBookingsTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs">
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="text-base font-extrabold text-slate-950">
          Reservations &amp; Check-In / Check-Out Ledger
        </h2>
      </div>
      {bookings.length === 0 ? (
        <p className="p-6 text-center text-sm text-slate-500">No reservations recorded yet.</p>
      ) : (
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Ref</th>
              <th className="px-4 py-3">Guest</th>
              <th className="px-4 py-3">Room</th>
              <th className="px-4 py-3">Stay</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {bookings.map((b) => (
              <tr key={b.bookingId}>
                <td className="px-4 py-3 font-mono text-xs font-bold text-slate-700">
                  {b.bookingId}
                </td>
                <td className="px-4 py-3">
                  <div className="font-semibold text-slate-900">{b.guestName}</div>
                  <div className="text-xs text-slate-500">{b.guestEmail}</div>
                </td>
                <td className="px-4 py-3 text-xs font-semibold text-slate-800">
                  #{b.roomNumber} · {b.roomName}
                </td>
                <td className="px-4 py-3 text-xs text-slate-600">
                  {b.checkInDate} → {b.checkOutDate} ({b.nights}n)
                </td>
                <td className="px-4 py-3 font-bold text-slate-950">
                  ${b.totalAmountUsd.toFixed(2)}
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-800">
                    {b.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1.5">
                    {b.status === "CONFIRMED" && (
                      <>
                        <button
                          type="button"
                          onClick={() => onTransition(b.bookingId, "CHECKED_IN")}
                          className="rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-emerald-700"
                        >
                          Check In
                        </button>
                        <button
                          type="button"
                          onClick={() => onTransition(b.bookingId, "CANCELLED")}
                          className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-700 hover:bg-rose-100"
                        >
                          Cancel
                        </button>
                      </>
                    )}
                    {b.status === "CHECKED_IN" && (
                      <button
                        type="button"
                        onClick={() => onTransition(b.bookingId, "CHECKED_OUT")}
                        className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white hover:bg-slate-800"
                      >
                        Check Out
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
