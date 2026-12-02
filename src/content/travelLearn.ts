export type LearnLang = 'th' | 'en'

export type LearnCopy = Record<LearnLang, string>

export type LearnGuide = {
  slug: string
  order: string
  tone: 'sage' | 'sand'
  title: LearnCopy
  summary: LearnCopy
  search: string[]
  sourceIds: string[]
  steps: { title: LearnCopy; body: LearnCopy }[]
}

export type LearnSource = {
  id: string
  name: LearnCopy
  href: string
  checkedOn: '2026-12-02'
  note: LearnCopy
}

export const LEARN_CHECKED_ON = '2026-12-02'

export const LEARN_SOURCES: LearnSource[] = [
  {
    id: 'home-affairs-visitor',
    name: {
      th: 'Department of Home Affairs — Visitor visa (subclass 600)',
      en: 'Department of Home Affairs — Visitor visa (subclass 600)',
    },
    href: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600',
    checkedOn: LEARN_CHECKED_ON,
    note: {
      th: 'เปิดหน้านี้ได้เมื่อ 2 ธันวาคม 2026 เนื้อหากติกาในหน้าโหลดไม่ครบ จึงไม่สรุปว่าใครได้วีซ่า ข้อกำหนดขึ้นกับสัญชาติและสถานะ ให้อ่านหน้านี้เอง',
      en: 'This page opened on 2 December 2026. The visa rules did not fully load, so this app does not say who qualifies. Read the page yourself. Rules depend on nationality and status.',
    },
  },
  {
    id: 'nz-visit',
    name: {
      th: 'Immigration New Zealand — What you need to visit New Zealand',
      en: 'Immigration New Zealand — What you need to visit New Zealand',
    },
    href: 'https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/',
    checkedOn: LEARN_CHECKED_ON,
    note: {
      th: 'ตรวจเมื่อ 2 ธันวาคม 2026 หน้านี้บอกให้ตรวจเองว่าต้องใช้วีซ่าหรือ NZeTA และหนังสือเดินทางต้องใช้ได้ คนส่วนใหญ่ต้องมีอย่างใดอย่างหนึ่ง แอปนี้ไม่ตัดสินให้ผู้ใช้คนใด',
      en: 'Checked 2 December 2026. The page says to check whether you need a visa or an NZeTA, and that a valid passport is required. Most people need one of those. This app does not decide for any person.',
    },
  },
  {
    id: 'transport-nsw',
    name: { th: 'Transport for NSW — transportnsw.info', en: 'Transport for NSW — transportnsw.info' },
    href: 'https://transportnsw.info/',
    checkedOn: LEARN_CHECKED_ON,
    note: {
      th: 'ตรวจเมื่อ 2 ธันวาคม 2026 ใช้เว็บนี้วางเส้นทางและดูตารางของวันที่จะไป แอปนี้ไม่คัดลอกราคาหรือตารางรถ',
      en: 'Checked 2 December 2026. Use this site to plan a route and read the timetable for your date. This app copies no fares or timetables.',
    },
  },
  {
    id: 'tas-fares',
    name: { th: 'Transport Tasmania — Fares', en: 'Transport Tasmania — Fares' },
    href: 'https://www.transport.tas.gov.au/public_transport/fares',
    checkedOn: LEARN_CHECKED_ON,
    note: {
      th: 'ตรวจเมื่อ 2 ธันวาคม 2026 หน้านี้เขียนว่าขนส่งสาธารณะฟรีถึงวันพุธที่ 30 มิถุนายน 2027 สำหรับบริการ general access ของ Metro Tasmania, Tassielink Transit, Kinetic, Manions Coaches, Calows Coaches, Area Connect และ Derwent Ferries รวมรถโรงเรียนของรัฐที่คิดค่าโดยสาร ไม่รวม SkyBus และเรือ Bruny Island Ferry บางเส้นทางยังต้องจอง ตรวจซ้ำก่อนวันเดินทาง',
      en: 'Checked 2 December 2026. The page says public transport is free until Wednesday 30 June 2027 for general-access services of Metro Tasmania, Tassielink Transit, Kinetic, Manions Coaches, Calows Coaches, Area Connect, and Derwent Ferries, plus government school buses that charge a fare. SkyBus and the Bruny Island Ferry are excluded. Some routes still need a booking. Check again before you travel.',
    },
  },
  {
    id: 'au-000',
    name: { th: 'Triple Zero — triplezero.gov.au', en: 'Triple Zero — triplezero.gov.au' },
    href: 'https://www.triplezero.gov.au/',
    checkedOn: LEARN_CHECKED_ON,
    note: {
      th: 'ตรวจเมื่อ 2 ธันวาคม 2026 เบอร์ฉุกเฉินออสเตรเลียคือ 000 โทรศัพท์มือถือโทร 112 แล้วเข้าระบบเดียวกันได้ เบอร์ 112 ใช้จากโทรศัพท์บ้านหรือดาวเทียมไม่ได้ ผู้ใช้ TTY ติดต่อผ่าน 106 โทร 000 ไม่ได้ทาง SMS',
      en: 'Checked 2 December 2026. Australia’s emergency number is 000. From a mobile, 112 reaches the same service. 112 does not work from a fixed landline or satellite phone. TTY users can reach the service via 106. You cannot contact 000 by SMS.',
    },
  },
  {
    id: 'nz-visitor-visa',
    name: { th: 'Immigration New Zealand — Visitor Visa', en: 'Immigration New Zealand — Visitor Visa' },
    href: 'https://www.immigration.govt.nz/visas/visitor-visa/',
    checkedOn: LEARN_CHECKED_ON,
    note: {
      th: 'เปิดเมื่อ 2 ธันวาคม 2026 หน้านี้บอกว่าบางคนจากประเทศ visa waiver ใช้ NZeTA แทนวีซ่าได้ และผู้ถือพาสปอร์ตออสเตรเลียไม่ต้องมี Visitor Visa หรือ NZeTA INZ แนะนำอย่าจองทริปที่คืนเงินไม่ได้จนกว่า Visitor Visa จะได้รับการอนุมัติ ค่าธรรมเนียมและระยะเวลาดำเนินการอยู่บนหน้านี้ แอปไม่คัดลอกตัวเลขและไม่ตัดสินผลการยื่น',
      en: 'Opened 2 December 2026. The page says some people from visa-waiver countries can use an NZeTA instead of a visa, and Australian citizens do not need a Visitor Visa or an NZeTA. INZ recommends not booking non-refundable travel until a Visitor Visa is approved. Fees and processing times stay on that page. This app copies no numbers and does not decide an application.',
    },
  },
  {
    id: 'nz-nzeta',
    name: {
      th: 'Immigration New Zealand — NZeTA',
      en: 'Immigration New Zealand — New Zealand Electronic Travel Authority (NZeTA)',
    },
    href: 'https://www.immigration.govt.nz/visas/new-zealand-electronic-travel-authority-nzeta/',
    checkedOn: LEARN_CHECKED_ON,
    note: {
      th: 'ลิงก์อธิบาย NZeTA ตรวจคู่กับหน้ารายชื่อ visa waiver เมื่อ 2 ธันวาคม 2026 ไทยไม่อยู่ในรายชื่อนั้น ดังนั้น NZeTA ไม่ใช่ทางปกติของผู้ถือพาสปอร์ตไทย อย่าคัดลอกค่าธรรมเนียมจากหน้านี้มาไว้ในแอป',
      en: 'This page explains the NZeTA. Read it with the visa-waiver list. On 2 December 2026 Thailand was not on that list, so an NZeTA is not the usual path for a Thai passport. Do not copy a fee from this page into the app.',
    },
  },
  {
    id: 'nz-au-entry',
    name: {
      th: 'Immigration New Zealand — Australian citizens and permanent residents',
      en: 'Immigration New Zealand — Australian citizens and permanent residents',
    },
    href: 'https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/australian-citizens-and-permanent-residents-travelling-to-new-zealand/',
    checkedOn: LEARN_CHECKED_ON,
    note: {
      th: 'ตรวจเมื่อ 2 ธันวาคม 2026 ผู้ถือพาสปอร์ตออสเตรเลียโดยทั่วไปไม่ต้องยื่นวีซ่าหรือ NZeTA ล่วงหน้า และโดยปกติได้ Australian Resident Visa เมื่อถึง ถ้าพาสปอร์ตใช้ได้และผ่านข้อกำหนดด้าน character ผู้ถือ Australian PR โดยทั่วไปต้องมี NZeTA ก่อนเดินทาง เว้นแต่มีวีซ่านิวซีแลนด์ที่ใช้ได้อยู่แล้ว และโดยปกติได้ Australian Resident Visa เมื่อถึง ถ้ามี Australian Permanent Resident Visa หรือ Resident Return Visa ที่เดินทางกลับออสเตรเลียได้และผ่านข้อกำหนด ผู้ถือวีซ่าชั่วคราวของออสเตรเลียอาจต้องมีวีซ่าก่อนเดินทาง ให้ใช้เครื่องมือตรวจของ INZ ทุกคนต้องทำ NZTD และอาจถูกปฏิเสธได้',
      en: 'Checked 2 December 2026. Australian passport holders generally do not apply for a visa or NZeTA beforehand and are normally given an Australian Resident Visa on arrival if the passport is valid and they meet the character requirements. Australian permanent residents generally need an NZeTA before travel unless they already hold a valid New Zealand visa, and are normally given an Australian Resident Visa on arrival if they hold a current Australian permanent resident visa or resident return visa that lets them return to Australia and they meet the character requirements. Temporary Australian visa holders may need a visa first and must use the INZ check. Everyone must complete an NZTD, and entry or residence can be refused.',
    },
  },
  {
    id: 'nz-waiver',
    name: {
      th: 'Immigration New Zealand — Visa waiver countries and territories',
      en: 'Immigration New Zealand — Visa waiver countries and territories',
    },
    href: 'https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/',
    checkedOn: LEARN_CHECKED_ON,
    note: {
      th: 'ตรวจรายชื่อเมื่อ 2 ธันวาคม 2026 ไม่พบประเทศไทย ผู้ถือพาสปอร์ตจากประเทศในรายชื่อเดินทางได้โดยไม่ต้องยื่นวีซ่าล่วงหน้า แต่ต้องมี NZeTA ยกเว้นกรณีที่หน้านี้ยกเว้นไว้ เช่นผู้ถือพาสปอร์ตออสเตรเลีย รายชื่อเปลี่ยนได้ และหน้านี้แจ้งว่า visa waiver ของคูเวตถูกระงับชั่วคราว',
      en: 'The list was checked on 2 December 2026 and did not include Thailand. Passport holders from a listed place can travel without applying for a visa first, but they need an NZeTA unless the page exempts them, such as Australian passport holders. The list can change. The page also said visa-waiver travel for Kuwait was temporarily suspended.',
    },
  },
  {
    id: 'nz-nztd',
    name: {
      th: 'New Zealand Traveller Declaration',
      en: 'New Zealand Traveller Declaration',
    },
    href: 'https://www.travellerdeclaration.govt.nz/',
    checkedOn: LEARN_CHECKED_ON,
    note: {
      th: 'ตรวจเมื่อ 2 ธันวาคม 2026 ทุกคนที่เดินทางเข้านิวซีแลนด์ต้องทำ NZTD รวมผู้ถือพาสปอร์ตนิวซีแลนด์ และผู้ที่มีวีซ่าหรือ NZeTA แล้ว หน้านี้บอกว่าการยื่นไม่มีค่าใช้จ่าย ช่วงเวลาที่ยื่นได้ให้อ่านบนหน้านั้นก่อนเดินทาง อย่าจำช่วงเวลาไว้ในแอป',
      en: 'Checked 2 December 2026. Everyone travelling into New Zealand must complete an NZTD, including New Zealand passport holders and people who already have a visa or an NZeTA. The page said submission is free. Read the page for when you can submit it. Do not store that window in the app.',
    },
  },
  {
    id: 'nz-which-document',
    name: {
      th: 'New Zealand Government — NZeTA and visitor visas',
      en: 'New Zealand Government — NZeTA and visitor visas',
    },
    href: 'https://www.govt.nz/browse/immigration-and-visas/visit-nz/nzeta-and-visitor-visas/',
    checkedOn: LEARN_CHECKED_ON,
    note: {
      th: 'หน้านี้ระบุว่าอัปเดต 25 มิถุนายน 2026 และเปิดซ้ำเมื่อ 2 ธันวาคม 2026 คนส่วนใหญ่ต้องมีวีซ่าหรือ NZeTA ตามพาสปอร์ตและสถานะ ตัวอย่างผู้ที่ไม่ต้องมีคือผู้ถือพาสปอร์ตออสเตรเลีย และผู้ที่มีวีซ่านิวซีแลนด์ที่ใช้ได้อยู่แล้ว การมีวีซ่าหรือ NZeTA ไม่ได้รับประกันว่าจะได้รับอนุญาตให้เข้าประเทศ ให้ใช้เครื่องมือตรวจของ INZ จากหน้านี้กับข้อมูลของตนเอง',
      en: 'The page says it was updated on 25 June 2026 and was opened again on 2 December 2026. Most people need a visa or an NZeTA depending on passport and situation. Examples of people who need neither include Australian citizens travelling on an Australian passport, and people who already hold a valid New Zealand visa. A visa or NZeTA does not guarantee entry. Use the INZ tool linked from this page with your own details.',
    },
  },
  {
    id: 'au-600-tourist-overseas',
    name: {
      th: 'Home Affairs — Visitor visa (subclass 600) Tourist stream, apply outside Australia',
      en: 'Home Affairs — Visitor visa (subclass 600) Tourist stream, apply outside Australia',
    },
    href: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas',
    checkedOn: LEARN_CHECKED_ON,
    note: {
      th: 'เปิดเมื่อ 2 ธันวาคม 2026 หน้าอัปเดต 28 พฤศจิกายน 2026 บอกว่าสายนี้สำหรับเยี่ยมชมในฐานะนักท่องเที่ยว ล่องเรือ หรือเยี่ยมครอบครัวและเพื่อน และต้องอยู่นอกออสเตรเลียทั้งตอนยื่นและตอนที่มีการตัดสิน ขั้นตอนบนหน้ามีก่อนยื่น เตรียมเอกสารรวมคำแปล ยื่นด้วยปุ่ม Apply หลังยื่น และรับผลเป็นหนังสือ ค่าธรรมเนียม ระยะเวลา และรายการเอกสารอยู่บนหน้านี้กับเครื่องมือของ Home Affairs แอปไม่คัดลอกตัวเลขและไม่ตัดสินผล',
      en: 'Opened on 2 December 2026. The page was updated on 28 November 2026. It says this stream is for visiting as a tourist, going on a cruise, or visiting family and friends, and that you must be outside Australia when you apply and when the visa is decided. The page steps are before you apply, gather documents including translations, apply with the Apply button, after you apply, and a written outcome. Fees, processing times, and the document list stay on that page and the Home Affairs tools. This app does not copy the figures and does not decide an outcome.',
    },
  },
  {
    id: 'au-evisitor-651',
    name: {
      th: 'Home Affairs — eVisitor (subclass 651)',
      en: 'Home Affairs — eVisitor (subclass 651)',
    },
    href: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/evisitor-651',
    checkedOn: LEARN_CHECKED_ON,
    note: {
      th: 'เปิดเมื่อ 2 ธันวาคม 2026 หน้าอัปเดต 28 พฤศจิกายน 2026 บอกว่าต้องเป็นพลเมืองและถือพาสปอร์ตที่ใช้ได้จากประเทศในรายชื่อ เปิดรายชื่อแล้วไม่พบประเทศไทย หน้านี้ยังมีประกาศว่าตั้งแต่วันที่ 28 พฤศจิกายน 2026 วีซ่า visitor ใหม่มีเงื่อนไข No Further Stay (8503) ให้อ่านประกาศบนหน้า อย่าคัดลอกรายชื่อประเทศมาเก็บในแอป',
      en: 'Opened on 2 December 2026. The page was updated on 28 November 2026. It says you must be a citizen of, and hold a valid passport from, a country on its list. Thailand was not on that list when it was opened. The page also showed a notice that from 28 November 2026 new visitor visas include a No Further Stay condition (8503). Read the notice on the page. Do not copy the country list into this app.',
    },
  },
  {
    id: 'au-600-frequent',
    name: {
      th: 'Home Affairs — Visitor visa (subclass 600) Frequent traveller stream',
      en: 'Home Affairs — Visitor visa (subclass 600) Frequent traveller stream',
    },
    href: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/frequent-traveller-stream',
    checkedOn: LEARN_CHECKED_ON,
    note: {
      th: 'เปิดเมื่อ 2 ธันวาคม 2026 หน้าอัปเดต 28 พฤศจิกายน 2026 บอกว่าสายนี้สำหรับพลเมืองของประเทศในรายชื่อ ซึ่งรวมประเทศไทย ที่เดินทางไปออสเตรเลียบ่อยเพื่อท่องเที่ยวหรือกิจกรรม business visitor การมีชื่อประเทศในรายชื่อไม่ได้รับรองว่าเข้าเกณฑ์ ระยะเวลาพำนัก ค่าธรรมเนียม และ biometrics อยู่บนหน้านั้น',
      en: 'Opened on 2 December 2026. The page was updated on 28 November 2026. It says this stream is for citizens of listed countries, including Thailand, who travel often to Australia for tourism or business visitor activities. A country name on the list is not proof that a person qualifies. Stay, cost, and biometrics stay on that page.',
    },
  },
  {
    id: 'nz-111',
    name: { th: 'New Zealand Police — 111 Emergency Services', en: 'New Zealand Police — 111 Emergency Services' },
    href: 'https://www.police.govt.nz/call-111',
    checkedOn: LEARN_CHECKED_ON,
    note: {
      th: 'ตรวจเมื่อ 2 ธันวาคม 2026 โทร 111 เมื่อต้องการตำรวจ ดับเพลิง หรือรถพยาบาล เจ้าหน้าที่จะถามว่าต้องการหน่วยใด สาย 111 ไม่มีค่าใช้จ่าย และโทรจากมือถือได้แม้ไม่มีเครดิต',
      en: 'Checked 2 December 2026. Call 111 for Police, Fire, or Ambulance. The operator asks which service you need. 111 calls are free, including from a mobile with no credit.',
    },
  },
]

