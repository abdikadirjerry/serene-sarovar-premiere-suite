import type { HotelMetrics } from "../lib/hotelApi";

export function HotelKpiCards({ metrics }: { metrics: HotelMetrics }) {
  const items = [
    { label: "Total Rooms", value: String(metrics.totalRooms) },
    { label: "Available Right Now", value: String(metrics.availableRooms) },
    { label: "Active Stays & Bookings", value: String(metrics.activeBookings) },
    { label: "Projected Revenue", value: `$${metrics.projectedRevenueUsd.toFixed(2)}` },
  ];

  return (
    <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {item.label}
          </p>
          <p className="mt-1.5 text-2xl font-extrabold text-slate-950">{item.value}</p>
        </div>
      ))}
    </section>
  );
}
