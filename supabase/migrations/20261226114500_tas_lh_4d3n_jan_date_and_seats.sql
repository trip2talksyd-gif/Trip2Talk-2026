-- TAS-LH-4D3N (Tasmania Summer): 18 Mar 2027 -> 22 Jan 2027 (runs 22-25 Jan 2027).
-- Max 5 guests, 4 booked, 1 seat left (owner confirmed 26 Dec 2026).
-- Run by the owner in the Supabase SQL editor. Price, deposit and status stay as they are.
update public.tours
set departure_date = '2027-01-22',
    max_seats = 5,
    booked_seats = 4
where trip_code = 'TAS-LH-4D3N'
  and departure_date = '2027-03-18';
