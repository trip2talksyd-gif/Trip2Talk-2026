-- Tasmania Summer 22-25 Jan 2027: reopen the existing TAS-SU-JAN22_25 row with 1 seat left (max 5, booked 4)
-- and archive the outdated TAS-LH-4D3N 18 Mar 2027 listing. No rows are deleted.
-- Run by the owner in the Supabase SQL editor after confirming the real booking count.
update public.tours
set status = case trip_code when 'TAS-SU-JAN22_25' then 'published' else 'archived' end,
    booked_seats = case trip_code when 'TAS-SU-JAN22_25' then 4 else booked_seats end
where (trip_code = 'TAS-SU-JAN22_25' and max_seats = 5 and booked_seats = 5)
   or (trip_code = 'TAS-LH-4D3N' and departure_date = '2027-03-18' and booked_seats = 0);
