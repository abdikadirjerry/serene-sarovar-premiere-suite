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