export const LEARN_REVIEW: LearnCopy = {
  th: 'ฉบับนี้ยังไม่เผยแพร่ ส่วนที่ไม่มีแหล่งอ้างอิงเป็นวิธีวางแผน ไม่ใช่ราคาหรือกติกาของวันเดินทาง ส่วนที่มีแหล่งให้ดูวันที่ตรวจและเปิดลิงก์อีกครั้งก่อนใช้',
  en: 'This draft is not published. Sections without a source are planning methods, not prices or rules for your travel date. Where a source is listed, read the check date and open the link again before you use it.',
}

/** Real photo_spots rows used as travel photos. The caption stays the place name. */
export const LEARN_HERO_SLUG = 'milford-sound'

export const GUIDE_PLACE_SLUG: Record<string, string> = {
  'budget-time': 'queenstown',
  'city-transport': 'sydney-northern-beaches',
  'where-to-stay': 'arrowtown',
  'prep-checklist': 'bombo-headland',
  'nz-entry': 'nugget-point-lighthouse',
  'australia-visitor-visa-thai-passport': 'bruny-island-neck',
}

/** Guide-page slides. These slugs are not reused on the home cards or the hero. */
export const GUIDE_GALLERY: Record<string, string[]> = {
  'australia-visitor-visa-thai-passport': ['sea-cliff-bridge', 'melbourne-city-landmarks'],
  'nz-entry': ['lake-pukaki-peters-lookout', 'aoraki-hooker-valley', 'that-wanaka-tree'],
}

