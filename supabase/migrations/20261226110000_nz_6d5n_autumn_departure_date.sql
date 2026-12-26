-- NZ-6D5N autumn departure: 12 Apr 2027 -> 5 Apr 2027 (trip runs Mon 5 - Sat 10 Apr 2027).
-- NOT applied by this PR. Run in the Supabase SQL editor after owner confirmation.
-- Touches the date only: seats, price, deposit and status stay as they are.
-- Production may use departure_date or the older next_date, so handle whichever exists.
do $$
declare
  col text;
begin
  foreach col in array array['departure_date', 'next_date'] loop
    if exists (
      select 1 from information_schema.columns
      where table_schema = 'public' and table_name = 'tours' and column_name = col
    ) then
      execute format(
        'update public.tours set %1$I = date ''2027-04-05'' where trip_code = ''NZ-6D5N'' and %1$I = date ''2027-04-12''',
        col
      );
    end if;
  end loop;
end $$;
