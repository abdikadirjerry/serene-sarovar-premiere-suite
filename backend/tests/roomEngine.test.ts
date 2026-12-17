import test from "node:test";
import assert from "node:assert/strict";
import { buildRoomRecord, findAvailableRooms } from "../src/engine/roomEngine.js";

test("findAvailableRooms filters by tier, capacity, and overlapping stay dates", () => {
  const r1 = buildRoomRecord({ roomNumber: "101", name: "Deluxe Room", tier: "DELUXE", capacity: 2, nightlyRateUsd: 100 });
  const r2 = buildRoomRecord({ roomNumber: "201", name: "Lakeview Suite", tier: "LAKEVIEW_SUITE", capacity: 4, nightlyRateUsd: 200 });

  const busyBookings = [
    {
      bookingId: "BKG-1",
      roomId: r2.roomId,
      roomNumber: r2.roomNumber,
      roomName: r2.name,
      guestName: "Guest One",
      guestEmail: "g1@example.com",
      guestsCount: 2,
      checkInDate: "2026-12-20",
      checkOutDate: "2026-12-24",
      nights: 4,
      nightlyRateUsd: 200,
      totalAmountUsd: 800,
      status: "CONFIRMED" as const,
      createdAt: new Date().toISOString(),
    },
  ];

  // Overlapping Dec 22-25 excludes r2
  const overlapRes = findAvailableRooms([r1, r2], busyBookings, {
    checkIn: "2026-12-22",
    checkOut: "2026-12-25",
    guests: 1,
  });
  assert.equal(overlapRes.length, 1);
  assert.equal(overlapRes[0].roomId, r1.roomId);

  // Non-overlapping Dec 24-27 includes r2 again
  const clearRes = findAvailableRooms([r1, r2], busyBookings, {
    checkIn: "2026-12-24",
    checkOut: "2026-12-27",
    guests: 3,
  });
  assert.equal(clearRes.length, 1);
  assert.equal(clearRes[0].roomId, r2.roomId);
});
