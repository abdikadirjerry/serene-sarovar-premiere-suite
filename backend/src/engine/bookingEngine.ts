import crypto from "node:crypto";
import type { BookingStatus, HotelMetrics, HotelRoom, RoomBooking } from "../types/hotel.js";
import { rangesOverlap } from "./roomEngine.js";

const ALLOWED_TRANSITIONS: Record<BookingStatus, BookingStatus[]> = {
  CONFIRMED: ["CHECKED_IN", "CANCELLED"],
  CHECKED_IN: ["CHECKED_OUT"],
  CHECKED_OUT: [],
  CANCELLED: [],
};

export function calculateNights(checkInDate: string, checkOutDate: string): number {
  const start = Date.parse(checkInDate);
  const end = Date.parse(checkOutDate);
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) {
    throw new Error("Check-out date must be after check-in date");
  }
  return Math.round((end - start) / (1000 * 60 * 60 * 24));
}

export function createReservation(
  rooms: HotelRoom[],
  existingBookings: RoomBooking[],
  input: {
    roomId: string;
    guestName: string;
    guestEmail: string;
    guestsCount: number;
    checkInDate: string;
    checkOutDate: string;
  }
): RoomBooking {
  const guestName = input.guestName.trim();
  const guestEmail = input.guestEmail.trim();
  if (!guestName) throw new Error("Guest name is required");
  if (!guestEmail || !guestEmail.includes("@")) throw new Error("Valid guest email is required");

  const room = rooms.find((r) => r.roomId === input.roomId);
  if (!room) throw new Error("Selected room not found");
  if (room.status !== "AVAILABLE") throw new Error(`Room ${room.roomNumber} is currently in maintenance`);

  const guestsCount = Number(input.guestsCount);
  if (!Number.isInteger(guestsCount) || guestsCount <= 0 || guestsCount > room.capacity) {
    throw new Error(`Guest count must be between 1 and ${room.capacity} for ${room.name}`);
  }

  const nights = calculateNights(input.checkInDate, input.checkOutDate);
  const hasConflict = existingBookings.some(
    (b) =>
      b.roomId === room.roomId &&
      b.status !== "CANCELLED" &&
      b.status !== "CHECKED_OUT" &&
      rangesOverlap(input.checkInDate, input.checkOutDate, b.checkInDate, b.checkOutDate)
  );
  if (hasConflict) {
    throw new Error(`Room ${room.roomNumber} is already reserved for those dates`);
  }

  const totalAmountUsd = Number((nights * room.nightlyRateUsd).toFixed(2));
  return {
    bookingId: `BKG-${crypto.randomBytes(3).toString("hex").toUpperCase()}`,
    roomId: room.roomId,
    roomNumber: room.roomNumber,
    roomName: room.name,
    guestName,
    guestEmail,
    guestsCount,
    checkInDate: input.checkInDate,
    checkOutDate: input.checkOutDate,
    nights,
    nightlyRateUsd: room.nightlyRateUsd,
    totalAmountUsd,
    status: "CONFIRMED",
    createdAt: new Date().toISOString(),
  };
}

export function transitionBookingStatus(booking: RoomBooking, nextStatus: BookingStatus): RoomBooking {
  const allowed = ALLOWED_TRANSITIONS[booking.status] || [];
  if (!allowed.includes(nextStatus)) {
    throw new Error(`Cannot transition booking from ${booking.status} to ${nextStatus}`);
  }
  return { ...booking, status: nextStatus };
}

export function buildHotelMetrics(rooms: HotelRoom[], bookings: RoomBooking[]): HotelMetrics {
  const activeBookings = bookings.filter((b) => b.status === "CONFIRMED" || b.status === "CHECKED_IN");
  const occupiedRoomIds = new Set(
    bookings.filter((b) => b.status === "CHECKED_IN").map((b) => b.roomId)
  );
  const availableRooms = rooms.filter(
    (r) => r.status === "AVAILABLE" && !occupiedRoomIds.has(r.roomId)
  ).length;
  const projectedRevenueUsd = Number(
    bookings
      .filter((b) => b.status !== "CANCELLED")
      .reduce((sum, b) => sum + b.totalAmountUsd, 0)
      .toFixed(2)
  );

  return {
    totalRooms: rooms.length,
    availableRooms,
    activeBookings: activeBookings.length,
    projectedRevenueUsd,
  };
}
