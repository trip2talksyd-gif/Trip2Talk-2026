/** วันที่ทริปแบบช่วง เช่น 22–25 ม.ค. 2027 (ปี ค.ศ. ให้ตรงกับตั๋วเครื่องบิน) */
type DatedTrip = { departure_date?: string | null; duration_days?: number | null }

const DAY = 86_400_000

export function tripDateRange(trip: DatedTrip, lang: 'th' | 'en'): string {
  if (!trip.departure_date) return ''
  const start = new Date(`${trip.departure_date.slice(0, 10)}T00:00:00Z`)
  const end = new Date(start.getTime() + (Math.max(1, trip.duration_days ?? 1) - 1) * DAY)
  return new Intl.DateTimeFormat(lang === 'th' ? 'th-TH-u-ca-gregory' : 'en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .formatRange(start, end)
    .replace(/ค\.ศ\.\s*/g, '')
}
