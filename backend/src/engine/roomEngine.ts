import crypto from "node:crypto";
import type { HotelRoom, RoomBooking, RoomOperationalStatus, RoomTier } from "../types/hotel.js";

const VALID_TIERS: RoomTier[] = ["DELUXE", "LAKEVIEW_SUITE", "PREMIERE_VILLA", "ROYAL_PENTHOUSE"];

export function isValidTier(value: unknown): value is RoomTier {
  return typeof value === "string" && VALID_TIERS.includes(value as RoomTier);
}

export function buildRoomRecord(input: {
  roomNumber: string;
  name: string;
  tier?: RoomTier;
  capacity: number;
  nightlyRateUsd: number;
  amenities?: string[];
  status?: RoomOperationalStatus;
}): HotelRoom {
  const roomNumber = input.roomNumber.trim().toUpperCase();
  const name = input.name.trim();
  if (!roomNumber) throw new Error("Room number is required");
  if (!name) throw new Error("Room name is required");
  if (!Number.isInteger(input.capacity) || input.capacity <= 0) {
    throw new Error("Room capacity must be at least 1 guest");
  }
  if (!Number.isFinite(input.nightlyRateUsd) || input.nightlyRateUsd <= 0) {
    throw new Error("Nightly rate must be greater than zero");
  }

  const suffix = crypto.randomBytes(2).toString("hex").toUpperCase();
  return {
    roomId: `RM-${suffix}`,
    roomNumber,
    name,
    tier: isValidTier(input.tier) ? input.tier : "DELUXE",
    capacity: input.capacity,
    nightlyRateUsd: Number(input.nightlyRateUsd.toFixed(2)),
    amenities:
      Array.isArray(input.amenities) && input.amenities.length > 0
        ? input.amenities.map((a) => String(a).trim()).filter(Boolean)
        : ["Rain Shower", "High-Speed Wi-Fi", "Breakfast Included"],
    status: input.status === "MAINTENANCE" ? "MAINTENANCE" : "AVAILABLE",
    createdAt: new Date().toISOString(),
  };
}

export function rangesOverlap(startA: string, endA: string, startB: string, endB: string): boolean {
  const a0 = Date.parse(startA);
  const a1 = Date.parse(endA);
  const b0 = Date.parse(startB);
  const b1 = Date.parse(endB);
  if ([a0, a1, b0, b1].some((n) => Number.isNaN(n))) return false;
  return a0 < b1 && b0 < a1;
}

export function findAvailableRooms(
  rooms: HotelRoom[],
  bookings: RoomBooking[],
  filters: {
    tier?: string;
    checkIn?: string;
    checkOut?: string;
    guests?: number;
  } = {}
): HotelRoom[] {
  const tierFilter = filters.tier && filters.tier !== "ALL" ? filters.tier.toUpperCase() : undefined;
  const minGuests = filters.guests && filters.guests > 0 ? filters.guests : 1;

  return rooms.filter((room) => {
    if (room.status !== "AVAILABLE") return false;
    if (tierFilter && room.tier !== tierFilter) return false;
    if (room.capacity < minGuests) return false;

    if (filters.checkIn && filters.checkOut) {
      const conflict = bookings.some(
        (b) =>
          b.roomId === room.roomId &&
          b.status !== "CANCELLED" &&
          b.status !== "CHECKED_OUT" &&
          rangesOverlap(filters.checkIn!, filters.checkOut!, b.checkInDate, b.checkOutDate)
      );
      if (conflict) return false;
    }

    return true;
  });
}
