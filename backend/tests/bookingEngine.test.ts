import test from "node:test";
import assert from "node:assert/strict";
import { buildRoomRecord } from "../src/engine/roomEngine.js";
import {
  buildHotelMetrics,
  createReservation,
  transitionBookingStatus,
} from "../src/engine/bookingEngine.js";

test("createReservation computes nights & total and transitions through check-in/out", () => {
  const room = buildRoomRecord({
    roomNumber: "301",
    name: "Garden Villa",
    tier: "PREMIERE_VILLA",
    capacity: 4,
    nightlyRateUsd: 250,
  });

  const booking = createReservation([room], [], {
    roomId: room.roomId,
    guestName: "Amina Warsame",
    guestEmail: "amina@example.com",
    guestsCount: 2,
    checkInDate: "2026-12-18",
    checkOutDate: "2026-12-21",
  });

  assert.equal(booking.nights, 3);
  assert.equal(booking.totalAmountUsd, 750);
  assert.equal(booking.status, "CONFIRMED");

  const checkedIn = transitionBookingStatus(booking, "CHECKED_IN");
  assert.equal(checkedIn.status, "CHECKED_IN");

  const checkedOut = transitionBookingStatus(checkedIn, "CHECKED_OUT");
  assert.equal(checkedOut.status, "CHECKED_OUT");

  const metrics = buildHotelMetrics([room], [checkedOut]);
  assert.equal(metrics.projectedRevenueUsd, 750);
});
