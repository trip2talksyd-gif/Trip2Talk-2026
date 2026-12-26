/**
 * Customer notice about photography limits on every trip detail page.
 * Edit the title and bullets here only. The wording must not say or imply
 * that Trip2Talk holds a park photography licence.
 */
export const PHOTO_LIMITS_TITLE = {
  en: 'Photography limits',
  th: 'ข้อจำกัดเรื่องการถ่ายภาพ',
} as const

export const PHOTO_LIMITS_ITEMS = [
  {
    en: "Photography in national parks depends on each park's rules and permissions. Some spots may be unavailable or need to change.",
    th: 'การถ่ายภาพในอุทยานแห่งชาติขึ้นอยู่กับกฎและการอนุญาตของแต่ละอุทยาน บางจุดอาจถ่ายไม่ได้หรือต้องเปลี่ยนจุดถ่าย',
  },
  {
    en: 'We only photograph from tracks that are open to visitors, and we do not use drones in parks.',
    th: 'เราถ่ายภาพบนทางเดินที่เปิดให้เข้าเท่านั้น และไม่ใช้โดรนในอุทยาน',
  },
  {
    en: 'Southern lights, the Milky Way, and sunrise or sunset light depend on nature and weather and cannot be guaranteed.',
    th: 'แสงใต้ ทางช้างเผือก และแสงเช้าเย็นขึ้นกับธรรมชาติและสภาพอากาศ ไม่สามารถรับประกันได้',
  },
  {
    en: 'Please stay at least 2 metres away from wildlife. Do not touch or feed animals.',
    th: 'กรุณาอยู่ห่างสัตว์ป่าอย่างน้อย 2 เมตร ห้ามจับหรือให้อาหาร',
  },
  {
    en: 'If a photo spot has to change, we will let you know and arrange another suitable spot.',
    th: 'หากต้องเปลี่ยนจุดถ่าย เราจะแจ้งให้ทราบและจัดจุดอื่นที่เหมาะสมให้',
  },
] as const

/** Extra line for Uluru trips only. Sacred sites there must not be photographed. */
export const PHOTO_LIMITS_ULURU_ITEM = {
  en: "Uluru and Kata Tjuta have sacred sites where photography is not allowed. Please follow the signs and your photographer's guidance.",
  th: 'ที่ Uluru และ Kata Tjuta มีจุดศักดิ์สิทธิ์ที่ห้ามถ่ายภาพ กรุณาทำตามป้ายและคำแนะนำของช่างภาพ',
} as const
