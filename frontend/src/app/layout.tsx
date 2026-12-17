import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Serene Sarovar Premiere | Luxury Stays & Front-Desk Suite",
  description: "Guest room booking website and hotel management system",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
