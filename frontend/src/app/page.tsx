"use client";

import { useCallback, useEffect, useState } from "react";
import { AvailabilitySearchBar } from "../components/AvailabilitySearchBar";
import { FrontDeskBookingsTable } from "../components/FrontDeskBookingsTable";
import { HotelKpiCards } from "../components/HotelKpiCards";
import { HotelNavbar } from "../components/HotelNavbar";
import { ReservationFormCard } from "../components/ReservationFormCard";
import { RoomInventoryManager } from "../components/RoomInventoryManager";
import { RoomShowcaseGrid } from "../components/RoomShowcaseGrid";
import {
  createBooking,
  createRoom,
  fetchBookings,
  fetchHotelHealth,
  fetchRooms,
  setRoomOperationalStatus,
  updateBookingStatus,
  type BookingStatus,
  type HotelMetrics,
  type HotelRoom,
  type RoomBooking,
  type RoomOperationalStatus,
  type RoomTier,
} from "../lib/hotelApi";

export default function SereneSarovarPage() {
  const [activeTab, setActiveTab] = useState<"BOOKING" | "MANAGEMENT">("BOOKING");
  const [storageMode, setStorageMode] = useState<"mongodb" | "memory">("memory");
  const [metrics, setMetrics] = useState<HotelMetrics>({
    totalRooms: 0,
    availableRooms: 0,
    activeBookings: 0,
    projectedRevenueUsd: 0,
  });
  const [availableRooms, setAvailableRooms] = useState<HotelRoom[]>([]);
  const [allRooms, setAllRooms] = useState<HotelRoom[]>([]);
  const [bookings, setBookings] = useState<RoomBooking[]>([]);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);

  const [checkIn, setCheckIn] = useState("2026-12-20");
  const [checkOut, setCheckOut] = useState("2026-12-23");
  const [guests, setGuests] = useState(2);
  const [tier, setTier] = useState<"ALL" | RoomTier>("ALL");
  const [notice, setNotice] = useState<string | null>(null);

  const refreshHotel = useCallback(async () => {
    const [health, filteredRooms, fullRooms, bookingList] = await Promise.all([
      fetchHotelHealth(),
      fetchRooms({ tier, checkIn, checkOut, guests }),
      fetchRooms(),
      fetchBookings(),
    ]);
    setStorageMode(health.storageMode);
    setMetrics(health.metrics);
    setAvailableRooms(filteredRooms);
    setAllRooms(fullRooms);
    setBookings(bookingList);
    if (filteredRooms.length > 0 && !filteredRooms.some((r) => r.roomId === selectedRoomId)) {
      setSelectedRoomId(filteredRooms[0].roomId);
    }
  }, [tier, checkIn, checkOut, guests, selectedRoomId]);

  useEffect(() => {
    refreshHotel().catch((err) => setNotice(err.message));
  }, [refreshHotel]);

  async function handleBook(input: {
    roomId: string;
    guestName: string;
    guestEmail: string;
    guestsCount: number;
    checkInDate: string;
    checkOutDate: string;
  }) {
    const created = await createBooking(input);
    setNotice(
      `Reservation ${created.bookingId} confirmed for ${created.guestName} (Room #${created.roomNumber}, $${created.totalAmountUsd.toFixed(2)})`
    );
    await refreshHotel();
  }

  async function handleTransition(bookingId: string, nextStatus: BookingStatus) {
    const updated = await updateBookingStatus(bookingId, nextStatus);
    setNotice(`Booking ${updated.bookingId} updated to ${updated.status}`);
    await refreshHotel();
  }

  async function handleCreateRoom(input: {
    roomNumber: string;
    name: string;
    tier: RoomTier;
    capacity: number;
    nightlyRateUsd: number;
    amenities: string[];
  }) {
    const room = await createRoom(input);
    setNotice(`Added Room #${room.roomNumber} (${room.name}) to inventory`);
    await refreshHotel();
  }

  async function handleToggleRoomStatus(roomId: string, status: RoomOperationalStatus) {
    const room = await setRoomOperationalStatus(roomId, status);
    setNotice(`Room #${room.roomNumber} marked as ${room.status}`);
    await refreshHotel();
  }

  const selectedRoom = availableRooms.find((r) => r.roomId === selectedRoomId) || null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <HotelNavbar
        storageMode={storageMode}
        activeTab={activeTab}
        onChangeTab={setActiveTab}
      />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6">
        <section className="rounded-3xl bg-slate-950 p-6 text-white sm:p-8">
          <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-300">
            Serene Sarovar Premiere
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Timeless Hospitality &amp; Seamless Front-Desk Management
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Search live room availability by stay dates and guest count, reserve suites with automatic conflict checks, and manage guest check-ins.
          </p>
        </section>

        {notice && (
          <div className="flex items-center justify-between rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-950">
            <span>{notice}</span>
            <button type="button" onClick={() => setNotice(null)} className="underline">
              Dismiss
            </button>
          </div>
        )}

        <HotelKpiCards metrics={metrics} />

        {activeTab === "BOOKING" ? (
          <div className="space-y-6">
            <AvailabilitySearchBar
              checkIn={checkIn}
              checkOut={checkOut}
              guests={guests}
              tier={tier}
              onChangeCheckIn={setCheckIn}
              onChangeCheckOut={setCheckOut}
              onChangeGuests={setGuests}
              onChangeTier={setTier}
              onSearch={() => refreshHotel()}
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <RoomShowcaseGrid
                  rooms={availableRooms}
                  selectedRoomId={selectedRoomId}
                  onSelectRoom={(r) => setSelectedRoomId(r.roomId)}
                />
              </div>
              <div className="lg:col-span-4">
                <ReservationFormCard
                  selectedRoom={selectedRoom}
                  checkIn={checkIn}
                  checkOut={checkOut}
                  guestsCount={guests}
                  onBook={handleBook}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <RoomInventoryManager
              rooms={allRooms}
              onCreateRoom={handleCreateRoom}
              onToggleStatus={handleToggleRoomStatus}
            />
            <FrontDeskBookingsTable bookings={bookings} onTransition={handleTransition} />
          </div>
        )}
      </main>
    </div>
  );
}