export const LEARN_GUIDES: LearnGuide[] = [
  {
    slug: 'budget-time',
    order: '01',
    tone: 'sage',
    title: { th: 'วางแผนงบและเวลา', en: 'Budget and time' },
    summary: { th: 'เตรียมตัวก่อนจอง', en: 'Before you book' },
    search: ['งบ', 'เวลา', 'budget', 'time', 'เงิน', 'แผน'],
    sourceIds: [],
    steps: [
      {
        title: { th: 'แยกหมวดค่าใช้จ่ายก่อนหาราคา', en: 'Name the cost groups first' },
        body: {
          th: 'เขียนหมวดที่ต้องจ่ายเองให้ครบก่อน: เดินทางข้ามเมือง ที่พัก อาหาร เดินทางในเมือง ประกัน เน็ต และกิจกรรม คู่มือนี้ไม่ใส่ตัวเลขราคา',
          en: 'List what you pay yourself: travel between cities, stay, food, local transport, insurance, data, and activities. This guide has no prices.',
        },
      },
      {
        title: { th: 'ใส่ตัวเลขจากแหล่งที่เปิดเอง', en: 'Add numbers from the source you open' },
        body: {
          th: 'ราคาตั๋วและที่พักเปลี่ยนทุกวัน ให้เปิดเว็บสายการบินหรือที่พักแล้วจดเอง อย่าใช้ตัวเลขจากโพสต์เก่าหรือจากคู่มือนี้',
          en: 'Fares and room rates change. Open the airline or stay site and write the number down yourself.',
        },
      },
      {
        title: { th: 'ล็อกจำนวนวันก่อนจองที่พัก', en: 'Lock the number of days first' },
        body: {
          th: 'จำนวนคืนเปลี่ยนงบทั้งก้อน ตัดสินความยาวทริปก่อน แล้วค่อยหาที่พักให้ตรงจำนวนคืนนั้น',
          en: 'The number of nights changes the whole budget. Decide the length, then look for a stay that matches it.',
        },
      },
      {
        title: { th: 'อย่านับวันเดินทางเป็นวันเที่ยว', en: 'Do not count travel days as sightseeing' },
        body: {
          th: 'วันที่ย้ายเมืองหรือรอเที่ยวบินมักเหลือน้อยสำหรับเดินเล่น ให้แยกวันเดินทางออกจากวันอยู่ในเมือง',
          en: 'A moving day is usually a short day in the city. Keep travel days separate from days you stay put.',
        },
      },
    ],
  },
  {
    slug: 'city-transport',
    order: '02',
    tone: 'sand',
    title: { th: 'เดินทางในเมือง', en: 'Getting around a city' },
    summary: { th: 'รถสาธารณะและการเดินทาง', en: 'Transit and getting around' },
    search: ['เดินทาง', 'รถ', 'transport', 'bus', 'train', 'เมือง'],
    sourceIds: ['transport-nsw', 'tas-fares'],
    steps: [
      {
        title: { th: 'เขียนจุดเริ่มกับจุดที่อยากไปในหนึ่งวัน', en: 'Write the start and the stops' },
        body: {
          th: 'เลือกไม่เกินสามจุดในหนึ่งวัน แล้วเรียงตามทิศทางเดียวกัน จะได้ไม่ข้ามเมืองไปมา',
          en: 'Pick up to three stops in one day and keep them in one direction.',
        },
      },
      {
        title: { th: 'เช็กว่าระยะนั้นเดินได้หรือไม่', en: 'Check whether you can walk it' },
        body: {
          th: 'เปิดแผนที่แล้วดูเวลาเดินจริง ถ้ามีคนในกลุ่มเดินไม่ไหว ให้เปลี่ยนจุดหรือใช้รถสาธารณะช่วงนั้น',
          en: 'Check the walking time on a map. If someone in the group cannot walk it, change the stop or ride that leg.',
        },
      },
      {
        title: { th: 'ดูวิธีซื้อบัตรจากผู้ให้บริการของเมืองนั้น', en: 'Read the operator’s own ticket page' },
        body: {
          th: 'ซิดนีย์และนิวเซาท์เวลส์ให้เปิด transportnsw.info แล้ววางเส้นทางของวันที่จะไป แอปนี้ไม่คัดลอกราคาหรือตาราง แทสเมเนียดูหน้าที่อ้างด้านล่าง เพราะเงื่อนไขค่าโดยสารมีวันหมดอายุ',
          en: 'For Sydney and New South Wales, open transportnsw.info and plan the route for your date. This app copies no fares or timetables. For Tasmania, use the source below, because the fare rule has an end date.',
        },
      },
    ],
  },
  {
    slug: 'where-to-stay',
    order: '03',
    tone: 'sand',
    title: { th: 'เลือกที่พักและย่าน', en: 'Where to stay' },
    summary: { th: 'ใกล้อะไร เดินทางสะดวกไหม', en: 'What is nearby, and how you move' },
    search: ['ที่พัก', 'ย่าน', 'hotel', 'stay', 'neighbourhood', 'ที่นอน'],
    sourceIds: [],
    steps: [
      {
        title: { th: 'เลือกจากจุดที่ต้องไปบ่อย', en: 'Stay near the place you visit most' },
        body: {
          th: 'ถามว่าแต่ละวันคุณออกจากที่พักไปไหน ย่านที่ดังไม่ช่วย ถ้าระยะเดินทางกินเวลาทั้งเช้า',
          en: 'Ask where you leave from each morning. A famous area does not help if the ride takes the whole morning.',
        },
      },
      {
        title: { th: 'ถามสามข้อก่อนจอง', en: 'Ask three questions before you book' },
        body: {
          th: 'ไปจุดหมายหลักใช้เวลานานไหม เดินกลับตอนค่ำได้ไหม และของกินที่ต้องใช้มีใกล้ไหม',
          en: 'How long to the main place, can you walk back at night, and is food close enough.',
        },
      },
      {
        title: { th: 'อ่านเงื่อนไขยกเลิกก่อนจ่าย', en: 'Read the cancel rule before you pay' },
        body: {
          th: 'คู่มือนี้ไม่แนะนำโรงแรมใดเป็นข้อเท็จจริง ให้เทียบเงื่อนไขยกเลิกบนหน้าที่คุณกำลังจะจ่าย',
          en: 'This guide names no hotel. Compare the cancellation rule on the page you are about to pay.',
        },
      },
    ],
  },
  {
    slug: 'prep-checklist',
    order: '04',
    tone: 'sage',
    title: { th: 'เตรียมตัวให้ปลอดภัย', en: 'Before you leave' },
    summary: { th: 'เช็กลิสต์ก่อนออกเดินทาง', en: 'A checklist before departure' },
    search: ['เตรียมตัว', 'เช็กลิสต์', 'ปลอดภัย', 'checklist', 'prep', 'passport', 'วีซ่า', 'visa'],
    sourceIds: ['home-affairs-visitor', 'nz-visit', 'au-000', 'nz-111'],
    steps: [
      {
        title: { th: 'ตรวจเอกสารจากเว็บทางการเท่านั้น', en: 'Check documents on the official site' },
        body: {
          th: 'หนังสือเดินทางและกฎเข้าเมืองต้องอ่านจากหน่วยงานของประเทศนั้น ถ้าจะไปนิวซีแลนด์ ให้เปิดคู่มือ “เข้านิวซีแลนด์ แยกตามพาสปอร์ต” แล้วเปิดลิงก์ท้ายหน้านั้นเอง คู่มือนี้ไม่ตัดสินแทนคุณ',
          en: 'Passport and entry rules must come from that country’s official site. For New Zealand, open the guide “Entering New Zealand, by passport”, then open the links at the end yourself. This guide does not decide for you.',
        },
      },
      {
        title: { th: 'ทำสำเนาและบอกคนที่บ้าน', en: 'Copy documents and tell someone at home' },
        body: {
          th: 'เก็บสำเนาหนังสือเดินทางไว้คนละที่กับตัวจริง และบอกวันเดินทางกับที่พักกับคนที่ติดต่อได้',
          en: 'Keep a copy of your passport separate from the original, and tell someone your dates and stay.',
        },
      },
      {
        title: { th: 'ยาและเบอร์ฉุกเฉินให้ตรวจเอง', en: 'Medicine and emergency numbers are yours to check' },
        body: {
          th: 'จัดยาประจำตัวเอง เบอร์ฉุกเฉินที่ยืนยันเมื่อ 2 ธันวาคม 2026 คือ 000 ในออสเตรเลีย และ 111 ในนิวซีแลนด์ รายละเอียดและข้อยกเว้นอยู่ที่แหล่งด้านล่าง ตรวจซ้ำก่อนเดินทาง',
          en: 'Pack your own medicine. Emergency numbers confirmed on 2 December 2026 are 000 in Australia and 111 in New Zealand. Exceptions are in the sources below. Check again before you travel.',
        },
      },
    ],
  },
  {
    slug: 'nz-entry',
    order: '05',
    tone: 'sand',
    title: { th: 'เข้านิวซีแลนด์ แยกตามพาสปอร์ต', en: 'Entering New Zealand, by passport' },
    summary: {
      th: 'สี่กรณี ไม่ใช้คำแนะนำเดียวกันกับทุกคน',
      en: 'Four situations. One note does not fit everyone',
    },
    search: ['วีซ่า', 'นิวซีแลนด์', 'nzeta', 'visa', 'พาสปอร์ต', 'passport', 'pr', 'นักเรียน', 'ออสเตรเลีย'],
    sourceIds: ['nz-visitor-visa', 'nz-nzeta', 'nz-au-entry', 'nz-waiver', 'nz-nztd', 'nz-which-document'],
    steps: [
      {
        title: { th: 'อ่านให้ตรงกรณี แล้วตรวจเครื่องมือของรัฐก่อนจอง', en: 'Match your case, then use the official tool before you book' },
        body: {
          th: 'คู่มือนี้ไม่ได้รับรองว่าคุณจะได้วีซ่า และไม่วินิจฉัยสถานะของแต่ละคน การยื่นจากประเทศไทยหรือจากออสเตรเลียไม่ได้เปลี่ยนข้อกำหนดที่อิงกับพาสปอร์ตโดยตัวมันเอง สิ่งที่เปลี่ยนข้อกำหนดคือชนิดพาสปอร์ต สถานะเช่น Australian PR และวีซ่านิวซีแลนด์ที่คุณมีอยู่แล้ว ก่อนจองให้เปิดเครื่องมือตรวจของ INZ จากหน้า govt.nz ในแหล่งด้านล่าง แล้วใส่ข้อมูลของคุณเอง ค่าธรรมเนียมและระยะเวลาดำเนินการเปลี่ยนได้ ให้อ่านบนหน้า INZ ในวันที่คุณจะยื่น',
          en: 'This guide does not promise that you will be approved, and it does not diagnose anyone’s status. Lodging an application in Thailand or in Australia does not, by itself, change a rule that follows the passport. What can change the rule is the passport, a status such as Australian permanent residence, and a New Zealand visa you already hold. Before you book, open the INZ check linked from the govt.nz page in the sources below and enter your own details. Fees and processing times change. Read them on the INZ page on the day you apply.',
        },
      },
      {
        title: { th: 'ผู้ถือพาสปอร์ตไทย ที่จะยื่น Visitor Visa จากประเทศไทย', en: 'Thai passport, applying for a Visitor Visa from Thailand' },
        body: {
          th: 'เมื่อ 2 ธันวาคม 2026 ประเทศไทยไม่อยู่ในรายชื่อ visa waiver ดังนั้นผู้ถือพาสปอร์ตไทยโดยทั่วไปต้องมี Visitor Visa ก่อนเดินทาง ไม่ใช่แค่ NZeTA เว้นแต่มีวีซ่าหรือสถานะนิวซีแลนด์ประเภทอื่นที่เปลี่ยนข้อกำหนด หน้า Visitor Visa แนะนำอย่าจองการเดินทางที่คืนเงินไม่ได้จนกว่าจะได้รับการอนุมัติ เปิดหน้า Visitor Visa แล้วทำตามขั้นตอนบนหน้านั้น',
          en: 'On 2 December 2026 Thailand was not on the visa-waiver list, so a Thai passport holder generally needs a Visitor Visa before travel, not only an NZeTA, unless another New Zealand visa or status changes that requirement. The Visitor Visa page recommends not booking non-refundable travel until the visa is approved. Open the Visitor Visa page and follow the steps there.',
        },
      },
      {
        title: {
          th: 'ผู้ถือพาสปอร์ตไทย ที่อยู่ในออสเตรเลียด้วยวีซ่าชั่วคราว',
          en: 'Thai passport, in Australia on a temporary visa',
        },
        body: {
          th: 'วีซ่านักเรียน วีซ่าทำงาน หรือวีซ่าชั่วคราวอื่นของออสเตรเลียไม่ใช่ Australian PR หน้า INZ แยกคนกลุ่มนี้ออกจากผู้ถือ PR และบอกว่าผู้ถือวีซ่าชั่วคราวของออสเตรเลียอาจต้องมีวีซ่าก่อนไปนิวซีแลนด์ พาสปอร์ตไทยยังไม่อยู่ในรายชื่อ visa waiver เมื่อ 2 ธันวาคม 2026 ดังนั้นอย่าใช้ NZeTA แบบผู้ถือ PR และอย่าคิดว่าสิทธิ์เท่า Australian PR ให้ตรวจด้วยพาสปอร์ตไทยและวีซ่าออสเตรเลียที่คุณถือจริง',
          en: 'An Australian student visa, work visa, or other temporary visa is not Australian permanent residence. INZ separates this group from permanent residents and says a temporary Australian visa holder may need a visa before visiting New Zealand. A Thai passport was still outside the visa-waiver list on 2 December 2026, so do not use the permanent-resident NZeTA path and do not assume the same rights as an Australian permanent resident. Check with your Thai passport and the Australian visa you actually hold.',
        },
      },
      {
        title: { th: 'ผู้ถือพาสปอร์ตไทย ที่เป็น Australian Permanent Resident', en: 'Thai passport, and you are an Australian permanent resident' },
        body: {
          th: 'กรณีนี้ดูที่สถานะ PR ไม่ใช่ที่การยื่นจากประเทศใด เมื่อ 2 ธันวาคม 2026 หน้า INZ บอกว่าผู้ถือ Australian PR โดยทั่วไปต้องมี NZeTA ก่อนเดินทาง เว้นแต่มีวีซ่านิวซีแลนด์ที่ใช้ได้อยู่แล้ว และโดยปกติจะได้ Australian Resident Visa เมื่อถึงนิวซีแลนด์ ถ้ามี Australian Permanent Resident Visa หรือ Resident Return Visa ที่เดินทางกลับออสเตรเลียได้ และผ่านข้อกำหนดด้าน character อาจถูกปฏิเสธได้ พกสำเนาวีซ่า PR ตามที่หน้านั้นบอก และตอบ NZTD ให้ตรงสถานะ',
          en: 'This case follows permanent residence, not the country where you lodge a form. On 2 December 2026 the INZ page said Australian permanent residents generally need an NZeTA before travel unless they already hold a valid New Zealand visa, and are normally given an Australian Resident Visa on arrival if they hold a current Australian permanent resident visa or resident return visa that allows return to Australia and they meet the character requirements. Refusal is possible. Carry the copy the page asks for, and answer the NZTD to match that status.',
        },
      },
      {
        title: { th: 'ผู้ถือพาสปอร์ตออสเตรเลีย', en: 'Australian passport' },
        body: {
          th: 'เมื่อ 2 ธันวาคม 2026 หน้า INZ บอกว่าผู้ถือพาสปอร์ตออสเตรเลียโดยทั่วไปไม่ต้องยื่นวีซ่าหรือ NZeTA ล่วงหน้า และโดยปกติจะได้ Australian Resident Visa เมื่อถึงนิวซีแลนด์ ถ้าพาสปอร์ตออสเตรเลียใช้ได้ หรือมีพาสปอร์ตต่างประเทศที่รับรองสัญชาติออสเตรเลียตามหน้าที่หน้านั้นระบุ และผ่านข้อกำหนดด้าน character หน้า govt.nz ก็ยกตัวอย่างผู้ถือพาสปอร์ตออสเตรเลียว่าไม่ต้องมีวีซ่าหรือ NZeTA การได้รับอนุญาตเมื่อถึงไม่ได้รับประกันทุกคน',
          en: 'On 2 December 2026 the INZ page said an Australian passport holder generally does not apply for a visa or an NZeTA beforehand, and is normally given an Australian Resident Visa on arrival if the Australian passport is valid, or a foreign passport carries the Australian citizenship evidence that page describes, and they meet the character requirements. The govt.nz page also gives Australian passport holders as an example of people who need neither a visa nor an NZeTA. Arrival permission is not guaranteed for every person.',
        },
      },
      {
        title: { th: 'ทุกกรณีต้องทำ New Zealand Traveller Declaration', en: 'Every case still needs a New Zealand Traveller Declaration' },
        body: {
          th: 'เมื่อ 2 ธันวาคม 2026 หน้า NZTD และหน้าผู้ถือพาสปอร์ตออสเตรเลียบอกว่าทุกคนที่เข้านิวซีแลนด์ต้องทำ NZTD รวมผู้ที่มีวีซ่าหรือ NZeTA แล้ว หน้า NZTD บอกว่าไม่มีค่าใช้จ่าย ช่วงเวลาที่ยื่นได้ให้อ่านบนหน้านั้นใกล้วันเดินทาง ไม่ใช่จากความจำในแอปนี้',
          en: 'On 2 December 2026 the NZTD page and the Australian passport page said everyone entering New Zealand must complete an NZTD, including people who already have a visa or an NZeTA. The NZTD page said it is free. Read that page close to your travel date for when you can submit it. Do not rely on a time remembered from this app.',
        },
      },
    ],
  },
  {
    slug: 'australia-visitor-visa-thai-passport',
    order: '06',
    tone: 'sage',
    title: {
      th: 'ขอวีซ่าท่องเที่ยวออสเตรเลียจากไทย — สำหรับผู้ถือพาสปอร์ตไทย',
      en: 'Australian visitor visa from Thailand — Thai passport',
    },
    summary: {
      th: 'สำหรับคนถือพาสปอร์ตไทยที่อยู่นอกออสเตรเลียและจะไปเที่ยว คนละขั้นตอนกับคู่มือนิวซีแลนด์',
      en: 'For a Thai passport holder outside Australia who wants to visit. A different process from the New Zealand guide',
    },
    search: ['ออสเตรเลีย', 'australia', 'visitor', '600', 'evisitor', '651', 'พาสปอร์ตไทย', 'thai passport', 'ท่องเที่ยว'],
    sourceIds: ['au-600-tourist-overseas', 'au-evisitor-651', 'au-600-frequent'],
    steps: [
      {
        title: { th: 'คู่มือนี้สำหรับใคร และไม่ใช่คู่มือนิวซีแลนด์', en: 'Who this is for, and why it is not the New Zealand guide' },
        body: {
          th: 'คู่มือนี้สำหรับผู้ถือพาสปอร์ตไทยที่อยู่นอกออสเตรเลียและต้องการเดินทางไปท่องเที่ยว คู่มือไม่ได้รับรองว่าจะได้วีซ่า และไม่ตัดสินว่าคุณเข้าเกณฑ์ การเข้าประเทศนิวซีแลนด์เป็นอีกหน่วยงานและอีกขั้นตอน อยู่ในคู่มือเข้านิวซีแลนด์ ไม่เอากติกาของสองประเทศมาปนกัน',
          en: 'This guide is for a Thai passport holder who is outside Australia and wants to travel there as a visitor. It does not promise a visa and it does not decide whether you qualify. Entering New Zealand is a different authority and a different process. That sits in the New Zealand entry guide. Do not mix the two countries’ rules.',
        },
      },
      {
        title: {
          th: 'แนวทางหลักคือ Visitor visa (subclass 600) สาย Tourist stream จากนอกออสเตรเลีย',
          en: 'The main path is a Visitor visa (subclass 600), Tourist stream, from outside Australia',
        },
        body: {
          th: 'เมื่อ 2 ธันวาคม 2026 หน้า Tourist stream (apply outside Australia) บอกว่าสายนี้ใช้เยี่ยมชมในฐานะนักท่องเที่ยว ล่องเรือ หรือเยี่ยมครอบครัวและเพื่อน และต้องอยู่นอกออสเตรเลียทั้งตอนยื่นและตอนที่มีการตัดสิน หน้าเดียวกันบอกว่าต้องตั้งใจไปเยี่ยมชมเท่านั้น มีเงินเพียงพอสำหรับช่วงที่อยู่ และไม่ทำงานในออสเตรเลีย ขั้นตอนบนหน้านั้นเป็นภาพรวมห้าขั้น คือก่อนยื่น เตรียมเอกสารซึ่งรวมคำแปลภาษาอังกฤษ ยื่นด้วยปุ่ม Apply หลังยื่น และรับผลเป็นหนังสือซึ่งอาจเป็นการอนุมัติหรือการปฏิเสธ รายการเอกสาร ค่าธรรมเนียม และระยะเวลาดำเนินการให้อ่านบนหน้านั้นและเครื่องมือของ Home Affairs ในวันที่คุณจะยื่น',
          en: 'On 2 December 2026 the Tourist stream (apply outside Australia) page said this stream lets you visit as a tourist, go on a cruise, or visit family and friends, and that you must be outside Australia when you apply and when the visa is decided. The same page said you must intend to visit only, have enough money for your stay, and not work in Australia. Its overview has five steps: before you apply, gather documents including English translations, apply with the Apply button, after you apply, and a written outcome, which can be a grant or a refusal. Read the document list, the fee, and the processing time on that page and the Home Affairs tools on the day you apply.',
        },
      },
      {
        title: { th: 'อย่าใช้ eVisitor (subclass 651) ด้วยพาสปอร์ตไทย', en: 'Do not use an eVisitor (subclass 651) on a Thai passport' },
        body: {
          th: 'เมื่อ 2 ธันวาคม 2026 หน้า eVisitor บอกว่าต้องเป็นพลเมืองและถือพาสปอร์ตที่ใช้ได้จากประเทศในรายชื่อ เปิดรายชื่อแล้วไม่พบประเทศไทย ดังนั้นอย่าแนะนำหรือเริ่มสมัคร eVisitor สำหรับผู้ถือพาสปอร์ตไทย รายชื่อเปลี่ยนได้ ให้เปิดหน้าเดิมก่อนยื่นทุกครั้ง หน้าเดียวกันมีประกาศว่าตั้งแต่วันที่ 28 พฤศจิกายน 2026 วีซ่า visitor ใหม่มีเงื่อนไข No Further Stay (8503) ให้อ่านประกาศและแท็บ About this visa บนหน้านั้นก่อนวางแผน',
          en: 'On 2 December 2026 the eVisitor page said you must be a citizen of, and hold a valid passport from, a country on its list. Thailand was not on the list that was opened, so do not recommend or start an eVisitor for a Thai passport holder. The list can change. Open that page again before every application. The same page showed a notice that from 28 November 2026 new visitor visas include a No Further Stay condition (8503). Read that notice and the About this visa tab before you make plans.',
        },
      },
      {
        title: { th: 'Frequent Traveller stream เป็นกรณีแยก ไม่ใช่ทางมาตรฐาน', en: 'The Frequent Traveller stream is a separate case, not the standard path' },
        body: {
          th: 'เมื่อ 2 ธันวาคม 2026 หน้า Frequent traveller stream บอกว่าสายนี้สำหรับพลเมืองของประเทศในรายชื่อ ซึ่งรวมประเทศไทย ที่เดินทางไปออสเตรเลียบ่อยเพื่อท่องเที่ยวหรือกิจกรรม business visitor การที่ประเทศไทยอยู่ในรายชื่อไม่ได้รับรองว่าคุณเข้าเกณฑ์ ต้องอ่านแท็บ Eligibility และข้อกำหนดบนหน้านั้นเอง รวมถึงเรื่อง biometrics ที่หน้านั้นลิงก์ไว้ สำหรับการไปเที่ยวทั่วไปให้เริ่มที่ Tourist stream ไม่ใช่สายนี้',
          en: 'On 2 December 2026 the Frequent traveller stream page said it is for citizens of listed countries, including Thailand, who travel often to Australia for tourism or business visitor activities. Thailand being on that list does not mean you qualify. Read the Eligibility tab and the requirements on that page, including the biometrics information it links to. For an ordinary visit, start with the Tourist stream, not this stream.',
        },
      },
    ],
  },
]

