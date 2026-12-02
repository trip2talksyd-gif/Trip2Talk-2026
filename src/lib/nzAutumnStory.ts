/** Pilot scroll-story facts. Null/0 money and null seats stay missing — do not invent them. */

export type StoryTourRow = {
  trip_code?: string | null
  name_th?: string | null
  name_en?: string | null
  departure_date?: string | null
  price_aud?: number | null
  deposit_aud?: number | null
  max_seats?: number | null
  booked_seats?: number | null
}

/** General-trip cap for this pilot. Full = 6 icons. */
export const NZ_STORY_SEAT_CAP = 6

export type StoryOffer = {
  title: string
  departureLabel: string
  priceLabel: string
  depositLabel: string
  priceMissing: boolean
  seatsMissing: boolean
  daysLeft: number | null
  countdownLabel: string
  /** Length NZ_STORY_SEAT_CAP. true = still free. */
  seats: boolean[] | null
  freeSeats: number | null
}

function moneyMissing(n: number | null | undefined): boolean {
  return n == null || !Number.isFinite(n) || n <= 0
}

function aud(n: number): string {
  return `A$${Math.round(n).toLocaleString('en-AU')}`
}

export function isNzAutumnRow(row: StoryTourRow): boolean {
  // Match ONLY the April 2027 Autumn tour (not spring lupins)
  return row.departure_date === '2027-04-05' || row.trip_code === 'NZ-6D5N-APR'
}

export function daysUntilDeparture(iso: string | null | undefined, today: Date): number | null {
  if (!iso) return null
  const dep = new Date(`${iso.slice(0, 10)}T00:00:00`)
  if (Number.isNaN(dep.getTime())) return null
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  return Math.round((dep.getTime() - start.getTime()) / 86_400_000)
}

export function storyOffer(row: StoryTourRow, today = new Date()): StoryOffer {
  const priceMissing = moneyMissing(row.price_aud)
  const depositMissing = moneyMissing(row.deposit_aud)
  const seatsMissing = row.booked_seats == null || !Number.isFinite(row.booked_seats)
  const daysLeft = daysUntilDeparture(row.departure_date, today)
  const booked = seatsMissing
    ? 0
    : Math.max(0, Math.min(NZ_STORY_SEAT_CAP, Math.round(row.booked_seats as number)))

  return {
    title: row.name_th?.trim() || row.name_en?.trim() || 'นิวซีแลนด์',
    departureLabel: row.departure_date?.slice(0, 10) || 'สอบถามวันออกเดินทาง',
    priceLabel: priceMissing ? 'สอบถามราคา' : `${aud(row.price_aud as number)} ต่อท่าน`,
    depositLabel: depositMissing ? 'สอบถามมัดจำ' : `มัดจำ ${aud(row.deposit_aud as number)} ต่อท่าน`,
    priceMissing: priceMissing || depositMissing,
    seatsMissing,
    daysLeft,
    countdownLabel:
      daysLeft == null
        ? 'สอบถามวันออกเดินทาง'
        : daysLeft > 0
          ? `อีก ${daysLeft} วัน`
          : daysLeft === 0
            ? 'ออกเดินทางวันนี้'
            : 'เดินทางไปแล้ว',
    seats: seatsMissing ? null : Array.from({ length: NZ_STORY_SEAT_CAP }, (_, i) => i >= booked),
    freeSeats: seatsMissing ? null : NZ_STORY_SEAT_CAP - booked,
  }
}
