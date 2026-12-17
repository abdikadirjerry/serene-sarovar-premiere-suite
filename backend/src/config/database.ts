import { MongoClient, type Collection } from "mongodb";
import { createInitialRooms } from "../seed/seedData.js";
import type { HotelRoom, RoomBooking, RoomOperationalStatus } from "../types/hotel.js";

export type StorageMode = "mongodb" | "memory";

let mode: StorageMode = "memory";
let roomsCol: Collection<HotelRoom> | null = null;
let bookingsCol: Collection<RoomBooking> | null = null;

let memoryRooms: HotelRoom[] = createInitialRooms();
let memoryBookings: RoomBooking[] = [];

export async function connectHotelDatabase(): Promise<StorageMode> {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
  const dbName = process.env.MONGODB_DB || "serene_sarovar_premiere";

  try {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 1800 });
    await client.connect();
    const db = client.db(dbName);
    roomsCol = db.collection<HotelRoom>("rooms");
    bookingsCol = db.collection<RoomBooking>("bookings");

    const count = await roomsCol.countDocuments();
    if (count === 0) {
      await roomsCol.insertMany(createInitialRooms());
    }
    mode = "mongodb";
  } catch {
    mode = "memory";
    roomsCol = null;
    bookingsCol = null;
  }
  return mode;
}

export function getStorageMode(): StorageMode {
  return mode;
}

export async function listRooms(): Promise<HotelRoom[]> {
  if (mode === "mongodb" && roomsCol) {
    return roomsCol.find({}, { projection: { _id: 0 } }).toArray();
  }
  return [...memoryRooms];
}

export async function insertRoom(room: HotelRoom): Promise<HotelRoom> {
  if (mode === "mongodb" && roomsCol) {
    await roomsCol.insertOne({ ...room });
    return room;
  }
  memoryRooms.unshift(room);
  return room;
}

export async function updateRoomStatus(
  roomId: string,
  status: RoomOperationalStatus
): Promise<HotelRoom | null> {
  if (mode === "mongodb" && roomsCol) {
    await roomsCol.updateOne({ roomId }, { $set: { status } });
    return roomsCol.findOne({ roomId }, { projection: { _id: 0 } });
  }
  const target = memoryRooms.find((r) => r.roomId === roomId);
  if (!target) return null;
  target.status = status;
  return target;
}

export async function listBookings(): Promise<RoomBooking[]> {
  if (mode === "mongodb" && bookingsCol) {
    return bookingsCol.find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).toArray();
  }
  return [...memoryBookings];
}

export async function insertBooking(booking: RoomBooking): Promise<RoomBooking> {
  if (mode === "mongodb" && bookingsCol) {
    await bookingsCol.insertOne({ ...booking });
    return booking;
  }
  memoryBookings.unshift(booking);
  return booking;
}

export async function saveBookingState(updated: RoomBooking): Promise<RoomBooking | null> {
  if (mode === "mongodb" && bookingsCol) {
    await bookingsCol.updateOne({ bookingId: updated.bookingId }, { $set: { status: updated.status } });
    return bookingsCol.findOne({ bookingId: updated.bookingId }, { projection: { _id: 0 } });
  }
  const idx = memoryBookings.findIndex((b) => b.bookingId === updated.bookingId);
  if (idx === -1) return null;
  memoryBookings[idx] = updated;
  return updated;
}
