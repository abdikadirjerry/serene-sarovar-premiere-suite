# Serene Sarovar Premiere API Contract (/api/hotel)
- GET    /api/hotel/health                   -> service status, storageMode, occupancy & revenue KPIs
- GET    /api/hotel/rooms                    -> list rooms (?tier=&checkIn=&checkOut=&guests=)
- POST   /api/hotel/rooms                    -> add a new room to hotel inventory
- PATCH  /api/hotel/rooms/:roomId/status     -> update housekeeping/operational status (AVAILABLE, MAINTENANCE)
- GET    /api/hotel/bookings                 -> list all reservations
- POST   /api/hotel/bookings                 -> create reservation with date-overlap & capacity checks
- PATCH  /api/hotel/bookings/:bookingId/status -> transition booking status (CONFIRMED, CHECKED_IN, CHECKED_OUT, CANCELLED)
