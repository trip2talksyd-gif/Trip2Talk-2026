import assert from 'node:assert/strict'
import test from 'node:test'
import { homeTripList } from '../src/lib/homeTrips.ts'
import { tripDateRange } from '../src/lib/tripDates.ts'

const trip = (trip_code: string, name_en: string, departure_date: string | null) => ({ trip_code, name_en, departure_date })
const TODAY = '2026-12-31'

test('homepage lists the soonest departure first', () => {
  const list = homeTripList(
    [trip('TAS-OCT', 'Tulips', '2027-10-11'), trip('NZ', 'New Zealand', '2027-04-05'), trip('TAS-JAN', 'Summer', '2027-01-22')],
    TODAY,
  )
  assert.deepEqual(list.map((t) => t.trip_code), ['TAS-JAN', 'NZ', 'TAS-OCT'])
})

test('rounds of one trip collapse to the soonest upcoming round', () => {
  const list = homeTripList([trip('OLD', 'Uluru', '2026-09-20'), trip('LATE', 'Uluru', '2027-09-20'), trip('SOON', 'Uluru', '2027-05-01')], TODAY)
  assert.deepEqual(list.map((t) => t.trip_code), ['SOON'])
})

test('past and undated trips go last', () => {
  const list = homeTripList([trip('PAST', 'A', '2026-01-01'), trip('NONE', 'B', null), trip('NEXT', 'C', '2027-03-01')], TODAY)
  assert.deepEqual(list.map((t) => t.trip_code), ['NEXT', 'PAST', 'NONE'])
})

test('Thai trip dates use the Gregorian year', () => {
  const text = tripDateRange({ departure_date: '2027-01-22', duration_days: 4 }, 'th')
  assert.match(text, /22.*25.*2027/)
  assert.doesNotMatch(text, /2570/)
})
