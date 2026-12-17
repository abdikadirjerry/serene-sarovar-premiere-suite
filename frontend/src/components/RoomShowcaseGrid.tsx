"use client";

import type { HotelRoom } from "../lib/hotelApi";

interface RoomShowcaseGridProps {
  rooms: HotelRoom[];
  selectedRoomId: string | null;
  onSelectRoom: (room: HotelRoom) => void;
}

export function RoomShowcaseGrid({
  rooms,
  selectedRoomId,
  onSelectRoom,
}: RoomShowcaseGridProps) {
  if (rooms.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
        No rooms match your selected dates, guest count, or suite tier. Try widening your dates.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {rooms.map((room) => {
        const isSelected = room.roomId === selectedRoomId;
        return (
          <article
            key={room.roomId}
            className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-2xs transition ${
              isSelected ? "border-amber-600 ring-2 ring-amber-500/30" : "border-slate-200"
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-bold uppercase text-slate-700">
                  {room.tier.replace("_", " ")} · Room {room.roomNumber}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  Up to {room.capacity} guests
                </span>
              </div>

              <h3 className="mt-3 text-lg font-bold text-slate-950">{room.name}</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {room.amenities.map((amenity) => (
                  <span
                    key={amenity}
                    className="rounded-full bg-slate-50 px-2.5 py-0.5 text-xs text-slate-600 ring-1 ring-slate-200"
                  >
                    {amenity}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <div>
                <span className="text-xl font-extrabold text-slate-950">
                  ${room.nightlyRateUsd.toFixed(0)}
                </span>
                <span className="text-xs text-slate-500"> / night</span>
              </div>
              <button
                type="button"
                onClick={() => onSelectRoom(room)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  isSelected
                    ? "bg-amber-600 text-white"
                    : "bg-slate-950 text-white hover:bg-slate-800"
                }`}
              >
                {isSelected ? "Selected for Booking" : "Reserve Suite"}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
