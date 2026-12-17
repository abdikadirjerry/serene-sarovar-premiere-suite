export type RoomTier = "DELUXE" | "LAKEVIEW_SUITE" | "PREMIERE_VILLA" | "ROYAL_PENTHOUSE";
export type RoomOperationalStatus = "AVAILABLE" | "MAINTENANCE";
export type BookingStatus = "CONFIRMED" | "CHECKED_IN" | "CHECKED_OUT" | "CANCELLED";

export interface HotelRoom {
  roomId: string;
  roomNumber: string;
  name: string;
  tier: RoomTier;
  capacity: number;
  nightlyRateUsd: number;
  amenities: string[];
  status: RoomOperationalStatus;
  createdAt: string;
}

export interface RoomBooking {
  bookingId: string;
  roomId: string;
  roomNumber: string;
  roomName: string;
  guestName: string;
  guestEmail: string;
  guestsCount: number;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  nightlyRateUsd: number;
  totalAmountUsd: number;
  status: BookingStatus;
  createdAt: string;
}

export interface HotelMetrics {
  totalRooms: number;
  availableRooms: number;
  activeBookings: number;
  projectedRevenueUsd: number;
}

const API_BASE = process.env.NEXT_PUBLIC_HOTEL_API_URL || "http://127.0.0.1:4165";

export async function fetchHotelHealth(): Promise<{
  hotel: string;
  storageMode: "mongodb" | "memory";
  metrics: HotelMetrics;
}> {
  const res = await fetch(`${API_BASE}/api/hotel/health`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch hotel health");
  return res.json();
}

export async function fetchRooms(params?: {
  tier?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}): Promise<HotelRoom[]> {
  const qs = new URLSearchParams();
  if (params?.tier && params.tier !== "ALL") qs.set("tier", params.tier);
  if (params?.checkIn) qs.set("checkIn", params.checkIn);
  if (params?.checkOut) qs.set("checkOut", params.checkOut);
  if (params?.guests) qs.set("guests", String(params.guests));
  const suffix = qs.toString() ? `?${qs.toString()}` : "";
  const res = await fetch(`${API_BASE}/api/hotel/rooms${suffix}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch rooms");
  const data = await res.json();
  return data.rooms;
}

export async function createRoom(input: {
  roomNumber: string;
  name: string;
  tier: RoomTier;
  capacity: number;
  nightlyRateUsd: number;
  amenities: string[];
}): Promise<HotelRoom> {
  const res = await fetch(`${API_BASE}/api/hotel/rooms`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to add room");
  return data.room;
}

export async function setRoomOperationalStatus(
  roomId: string,
  status: RoomOperationalStatus
): Promise<HotelRoom> {
  const res = await fetch(`${API_BASE}/api/hotel/rooms/${roomId}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to update room status");
  return data.room;
}

export async function fetchBookings(): Promise<RoomBooking[]> {
  const res = await fetch(`${API_BASE}/api/hotel/bookings`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch bookings");
  const data = await res.json();
  return data.bookings;
}

export async function createBooking(input: {
  roomId: string;
  guestName: string;
  guestEmail: string;
  guestsCount: number;
  checkInDate: string;
  checkOutDate: string;
}): Promise<RoomBooking> {
  const res = await fetch(`${API_BASE}/api/hotel/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to create reservation");
  return data.booking;
}

export async function updateBookingStatus(
  bookingId: string,
  status: BookingStatus
): Promise<RoomBooking> {
  const res = await fetch(`${API_BASE}/api/hotel/bookings/${bookingId}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to update booking");
  return data.booking;
}
