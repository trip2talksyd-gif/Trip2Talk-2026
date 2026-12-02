export const TRIP_FEELS = ['own', 'guided', 'arranged'] as const
export const TRIP_STYLES = ['photo', 'landscape', 'coast'] as const

export type TripFeel = (typeof TRIP_FEELS)[number]
export type TripStyle = (typeof TRIP_STYLES)[number]

export type TripPreview = {
  days: number
  places: string[]
  titleTh: string
  titleEn: string
  pictureTh: string
  pictureEn: string
}

export function clampPreviewDays(value: number): number {
  if (!Number.isFinite(value)) return 1
  return Math.min(10, Math.max(1, Math.trunc(value)))
}

function placesFor(days: number, style: TripStyle): string[] {
  if (style === 'coast' && days <= 2) return ['Sydney Northern Beaches', 'Sea Cliff Bridge']
  if (style === 'coast' && days <= 5) return ['Kiama', 'Sea Cliff Bridge', 'Sydney']
  if (style === 'coast') return ['Sydney Northern Beaches', 'Kiama']
  if (style === 'photo' && days <= 2) return ['Sydney']
  if (style === 'photo' && days <= 5) return ['Hobart', 'Bruny Island']
  if (style === 'photo') return ['Queenstown', 'Lake Tekapo', 'Milford Sound / Piopiotahi']
  if (days <= 2) return ['Kiama', 'Bombo Headland']
  if (days <= 5) return ['Hobart', 'Cradle Mountain', 'Bruny Island']
  if (days >= 9) return ['Aoraki / Mount Cook', 'Lake Tekapo', 'Queenstown', 'Milford Sound / Piopiotahi']
  return ['Lake Tekapo', 'Aoraki / Mount Cook', 'Queenstown', 'Milford Sound / Piopiotahi']
}

function title(days: number, style: TripStyle): { th: string; en: string } {
  if (days >= 9 && style !== 'coast') return { th: 'เส้นทางยาวขึ้น อีกแบบของทริป', en: 'A longer road, a different trip' }
  if (days >= 6 && style === 'coast') return { th: 'ชายฝั่งหลายวัน', en: 'Several days on the coast' }
  if (days >= 6) return { th: 'ประมาณหนึ่งสัปดาห์บนถนน', en: 'About a week on the road' }
  if (days <= 2 && style === 'photo') return { th: 'วันเดียวเพื่อถ่ายภาพ', en: 'One day for photos' }
  if (days <= 2 && style === 'coast') return { th: 'วันเดียวใกล้ชายฝั่ง', en: 'One day on the coast' }
  if (days <= 2) return { th: 'วันเดียวกับจุดชมวิว', en: 'One day at a lookout' }
  return { th: 'ทริปสั้น ไม่กี่คืน', en: 'A short trip, a few nights' }
}

function picture(days: number, feel: TripFeel, style: TripStyle): { th: string; en: string } {
  const coastLong = style === 'coast' && days >= 6
  if (feel === 'own' && coastLong) {
    return {
      th: 'อยู่กับชายฝั่งและเลือกจุดเอง วันยิ่งมากยิ่งต้องแบ่งที่พักเอง ตัวอย่างนี้ไม่จองรถและไม่จองห้อง',
      en: 'Stay with the coast and choose each stop. More days means you split your own bases. This preview does not reserve a car or a room.',
    }
  }
  if (feel === 'own' && days >= 6) {
    return {
      th: 'เส้นทางยาวขึ้น คุณเป็นคนแบ่งเมืองพักเอง ตัวอย่างนี้ไม่จองรถและไม่จองห้อง',
      en: 'The road gets longer and you choose where to sleep. This preview does not reserve a car or a room.',
    }
  }
  if (feel === 'own') {
    return {
      th: 'ไปช้า ๆ ด้วยตัวเอง จุดน้อยลง และไม่มีคนถือตารางเวลาให้',
      en: 'Go slowly on your own, with fewer stops and nobody else holding the schedule.',
    }
  }
  if (feel === 'guided' && days <= 2) {
    return {
      th: 'เวลาอยู่กับภาพมากกว่าการเปลี่ยนจุด ช่างภาพไปด้วย และยังไม่ใช่การจองที่นั่ง',
      en: 'Time goes to the photos rather than to changing places. A photographer comes along. This is not a seat reservation.',
    }
  }
  if (feel === 'guided') {
    return {
      th: 'กลุ่มเล็ก มีช่างภาพ แวะน้อยลงเพื่อให้มีเวลาถ่าย ยังไม่ใช่การจองที่นั่ง',
      en: 'A small group and a photographer, with fewer stops so there is time to shoot. This is not a seat reservation.',
    }
  }
  if (coastLong) {
    return {
      th: 'ทริปยาวที่จัดเส้นทางไว้ในคลังนี้เป็นทะเลสาบและภูเขา ไม่ใช่สัปดาห์บนชายหาด',
      en: 'The longer arranged trips in this library follow lakes and mountains, not a week of beaches.',
    }
  }
  if (days >= 9) {
    return {
      th: 'เส้นทางที่จัดไว้ยาวขึ้น คนทั้งกลุ่มไปตามลำดับเดียวกัน ยังไม่ใช่ราคาหรือที่นั่ง',
      en: 'The arranged road gets longer. The group follows one order. This is not a price or a seat.',
    }
  }
  return {
    th: 'มีคนจัดลำดับจุดให้ เดินตามเส้นนั้นได้เลย ยังไม่ใช่ราคาหรือที่นั่ง',
    en: 'Someone orders the stops and you can follow that path. This is not a price or a seat.',
  }
}

export function tripPreview(daysInput: number, feel: TripFeel, style: TripStyle): TripPreview {
  const days = clampPreviewDays(daysInput)
  const heading = title(days, style)
  const scene = picture(days, feel, style)
  return {
    days,
    places: placesFor(days, style),
    titleTh: heading.th,
    titleEn: heading.en,
    pictureTh: scene.th,
    pictureEn: scene.en,
  }
}
