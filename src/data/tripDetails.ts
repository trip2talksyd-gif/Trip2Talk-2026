import { resolveTemplateTripCode } from '../lib/tripCode'

export type BilingualText = { en: string; th: string }
export type BilingualList = { en: string[]; th: string[] }

export type TripDetailContent = {
  tagline: BilingualText
  highlights: BilingualList
  includes: BilingualList
  excludes: BilingualList
  /** Optional stay policy shown on Trip Detail (e.g. dorm vs private upgrade). */
  accommodationNote?: BilingualText
  /** Optional visa / entry requirement shown on Trip Detail (e.g. NZeTA). */
  visaNote?: BilingualText
  /** When true, waiver requires the accommodation_dorm clause. */
  requiresDormAck?: boolean
}

const NZ_VISA_NOTE: BilingualText = {
  en: 'You arrange your own New Zealand entry permission. The rule depends on your passport and status, including Australian permanent residence versus a temporary Australian visa. Read the entry guide, then the official pages, before you book. This note is not an approval and it has no visa fee.',
  th: 'คุณจัดการเอกสารเข้าเมืองนิวซีแลนด์เอง ข้อกำหนดขึ้นกับพาสปอร์ตและสถานะ รวมถึงการแยก Australian PR ออกจากวีซ่าชั่วคราวของออสเตรเลีย อ่านคู่มือเข้าเมืองแล้วเปิดหน้าทางการก่อนจอง ข้อความนี้ไม่ใช่การรับรองผล และไม่ได้ระบุค่าวีซ่า',
}

