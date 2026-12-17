"use client";

interface HotelNavbarProps {
  storageMode: "mongodb" | "memory";
  activeTab: "BOOKING" | "MANAGEMENT";
  onChangeTab: (tab: "BOOKING" | "MANAGEMENT") => void;
}

export function HotelNavbar({ storageMode, activeTab, onChangeTab }: HotelNavbarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="text-lg font-extrabold tracking-tight text-slate-950">
              Serene Sarovar Premiere
            </span>
            <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold uppercase text-amber-900">
              {storageMode}
            </span>
          </div>
          <p className="text-xs text-slate-500">Suites, Villas &amp; Front-Desk Operations</p>
        </div>

        <nav className="flex items-center gap-2 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => onChangeTab("BOOKING")}
            className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
              activeTab === "BOOKING"
                ? "bg-slate-950 text-white shadow-2xs"
                : "text-slate-700 hover:text-slate-950"
            }`}
          >
            Guest Booking Website
          </button>
          <button
            type="button"
            onClick={() => onChangeTab("MANAGEMENT")}
            className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
              activeTab === "MANAGEMENT"
                ? "bg-slate-950 text-white shadow-2xs"
                : "text-slate-700 hover:text-slate-950"
            }`}
          >
            Hotel Management Desk
          </button>
        </nav>
      </div>
    </header>
  );
}
