-- TAS-SU-4D3N 13 Jan 2027: owner cancelled this round (26 Dec 2026). No bookings on it.
-- Run by the owner in the Supabase SQL editor. The row is kept, only hidden from the site.
update public.tours
set status = 'cancelled'
where trip_code = 'TAS-SU-4D3N'
  and departure_date = '2027-01-13'
  and booked_seats = 0;