export function learnText(copy: LearnCopy, lang: LearnLang): string {
  return copy[lang]
}

export function sourcesById(ids: string[]): LearnSource[] {
  return ids
    .map((id) => LEARN_SOURCES.find((source) => source.id === id))
    .filter((source): source is LearnSource => Boolean(source))
}

export const PLAN_ITEMS: { id: string; label: LearnCopy }[] = [
  {
    id: 'days',
    label: {
      th: 'กำหนดจำนวนวันเอง แล้วนับวันเดินทางแยกจากวันอยู่ในเมือง',
      en: 'Set your own number of days, and keep travel days separate from days in one place',
    },
  },
  {
    id: 'budget-groups',
    label: {
      th: 'เขียนหมวดค่าใช้จ่ายครบ โดยยังไม่ใส่ราคาจากความจำ',
      en: 'List every cost group, with no prices from memory',
    },
  },
  {
    id: 'stay',
    label: {
      th: 'เลือกย่านจากจุดที่ต้องไปบ่อย และอ่านเงื่อนไขยกเลิกก่อนจ่าย',
      en: 'Pick a neighbourhood from where you go most, and read the cancel rule before you pay',
    },
  },
  {
    id: 'transport',
    label: {
      th: 'เปิดเว็บขนส่งทางการของเมืองนั้นในวันที่จะไป',
      en: 'Open that city’s official transport site for the date you will travel',
    },
  },
  {
    id: 'documents',
    label: {
      th: 'เปิดหน้าวีซ่าทางการของประเทศนั้นเอง แอปนี้ไม่ตัดสินแทน',
      en: 'Open that country’s official visa page yourself. This app does not decide for you',
    },
  },
  {
    id: 'emergency',
    label: {
      th: 'จดเบอร์ฉุกเฉินจากแหล่งที่อ้างในคู่มือเตรียมตัว แล้วตรวจซ้ำ',
      en: 'Write down the emergency number from the prep-guide sources, then check it again',
    },
  },
]

export function searchLearn(query: string): LearnGuide[] {
  const q = query.trim().toLowerCase()
  if (q.length < 2) return []
  const hit = (blob: string[]) => blob.some((item) => item.toLowerCase().includes(q))
  return LEARN_GUIDES.filter((guide) =>
    hit([guide.title.th, guide.title.en, guide.summary.th, guide.summary.en, ...guide.search]),
  )
}
