-- WA-4D3N Western Australia photo trip — two March 2027 rounds.
-- Unpublished: status stays draft. Public catalog and anon RLS hide draft rows.
-- One trip_code is unique, so each round is its own row with its own seat count.
-- Both rounds share CMS content keyed WA-4D3N (WA-4D3N-R1 / WA-4D3N-R2).
--
-- Owner confirmed deposit: AUD 100 per person.
-- Price stays AUD 1,550 per person. No 10% pay-in-full discount.
-- Owner confirmed on 2026-12-23: Round 1 already has 5 guests, Round 2 has 0.
-- Leave existing archived row WA-4D3N-MAR1_4 untouched.
-- Do not apply this file to production until the owner asks for the rows to be created.
--
-- Cover files currently live in the repo at /trip-photos/wa-4d3n/.
-- Upload those WebP files to Storage before pointing cover_image_url at a bucket URL.

insert into public.tours (
  trip_code,
  name_en,
  name_th,
  description_en,
  description_th,
  duration_days,
  duration_nights,
  departure_date,
  price_aud,
  deposit_aud,
  max_seats,
  booked_seats,
  status,
  cover_image_url
)
select * from (values
  (
    'WA-4D3N-R1',
    'Western Australia: The Ultimate Photo Road Trip',
    'ทริปถ่ายภาพ Wave Rock ทะเลสาบสีชมพู และเพิร์ธ',
    'Round 1: 1-4 March 2027. Small group of 5-6. Start and end at Perth Airport (PER). Pilot price AUD 1,550 per person. Deposit AUD 100 per person. Return flights, meals, personal expenses, and travel insurance are not included.',
    'รอบ 1: 1-4 มีนาคม 2027 กลุ่มเล็ก 5-6 คน เริ่มและจบที่สนามบินเพิร์ธ (PER) ราคานำร่อง 1,550 ดอลลาร์ออสเตรเลียต่อคน มัดจำ 100 ดอลลาร์ออสเตรเลียต่อคน ไม่รวมตั๋วเครื่องบิน อาหาร ค่าใช้จ่ายส่วนตัว และประกันการเดินทาง',
    4,
    3,
    '2027-03-01'::date,
    1550::numeric,
    100::numeric,
    6,
    5,
    'draft',
    '/trip-photos/wa-4d3n/wa-wave-rock.webp'
  ),
  (
    'WA-4D3N-R2',
    'Western Australia: The Ultimate Photo Road Trip',
    'ทริปถ่ายภาพ Wave Rock ทะเลสาบสีชมพู และเพิร์ธ',
    'Round 2: 11-14 March 2027. Small group of 5-6. Start and end at Perth Airport (PER). Pilot price AUD 1,550 per person. Deposit AUD 100 per person. Return flights, meals, personal expenses, and travel insurance are not included.',
    'รอบ 2: 11-14 มีนาคม 2027 กลุ่มเล็ก 5-6 คน เริ่มและจบที่สนามบินเพิร์ธ (PER) ราคานำร่อง 1,550 ดอลลาร์ออสเตรเลียต่อคน มัดจำ 100 ดอลลาร์ออสเตรเลียต่อคน ไม่รวมตั๋วเครื่องบิน อาหาร ค่าใช้จ่ายส่วนตัว และประกันการเดินทาง',
    4,
    3,
    '2027-03-11'::date,
    1550::numeric,
    100::numeric,
    6,
    0,
    'draft',
    '/trip-photos/wa-4d3n/wa-wave-rock.webp'
  )
) as v(
  trip_code, name_en, name_th, description_en, description_th,
  duration_days, duration_nights, departure_date, price_aud, deposit_aud,
  max_seats, booked_seats, status, cover_image_url
)
where not exists (
  select 1 from public.tours t where t.trip_code = v.trip_code
);
