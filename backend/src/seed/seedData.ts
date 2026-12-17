import { buildRoomRecord } from "../engine/roomEngine.js";
import type { HotelRoom } from "../types/hotel.js";

export function createInitialRooms(): HotelRoom[] {
  return [
    buildRoomRecord({
      roomNumber: "101",
      name: "Courtyard Deluxe King",
      tier: "DELUXE",
      capacity: 2,
      nightlyRateUsd: 115,
      amenities: ["King Bed", "Courtyard View", "Espresso Bar", "Fiber Wi-Fi"],
    }),
    buildRoomRecord({
      roomNumber: "204",
      name: "Sarovar Lakeview Suite",
      tier: "LAKEVIEW_SUITE",
      capacity: 3,
      nightlyRateUsd: 185,
      amenities: ["Private Balcony", "Soaking Tub", "Lounge Seating", "Breakfast"],
    }),
    buildRoomRecord({
      roomNumber: "302",
      name: "Lotus Premiere Garden Villa",
      tier: "PREMIERE_VILLA",
      capacity: 4,
      nightlyRateUsd: 260,
      amenities: ["Private Plunge Patio", "Butler Pantry", "2 Bedrooms", "Airport Transfer"],
    }),
    buildRoomRecord({
      roomNumber: "401",
      name: "Serene Sarovar Royal Penthouse",
      tier: "ROYAL_PENTHOUSE",
      capacity: 6,
      nightlyRateUsd: 420,
      amenities: ["Panoramic Terrace", "Dining Salon", "Jacuzzi", "Chauffeur Service"],
    }),
  ];
}
