import type { Tour } from '../types/tour'

type Listed = Pick<Tour, 'trip_code' | 'name_en' | 'departure_date'>

/** A departure date only counts if it is today or later; past dates are treated as "ask us". */
export function upcomingDate(trip: Pick<Tour, 'departure_date'>, today: string): string | null {
  const d = trip.departure_date?.slice(0, 10)
  return d && d >= today ? d : null
}

/**
 * One card per trip name (several dated rounds share a name), keeping the soonest round.
 * Soonest departure first; trips without an upcoming date go last in their given order.
 */
export function homeTripList<T extends Listed>(rows: T[], today: string): T[] {
  const byName = new Map<string, T>()
  for (const trip of rows) {
    const key = (trip.name_en || trip.trip_code).trim().toLowerCase()
    const prev = byName.get(key)
    const a = prev && upcomingDate(prev, today)
    const b = upcomingDate(trip, today)
    if (!prev || (b && (!a || b < a))) byName.set(key, trip)
  }
  const order = (trip: T) => upcomingDate(trip, today) ?? '9999-12-31'
  return [...byName.values()].sort((x, y) => order(x).localeCompare(order(y)))
}
