# Serene Sarovar Premiere (`serene-sarovar-premiere-suite`)

Full-stack hotel booking website and front-desk management platform built with **TypeScript**, **Next.js 15**, **React 19**, **Node.js / Express**, **MongoDB** (`serene_sarovar_premiere` database with in-memory fallback), and **Tailwind CSS v4**.

## Services & Ports
- **Backend API:** `http://127.0.0.1:4165` (`/api/hotel/health`, `/api/hotel/rooms`, `/api/hotel/bookings`)
- **Frontend App:** `http://127.0.0.1:3060` (Guest Booking Website & Hotel Management Desk)

## Running Locally
```bash
sudo service mongod start
cd backend && npm test && npm run start
# In a second terminal:
cd frontend && npm run dev