export const TRIP_DETAILS: Record<string, TripDetailContent> = {
  'SYD-INFLU-3H': {
    tagline: {
      en: 'Level-up your Sydney feed — 5 curated North & South locations, pro photographer, 3-hour session. We are Sydney-based: meetup pickup only, no flights or hotel.',
      th: 'เก็บภาพสุดปังในซิดนีย์ด้วยแพ็กเกจถ่ายภาพสำหรับอินฟลูเอนเซอร์ — เรา base ที่ซิดนีย์ นัดพบรับ–ส่ง ไม่มีตั๋วบินหรือที่พัก',
    },
    highlights: {
      en: [
        '5 curated locations across Sydney North & South',
        'Professional local photographer',
        '3-hour session with unlimited outfit changes',
        'Pickup & drop-off along the route (Thai Town / Starbucks meetup)',
        'Unlimited photos with colour grading',
        'Delivered via online album',
      ],
      th: [
        '5 จุดถ่ายคัดสรรทั่วซิดนีย์ฝั่งเหนือและใต้',
        'ช่างภาพท้องถิ่นมืออาชีพ',
        'เซสชัน 3 ชั่วโมง เปลี่ยนชุดได้ไม่จำกัด',
        'รถรับ–ส่งตามเส้นทาง (นัดพบ Thai Town / Starbucks)',
        'ภาพไม่จำกัดพร้อมแต่งสี',
        'ส่งงานผ่านออนไลน์อัลบั้ม',
      ],
    },
    includes: {
      en: [
        'Professional local photographer',
        'Route pickup & drop-off (Thai Town / Starbucks meetup)',
        'Unlimited photos with colour grading',
      ],
      th: [
        'ช่างภาพท้องถิ่นมืออาชีพ',
        'รถรับ–ส่งตามเส้นทาง (นัดพบ Thai Town / Starbucks)',
        'ภาพไม่จำกัดพร้อมแต่งสี',
      ],
    },
    excludes: {
      en: ['Flights', 'Accommodation', 'Personal travel costs', 'Food and drinks'],
      th: ['ตั๋วเครื่องบิน', 'ที่พัก', 'ค่าเดินทางส่วนตัว', 'อาหารและเครื่องดื่ม'],
    },
  },
  'MEL-4D3N': {
    tagline: {
      en: 'Melbourne & Great Ocean Road handled end-to-end — Twelve Apostles to Pink Lake. Pack your bag; we arrange flights and stays.',
      th: 'เมลเบิร์น & Great Ocean Road ครบวงจร — Twelve Apostles ถึง Pink Lake จองตั๋วและที่พักให้ แค่จัดกระเป๋าแล้วมา',
    },
    highlights: {
      en: ['Great Ocean Road & Twelve Apostles', 'Pink Lake reflections', 'Melbourne city street art'],
      th: ['Great Ocean Road & Twelve Apostles', 'ทะเลสาบสีชมพูสะท้อนแสง', 'สตรีทอาร์ตเมลเบิร์นซิตี้'],
    },
    includes: {
      en: ['SUV with driver & fuel', 'Pro photographer mentor', 'Park entry fees', 'Flight & accommodation booking assistance'],
      th: ['รถ SUV พร้อมคนขับและน้ำมัน', 'ช่างภาพ Mentor', 'ค่าเข้าอุทยาน', 'ช่วยจองตั๋วเครื่องบินและที่พัก'],
    },
    excludes: {
      en: ['Flights SYD↔MEL (we coordinate booking)', 'All meals', 'Travel insurance'],
      th: ['ตั๋วเครื่องบินไป-กลับ (เราช่วยจอง)', 'ค่าอาหารทุกมื้อ', 'ประกันการเดินทาง'],
    },
  },
  'ULU-4D3N': {
    tagline: {
      en: 'Trade the crowded tour bus for your own red-desert photo studio — with Sean, a professional photographer, capturing your best profile shots yet.',
      th: 'เบื่อไหมกับการเที่ยวแบบเดิมๆ? นี่คือทริปสำหรับสายลุยที่รักการถ่ายภาพอย่างแท้จริง พี่แสนพาคุณตะลุยหัวใจสีแดงของออสเตรเลีย เปลี่ยนทะเลทรายแดงให้เป็นสตูดิโอส่วนตัว',
    },
    highlights: {
      en: [
        'Uluru — Watch the giant monolith blaze from orange to fiery red at sunset, then witness one of the clearest Milky Way skies of your life once the desert night falls.',
        "Field of Light — Bruce Munro's world-famous art installation — over 50,000 glowing glass spheres. Shoot the twilight glow and the pre-dawn field before sunrise.",
        'Kata Tjuta (The Olgas) — 36 dramatic rock domes — landscape shots with real geological depth, plus a scenic walking trail.',
      ],
      th: [
        'Uluru (หินอุลูรู) — ชมหินยักษ์เปลี่ยนสีจากส้มเป็นแดงเพลิงยามอาทิตย์อัสดง และสัมผัสความมืดสนิทที่มองเห็นทางช้างเผือกชัดเจนที่สุดในชีวิต',
        'Field of Light — งานศิลปะระดับโลกโดย Bruce Munro หลอดไฟแก้วเปลี่ยนสีกว่า 50,000 ดวง เก็บภาพแสง twilight คู่กับทุ่งแสงไฟช่วงเช้ามืดก่อนพระอาทิตย์ขึ้น',
        'Kata Tjuta (The Olgas) — กลุ่มโดมหินกว่า 36 ก้อน ถ่ายภาพแลนด์สเคปที่มีมิติเชิงธรณีวิทยา พร้อมเส้นทางเดินป่าสำรวจที่สวยงาม',
      ],
    },
    includes: {
      en: [
        'Vehicle, driver & fuel for the whole trip',
        '3 nights accommodation',
        'Full 3-day Uluru-Kata Tjuta National Park entry',
        'Field of Light entry ticket',
        'Drinking water throughout',
        'Professional photographer guiding angles & posing',
        'Free flight booking assistance',
      ],
      th: [
        'รถพร้อมคนขับและค่าน้ำมันตลอดทริป',
        'ที่พัก 3 คืน',
        'ค่าเข้าอุทยาน Uluru-Kata Tjuta 3 วันเต็ม',
        'ตั๋วเข้าชม Field of Light',
        'น้ำดื่มตลอดทาง',
        'ช่างภาพมืออาชีพคอยดูแลมุมกล้องและโพสท่า',
        'บริการฟรีช่วยจองตั๋วเครื่องบิน',
      ],
    },
    excludes: {
      en: ['Round-trip flights', 'All meals', 'Travel insurance'],
      th: ['ตั๋วเครื่องบินไป-กลับ', 'ค่าอาหารทุกมื้อ', 'ประกันการเดินทาง'],
    },
    accommodationNote: {
      en: 'Stay at the Outback Lodge — clean, safe, backpacker-style dorm rooms (shared). Want privacy? Upgrade to a private room for an extra $350–$550 AUD/night (please request before departure).',
      th: 'พักที่ Outback Lodge สไตล์ Backpackers สะอาด ปลอดภัย ห้องพักรวม (Dormitory) หากต้องการความเป็นส่วนตัวสามารถอัปเกรดเป็นห้องเดี่ยว จ่ายเพิ่ม $350-$550 AUD ต่อคืน (กรุณาแจ้งก่อนออกเดินทาง)',
    },
    requiresDormAck: true,
  },
  'NZ-6D5N': {
    tagline: {
      en: 'South Island flagship — 6 days, every detail arranged. Flights, stays & Milford Sound; just arrive and shoot.',
      th: 'ทริปไฮไลท์ South Island 6 วัน — จัดทุกอย่างครบ ตั๋วเที่ยวบิน ที่พัก Milford Sound ถึงแล้วถ่ายรูปได้เลย',
    },
    highlights: {
      en: ['Lake Tekapo & Church of the Good Shepherd', 'Milford Sound fiord (cruise optional)', 'Queenstown & Southern Alps'],
      th: ['Lake Tekapo & Church of the Good Shepherd', 'ฟยอร์ด Milford Sound (ล่องเรือเพิ่มเติม)', 'Queenstown & Southern Alps'],
    },
    includes: {
      en: ['SUV & driver 6 days', '5 nights accommodation (we coordinate booking)', 'Pro photographer', 'Flight booking assistance', 'National park entry fees', 'Drinking water throughout the trip'],
      th: ['รถ SUV & คนขับ 6 วัน', 'ที่พัก 5 คืน (เราช่วยจอง)', 'ช่างภาพมืออาชีพ', 'ช่วยจองตั๋วเครื่องบิน', 'ค่าเข้าอุทยานแห่งชาติ', 'น้ำดื่มตลอดการเดินทาง'],
    },
    excludes: {
      en: [
        'International/domestic flights (we coordinate booking)',
        'Meals',
        'Travel insurance',
        'New Zealand entry permission is your own responsibility and depends on your passport and status',
        'Milford Sound cruise (approx $120-130 AUD)',
        'Skyline Queenstown gondola',
      ],
      th: [
        'ตั๋วเครื่องบิน (เราช่วยจอง)',
        'ค่าอาหาร',
        'ประกันการเดินทาง',
        'เอกสารเข้าเมืองนิวซีแลนด์เป็นหน้าที่ของผู้เดินทาง และขึ้นกับพาสปอร์ตกับสถานะ',
        'ค่าล่องเรือ Milford Sound (ประมาณ $120-130 AUD)',
        'ค่าขึ้นกระเช้า Skyline Queenstown',
      ],
    },
    accommodationNote: {
      en: 'Standard accommodation: Backpackers/Motels (clean & safe), shared dormitory-style. Private room upgrade available for $150–$350 AUD/night — please request before departure.',
      th: 'ที่พักมาตรฐาน: แนว Backpackers/Motels ที่เน้นความสะอาดและปลอดภัย พักร่วมกันแบบห้องรวม (Dormitory) หากต้องการห้องส่วนตัว มีค่าใช้จ่ายเพิ่ม $150–350 AUD ต่อคืน กรุณาแจ้งก่อนออกเดินทาง',
    },
    visaNote: NZ_VISA_NOTE,
    requiresDormAck: true,
  },
  'NZ-10D9N': {
    tagline: {
      en: 'Grand North + South Island photo road trip — fly into Auckland, out of Queenstown. Private group of 4–6. Dates TBA while we gather interest.',
      th: 'ทริปถ่ายภาพใหญ่เกาะเหนือ+เกาะใต้ — บินเข้า Auckland ออก Queenstown กลุ่มส่วนตัว 4–6 คน วันเดินทางรอโหวตซีซัน',
    },
    highlights: {
      en: [
        'Hobbiton Movie Set portraits',
        'Mt. Taranaki reflection / golden hour',
        'Lake Tekapo Milky Way (Mt. John)',
        'Aoraki/Mt. Cook alpine trail',
        'Milford Sound cruise',
      ],
      th: [
        'พอร์ตเทรต Hobbiton Movie Set',
        'สะท้อน Mt. Taranaki / golden hour',
        'ทางช้างเผือก Lake Tekapo ที่ Mt. John',
        'เส้นทางอัลไพน์ Aoraki/Mt. Cook',
        'ล่องเรือ Milford Sound',
      ],
    },
    includes: {
      en: [
        'Private SUV/van with fuel, parking, and one-way rental fees for all 10 days',
        'Professional photographer (10+ years) — composition, portraits, camera settings & Milky Way sessions',
        '9 nights accommodation (shared dorm / motel style)',
        'Hobbiton Movie Set tickets',
        'Milford Sound Fjords Cruise tickets',
        'Skyline Gondola tickets',
        'Free flight booking coordination assistance',
      ],
      th: [
        'รถ SUV/van ส่วนตัว รวมน้ำมัน ที่จอด และค่าเช่ารถขาเดียวตลอด 10 วัน',
        'ช่างภาพมืออาชีพ (ประสบการณ์ 10+ ปี) — จัดองค์ประกอบ พอร์ตเทรต ตั้งค่ากล้อง และเซสชันทางช้างเผือก',
        'ที่พัก 9 คืน (แบบแชร์ dorm / โมเต็ล)',
        'ตั๋ว Hobbiton Movie Set',
        'ตั๋วล่องเรือฟยord Milford Sound',
        'ตั๋ว Skyline Gondola',
        'ช่วยประสานจองตั๋วเครื่องบินฟรี',
      ],
    },
    excludes: {
      en: [
        'International flights and domestic Auckland → Christchurch (self-booked; domestic often around AUD 100–150)',
        'All meals',
        'Personal travel insurance',
        'Optional private room upgrade ($150–$350 AUD/night — request before departure)',
        'New Zealand entry permission is your own responsibility and depends on your passport and status',
      ],
      th: [
        'ตั๋วบินระหว่างประเทศ และในประเทศ Auckland → Christchurch (จองเอง — ในประเทศมักราว AUD 100–150)',
        'อาหารทุกมื้อ',
        'ประกันการเดินทางส่วนตัว',
        'อัปเกรดห้องส่วนตัว ($150–350 AUD ต่อคืน — กรุณาแจ้งก่อนออกเดินทาง)',
        'เอกสารเข้าเมืองนิวซีแลนด์เป็นหน้าที่ของผู้เดินทาง และขึ้นกับพาสปอร์ตกับสถานะ',
      ],
    },
    accommodationNote: {
      en: 'Standard accommodation: Backpackers/Motels (clean & safe), shared dormitory-style. Private room upgrade available for $150–$350 AUD/night — please request before departure.',
      th: 'ที่พักมาตรฐาน: แนว Backpackers/Motels ที่เน้นความสะอาดและปลอดภัย พักร่วมกันแบบห้องรวม (Dormitory) หากต้องการห้องส่วนตัว มีค่าใช้จ่ายเพิ่ม $150–350 AUD ต่อคืน กรุณาแจ้งก่อนออกเดินทาง',
    },
    visaNote: NZ_VISA_NOTE,
    requiresDormAck: true,
  },
  'TAS-3D2N': {
    tagline: {
      en: 'Arrive in Hobart, we handle the rest — aurora hunts, Bruny Island, MONA. Just pack and go.',
      th: 'ถึงโฮบาร์ตแล้วที่เหลือเราจัดให้ — ล่าแสงใต้ Bruny Island MONA แค่จัดกระเป๋าแล้วมา',
    },
    highlights: {
      en: ['Mt Wellington aurora hunt', 'Bruny Island full day', 'MONA & Hobart waterfront'],
      th: ['ล่าแสงใต้ Mt Wellington', 'Bruny Island เต็มวัน', 'MONA & ริมน้ำ Hobart'],
    },
    includes: {
      en: ['Private SUV & driver', 'Pro photographer', 'Park entries', 'Flight & accommodation booking assistance'],
      th: ['รถ SUV ส่วนตัว & คนขับ', 'ช่างภาพมืออาชีพ', 'ค่าเข้าสถานที่', 'ช่วยจองตั๋วเครื่องบินและที่พัก'],
    },
    excludes: {
      en: ['Flights (we coordinate booking)', 'Meals', 'Travel insurance'],
      th: ['ตั๋วเครื่องบิน (เราช่วยจอง)', 'ค่าอาหาร', 'ประกันการเดินทาง'],
    },
  },
  'TAS-SU-JAN22_25': {
    tagline: {
      en: 'Four summer days around Tasmania with a photographer who drives — islands, lavender and the orange rocks of Bay of Fires. Start and finish in Hobart.',
      th: 'แทสเมเนียหน้าร้อน 4 วัน กับช่างภาพที่ขับรถให้ด้วย เที่ยวเกาะ ทุ่งลาเวนเดอร์ และโขดหินสีส้ม Bay of Fires เริ่มและจบที่ Hobart',
    },
    highlights: {
      en: ['The Neck, Bruny Island', 'Hobart lights from Mt Wellington', 'Bridestowe lavender', "Jacob's Ladder", 'Bay of Fires'],
      th: ['The Neck ที่ Bruny Island', 'ไฟเมือง Hobart จาก Mt Wellington', 'ทุ่งลาเวนเดอร์ Bridestowe', "Jacob's Ladder", 'Bay of Fires'],
    },
    includes: {
      en: ['3 nights accommodation', 'Vehicle and driver', 'Professional photographer'],
      th: ['ที่พัก 3 คืน', 'รถพร้อมคนขับ', 'ช่างภาพมืออาชีพ'],
    },
    excludes: {
      en: ['Flights Sydney ⇄ Hobart (we can help you book)', 'Meals', 'Travel insurance'],
      th: ['ตั๋วเครื่องบิน Sydney ⇄ Hobart (เราช่วยจองได้)', 'ค่าอาหาร', 'ประกันการเดินทาง'],
    },
  },
  'TAS-LH-4D3N': {
    tagline: {
      en: 'Launceston to Hobart, fully coordinated — lavender, Cradle Mountain, aurora missions. Fly in; we do the rest.',
      th: 'Launceston ถึง Hobart ประสานครบ — ลาเวนเดอร์ Cradle Mountain ล่าแสงใต้ บินมา ที่เหลือเราจัดให้',
    },
    highlights: {
      en: ['Bridestowe Lavender', 'Cradle Mountain', 'MONA & Mt Wellington aurora'],
      th: ['Bridestowe Lavender', 'Cradle Mountain', 'MONA & ล่าแสงใต้ Mt Wellington'],
    },
    includes: {
      en: ['Vehicle Launceston–Hobart', 'Photographer mentor', 'Lavender & MONA tickets', 'Flight & accommodation booking assistance'],
      th: ['รถ Launceston–Hobart', 'ช่างภาพ Mentor', 'ตั๋วลาเวนเดอร์ & MONA', 'ช่วยจองตั๋วเครื่องบินและที่พัก'],
    },
    excludes: {
      en: ['Flights (we coordinate booking)', 'Meals', 'Travel insurance'],
      th: ['ตั๋วเครื่องบิน (เราช่วยจอง)', 'ค่าอาหาร', 'ประกันการเดินทาง'],
    },
  },
  'TAS-SP-3D2N': {
    tagline: {
      en: 'Private spring tulip route — Table Cape blooms, Cradle Mountain, heritage bridges, then Hobart & Port Arthur. Max 5 guests.',
      th: 'ทริปทิวลิปฤดูใบไม้ผลิส่วนตัว — Table Cape Cradle Mountain สะพานโบราณ แล้ว Hobart กับ Port Arthur สูงสุด 5 ท่าน',
    },
    highlights: {
      en: [
        'Table Cape Tulip Farm clifftop fields',
        'Cradle Mountain & Dove Lake walks',
        'Sheffield murals, Ross & Richmond Bridges',
        'kunanyi/Mt Wellington & Port Arthur',
      ],
      th: [
        'ทุ่งทิวลิป Table Cape บนหน้าผา',
        'Cradle Mountain และเดินรอบ Dove Lake',
        'จิตรกรรม Sheffield สะพาน Ross และ Richmond',
        'kunanyi/Mt Wellington และ Port Arthur',
      ],
    },
    includes: {
      en: [
        'Private group capped at 5 guests',
        'Shared vehicle for the Launceston → Hobart route',
        'Professional photographer / Trip Leader',
        '2 nights accommodation (Cradle Mountain cabin + Hobart suite)',
        'National park & listed entry fees on the itinerary',
        'Flight timing guidance (self-booked flights)',
      ],
      th: [
        'กลุ่มส่วนตัวสูงสุด 5 ท่าน',
        'รถร่วมสำหรับเส้นทาง Launceston → Hobart',
        'ช่างภาพมืออาชีพ / Trip Leader',
        'ที่พัก 2 คืน (cabin Cradle Mountain + suite Hobart)',
        'ค่าเข้าอุทยานและสถานที่ตามแผนทริป',
        'คำแนะนำเวลาเที่ยวบิน (จองตั๋วเอง)',
      ],
    },
    excludes: {
      en: [
        'Flights (not included — arrive Launceston before 08:30 Day 1; depart Hobart after 18:30 Day 3)',
        'Meals and personal snacks',
        'Travel insurance',
      ],
      th: [
        'ตั๋วเครื่องบิน (ไม่รวม — ถึง Launceston ก่อน 08:30 วัน 1 ออกจาก Hobart หลัง 18:30 วัน 3)',
        'อาหารและของว่างส่วนตัว',
        'ประกันการเดินทาง',
      ],
    },
    accommodationNote: {
      en: 'Night 1: Discovery Parks – Cradle Mountain (Standard Cabin). Night 2: Rydges Hobart (One-Bedroom Suite).',
      th: 'คืน 1: Discovery Parks – Cradle Mountain (Standard Cabin) คืน 2: Rydges Hobart (One-Bedroom Suite)',
    },
  },
  'CAN-2D1N': {
    tagline: {
      en: 'Canola fields weekend — road trip without owning a car, spring gold guaranteed.',
      th: 'ทุ่งคาโนล่าสุดสัปดาห์ — ออกทริปโดยไม่ต้องมีรถ ฤดูใบไม้ผลิสีทองแน่นอน มากับเพื่อนๆ สบายๆ',
    },
    highlights: {
      en: ['Canola field photo spots', 'Cowra & Canowindra old towns', 'Cowra Japanese Garden (optional)'],
      th: ['จุดถ่ายทุ่งคาโนล่า', 'เมืองเก่า Cowra & Canowindra', 'สวนญี่ปุ่น Cowra (ทางเลือก)'],
    },
    includes: {
      en: ['1 night dorm accommodation', 'Vehicle & driver', 'Pro photographer'],
      th: ['ที่พัก 1 คืน (ห้องรวม)', 'รถและคนขับ', 'ช่างภาพมืออาชีพ'],
    },
    excludes: {
      en: ['Meals', 'Japanese Garden entry', 'Travel insurance'],
      th: ['ค่าอาหาร', 'ค่าเข้าสวนญี่ปุ่น', 'ประกันการเดินทาง'],
    },
    accommodationNote: {
      en: 'Standard accommodation: Backpackers/Motels (clean & safe), shared dormitory-style, 1 night. Private room upgrade available for $150–$350 AUD/night — please request before departure.',
      th: 'ที่พักมาตรฐาน: แนว Backpackers/Motels ที่เน้นความสะอาดและปลอดภัย พักร่วมกันแบบห้องรวม (Dormitory) 1 คืน หากต้องการห้องส่วนตัว มีค่าใช้จ่ายเพิ่ม $150–350 AUD ต่อคืน กรุณาแจ้งก่อนออกเดินทาง',
    },
    requiresDormAck: true,
  },
  'KIA-1DAY': {
    tagline: {
      en: 'Kiama & Bombo in a day — hop in from Thai Town, come back with banger coastal shots.',
      th: 'Kiama & Bombo วันเดียวจบ — นั่งรถจาก Thai Town กลับมาพร้อมรูปชายฝั่งสวยๆ ไม่ต้องขับเอง',
    },
    highlights: {
      en: ['Helensburgh Old Station', 'Seacliff Bridge', 'Bombo Headland Quarry'],
      th: ['Helensburgh Old Station', 'Seacliff Bridge', 'Bombo Headland Quarry'],
    },
    includes: {
      en: ['Pickup Sydney Thai Town', 'Driver & photographer', 'Drinking water'],
      th: ['รับ-ส่ง Sydney Thai Town', 'คนขับและช่างภาพ', 'น้ำดื่ม'],
    },
    excludes: {
      en: ['Meals', 'Travel insurance'],
      th: ['ค่าอาหาร', 'ประกันการเดินทาง'],
    },
  },
  'PSP-1DAY': {
    tagline: {
      en: 'Blue Mountains escape — easy day trip from Sydney, Instagram-ready shots included.',
      th: 'หลบเมือง Blue Mountains — ทริปวันเดียวจากซิดนีย์ ได้รูปสวยพร้อมโพสต์ ไม่ต้องขับรถเอง',
    },
    highlights: {
      en: ['Three Sisters Echo Point', 'Govetts Leap', 'Sunset lookouts'],
      th: ['Three Sisters Echo Point', 'Govetts Leap', 'จุดชมพระอาทิตย์ตก'],
    },
    includes: {
      en: ['Transport & driver', 'Pro photographer', 'National park stops'],
      th: ['รถและคนขับ', 'ช่างภาพมืออาชีพ', 'แวะอุทยานแห่งชาติ'],
    },
    excludes: {
      en: ['Meals', 'Scenic World tickets (optional)', 'Travel insurance'],
      th: ['ค่าอาหาร', 'ตั๋ว Scenic World (ทางเลือก)', 'ประกันการเดินทาง'],
    },
  },
  'SYD-MW-WIN': {
    tagline: {
      en: 'Milky Way night out with mates — Sydney-based Tesla pickup at Thai Town / Starbucks. No flights or hotel; we drive the route and shoot.',
      th: 'ออกล่าทางช้างเผือกกับเพื่อนๆ — base ซิดนีย์ นัดพบ Thai Town / Starbucks ไม่มีตั๋วบินหรือที่พัก เราขับรถตามเส้นทางให้',
    },
    highlights: {
      en: [
        'Dark sky locations',
        'Milky Way portraits',
        'Astro camera coaching',
        'Meetup pickup Thai Town / Starbucks',
      ],
      th: [
        'จุดท้องฟ้ามืด',
        'ถ่ายภาพกับทางช้างเผือก',
        'โค้ชตั้งค่ากล้องดาราศาสตร์',
        'นัดพบรับ–ส่ง Thai Town / Starbucks',
      ],
    },
    includes: {
      en: [
        'Tesla Model Y transport along the route (max 4 guests)',
        'Meetup pickup & drop-off at Thai Town / Starbucks',
        'Pro photographer',
        'Tripod guidance',
      ],
      th: [
        'รถ Tesla Model Y ตามเส้นทาง (สูงสุด 4 คน)',
        'รับ–ส่งนัดพบ Thai Town / Starbucks',
        'ช่างภาพมืออาชีพ',
        'แนะนำการใช้ขาตั้ง',
      ],
    },
    excludes: {
      en: ['Flights', 'Accommodation', 'Meals', 'Travel insurance', 'Warm clothing (bring layers)'],
      th: ['ตั๋วเครื่องบิน', 'ที่พัก', 'ค่าอาหาร', 'ประกันการเดินทาง', 'เสื้อกันหนาว (เตรียมเอง)'],
    },
  },
  'SYD-1DAY': {
    tagline: {
      en: 'Sydney day trip with friends — we are based in Sydney. Meetup at Thai Town / Starbucks; route pickup only. No flights or accommodation.',
      th: 'ทริปวันเดียวซิดนีย์กับเพื่อน — เรา base ที่ซิดนีย์ นัดพบ Thai Town / Starbucks มีแค่รถรับ–ส่งตามเส้นทาง ไม่รวมบินและที่พัก',
    },
    highlights: {
      en: [
        'Sydney 5 best photo locations',
        'Anna Bay sand dunes',
        'Milky Way hunt (winter)',
        'Meetup Thai Town / Starbucks',
      ],
      th: [
        '5 จุดถ่ายภาพซิดนีย์',
        'เนินทราย Anna Bay',
        'ล่าทางช้างเผือก (ฤดูหนาว)',
        'นัดพบ Thai Town / Starbucks',
      ],
    },
    includes: {
      en: [
        'Tesla Model Y & driver along the route (max 4 guests)',
        'Meetup pickup & drop-off at Thai Town / Starbucks',
        'Pro photographer',
        'Drone on select packages',
      ],
      th: [
        'รถ Tesla Model Y & คนขับตามเส้นทาง (สูงสุด 4 คน)',
        'รับ–ส่งนัดพบ Thai Town / Starbucks',
        'ช่างภาพมืออาชีพ',
        'โดรนในแพ็กที่กำหนด',
      ],
    },
    excludes: {
      en: ['Flights', 'Accommodation', 'Meals', 'Travel insurance', 'Influencer package extras'],
      th: ['ตั๋วเครื่องบิน', 'ที่พัก', 'ค่าอาหาร', 'ประกันการเดินทาง', 'ค่าใช้จ่ายแพ็ก Influencer เพิ่มเติม'],
    },
  },
  'TUL-1DAY': {
    tagline: {
      en: 'Tulip Time and the coast in a Tesla Model Y — hop in from Thai Town, outfit photos in Bowral, golden hour at Sea Cliff Bridge.',
      th: 'ทิวลิปและชายฝั่งวันเดียวกับ Tesla Model Y — นั่งรถจาก Thai Town ถ่ายชุดที่โบว์รัล ปิดด้วยแสงทองที่ Sea Cliff Bridge',
    },
    highlights: {
      en: [
        'Corbett Gardens (Bowral) — Tulip Time Festival, dedicated outfit-photo time among the tulips',
        'Gerringong — coastal viewpoint, “prettiest street in NSW”',
        'Sea Cliff Bridge — sunset & golden hour coastal drive',
      ],
      th: [
        'Corbett Gardens (Bowral) — เทศกาลทิวลิป มีเวลาถ่ายชุดในทุ่งทิวลิป',
        'Gerringong — จุดชมวิวชายฝั่ง “ถนนที่สวยที่สุดใน NSW”',
        'Sea Cliff Bridge — ขับรถเลาะชายฝั่ง แสงทอง–พระอาทิตย์ตก',
      ],
    },
    includes: {
      en: [
        'Return transport from Thai Town, Sydney in a Tesla Model Y',
        'Personal photographer guiding poses throughout the day',
        'All park/garden transit between stops',
      ],
      th: [
        'รถไป–กลับจาก Thai Town ซิดนีย์ ด้วย Tesla Model Y',
        'ช่างภาพส่วนตัวแนะนำโพสตลอดวัน',
        'รถระหว่างจุดถ่ายทุกจุด (สวน–ชายฝั่ง)',
      ],
    },
    excludes: {
      en: ['Food and drinks', 'Tulip Time Festival entry fee (~$18.50 adult, paid on-site)'],
      th: ['อาหารและเครื่องดื่ม', 'ค่าเข้างาน Tulip Time Festival (ผู้ใหญ่ประมาณ $18.50 จ่ายหน้างาน)'],
    },
  },
  'WA-4D3N': {
    tagline: {
      en: 'This wave has waited 2.7 billion years for us. Four days on the small roads of Western Australia: pink lakes, a stone wave, and a dark sky over the fields.',
      th: 'คลื่นลูกนี้ รอเรามา 2,700 ล้านปี 4 วันบนถนนสายเล็กๆ ของ Western Australia ทะเลสาบสีชมพู คลื่นหิน และฟ้ามืดๆ กลางทุ่ง',
    },
    highlights: {
      en: [
        'Quairading Pink Lake portraits',
        'Wave Rock at evening and morning light',
        'Milky Way hunt, core around 11 pm to midnight',
        'Blue Boathouse twilight in Perth',
      ],
      th: [
        'พอร์ตเทรตที่ Quairading Pink Lake',
        'Wave Rock ตอนแสงเย็นและแสงเช้า',
        'ล่าทางช้างเผือก ใจกลางขึ้นราว 5 ทุ่มถึงเที่ยงคืน',
        'แสงทไวไลท์ที่ Blue Boathouse เพิร์ธ',
      ],
    },
    includes: {
      en: [
        'Vehicle for the whole trip, driver, and fuel',
        '3 nights accommodation: Kondinin, Hyden, Perth',
        'Saen photographs you solo and as a group, with editing',
        'Wave Rock entry and the planned stops',
      ],
      th: [
        'รถตลอดทริป คนขับ และค่าน้ำมัน',
        'ที่พัก 3 คืน: Kondinin, Hyden, Perth',
        'พี่แสนถ่ายภาพเดี่ยวและกลุ่มให้ พร้อมแต่งภาพ',
        'ค่าเข้า Wave Rock และจุดเที่ยวตามแผน',
      ],
    },
    excludes: {
      en: [
        'Return flights Sydney–Perth',
        'Food and drinks (shared at cost)',
        'Personal expenses and travel insurance',
      ],
      th: [
        'ตั๋วเครื่องบินไป-กลับ ซิดนีย์-เพิร์ธ',
        'อาหารและเครื่องดื่ม (หารกันตามจริง)',
        'ค่าใช้จ่ายส่วนตัว และประกันการเดินทาง',
      ],
    },
    accommodationNote: {
      en: 'Small group of 5–6 people. Start and end at Perth Airport (PER). Lake colour changes with rain and season, and the Milky Way depends on the weather, so neither can be guaranteed.',
      th: 'กลุ่มเล็ก 5-6 คน เริ่มและจบทริปที่สนามบินเพิร์ธ (PER) สีน้ำในทะเลสาบเปลี่ยนตามฝนและฤดู และการเห็นทางช้างเผือกขึ้นอยู่กับสภาพอากาศ จึงไม่สามารถรับประกันได้',
    },
  },
}

export function getTripDetails(tripCode: string): TripDetailContent | undefined {
  const code = tripCode.toUpperCase()
  if (TRIP_DETAILS[code]) return TRIP_DETAILS[code]
  const template = resolveTemplateTripCode(tripCode, Object.keys(TRIP_DETAILS))
  return template ? TRIP_DETAILS[template] : undefined
}

export function tripRequiresDormAck(tripCode: string): boolean {
  return getTripDetails(tripCode)?.requiresDormAck === true
}

export function textFor(item: BilingualText, lang: 'en' | 'th'): string {
  return lang === 'th' ? item.th : item.en
}

export function listFor(item: BilingualList, lang: 'en' | 'th'): string[] {
  return lang === 'th' ? item.th : item.en
}

/** @deprecated use textFor / listFor */
export function pickBilingual(item: BilingualText, lang: 'en' | 'th'): string
export function pickBilingual(item: BilingualList, lang: 'en' | 'th'): string[]
export function pickBilingual(item: BilingualText | BilingualList, lang: 'en' | 'th') {
  if ('en' in item && typeof item.en === 'string') return textFor(item as BilingualText, lang)
  return listFor(item as BilingualList, lang)
}
