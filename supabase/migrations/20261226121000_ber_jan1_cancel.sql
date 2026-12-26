-- BER-3D2N 1 Jan 2027: cancelled by the owner in the Supabase SQL editor (26 Dec 2026). No bookings on it.
update public.tours
set status = 'cancelled'
where trip_code = 'BER-3D2N'
  and departure_date = '2027-01-01'
  and booked_seats = 0;
