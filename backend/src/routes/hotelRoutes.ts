import { Router } from "express";
import {
  getStorageMode,
  insertBooking,
  insertRoom,
  listBookings,
  listRooms,
  saveBookingState,
  updateRoomStatus,
} from "../config/database.js";
import {
  buildHotelMetrics,
  createReservation,
  transitionBookingStatus,
} from "../engine/bookingEngine.js";
import { buildRoomRecord, findAvailableRooms } from "../engine/roomEngine.js";
import type { BookingStatus, RoomOperationalStatus } from "../types/hotel.js";

export const hotelRouter = Router();

hotelRouter.get("/health", async (_req, res) => {
  const [rooms, bookings] = await Promise.all([listRooms(), listBookings()]);
  res.json({
    status: "ok",
    hotel: "Serene Sarovar Premiere",
    storageMode: getStorageMode(),
    metrics: buildHotelMetrics(rooms, bookings),
  });
});

hotelRouter.get("/rooms", async (req, res) => {
  const [rooms, bookings] = await Promise.all([listRooms(), listBookings()]);
  const tier = typeof req.query.tier === "string" ? req.query.tier : undefined;
  const checkIn = typeof req.query.checkIn === "string" ? req.query.checkIn : undefined;
  const checkOut = typeof req.query.checkOut === "string" ? req.query.checkOut : undefined;
  const guests = typeof req.query.guests === "string" ? Number(req.query.guests) : undefined;

  res.json({ rooms: findAvailableRooms(rooms, bookings, { tier, checkIn, checkOut, guests }) });
});

hotelRouter.post("/rooms", async (req, res) => {
  try {
    const room = buildRoomRecord({
      roomNumber: String(req.body?.roomNumber || ""),
      name: String(req.body?.name || ""),
      tier: req.body?.tier,
      capacity: Number(req.body?.capacity),
      nightlyRateUsd: Number(req.body?.nightlyRateUsd),
      amenities: req.body?.amenities,
    });
    await insertRoom(room);
    res.status(201).json({ room });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Failed to create room" });
  }
});

hotelRouter.patch("/rooms/:roomId/status", async (req, res) => {
  const status = req.body?.status as RoomOperationalStatus;
  if (status !== "AVAILABLE" && status !== "MAINTENANCE") {
    res.status(400).json({ error: "Status must be AVAILABLE or MAINTENANCE" });
    return;
  }
  const updated = await updateRoomStatus(req.params.roomId, status);
  if (!updated) {
    res.status(404).json({ error: "Room not found" });
    return;
  }
  res.json({ room: updated });
});

hotelRouter.get("/bookings", async (_req, res) => {
  const bookings = await listBookings();
  res.json({ bookings });
});

hotelRouter.post("/bookings", async (req, res) => {
  try {
    const [rooms, bookings] = await Promise.all([listRooms(), listBookings()]);
    const reservation = createReservation(rooms, bookings, {
      roomId: String(req.body?.roomId || ""),
      guestName: String(req.body?.guestName || ""),
      guestEmail: String(req.body?.guestEmail || ""),
      guestsCount: Number(req.body?.guestsCount || 1),
      checkInDate: String(req.body?.checkInDate || ""),
      checkOutDate: String(req.body?.checkOutDate || ""),
    });
    await insertBooking(reservation);
    res.status(201).json({ booking: reservation });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Booking failed" });
  }
});

hotelRouter.patch("/bookings/:bookingId/status", async (req, res) => {
  try {
    const bookings = await listBookings();
    const current = bookings.find((b) => b.bookingId === req.params.bookingId);
    if (!current) {
      res.status(404).json({ error: "Booking not found" });
      return;
    }
    const nextStatus = req.body?.status as BookingStatus;
    const transitioned = transitionBookingStatus(current, nextStatus);
    const saved = await saveBookingState(transitioned);
    res.json({ booking: saved });
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Status update failed" });
  }
});
