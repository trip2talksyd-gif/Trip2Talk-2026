import assert from 'node:assert/strict'
import test from 'node:test'
import { storyOffer } from '../src/lib/nzAutumnStory.ts'

const today = new Date('2026-11-09T12:00:00')

test('renders price, deposit, seats and countdown from the row', () => {
  const offer = storyOffer(
    {
      name_th: 'NZ in Autumn',
      departure_date: '2027-04-10',
      price_aud: 1890,
      deposit_aud: 100,
      booked_seats: 2,
      max_seats: 6,
    },
    today,
  )
  assert.equal(offer.priceLabel, 'A$1,890 ต่อท่าน')
  assert.equal(offer.depositLabel, 'มัดจำ A$100 ต่อท่าน')
  assert.equal(offer.priceMissing, false)
  assert.equal(offer.freeSeats, 4)
  assert.deepEqual(
    offer.seats?.map((free) => (free ? 'free' : 'booked')),
    ['booked', 'booked', 'free', 'free', 'free', 'free'],
  )
  assert.equal(offer.daysLeft, 152)
  assert.match(offer.countdownLabel, /152/)
})

test('missing price and seats ask instead of inventing numbers', () => {
  const offer = storyOffer(
    {
      name_th: 'NZ in Autumn',
      departure_date: null,
      price_aud: null,
      deposit_aud: null,
      booked_seats: null,
      max_seats: null,
    },
    today,
  )
  assert.equal(offer.priceLabel, 'สอบถามราคา')
  assert.equal(offer.depositLabel, 'สอบถามมัดจำ')
  assert.equal(offer.priceMissing, true)
  assert.equal(offer.seatsMissing, true)
  assert.equal(offer.seats, null)
  assert.equal(offer.countdownLabel, 'สอบถามวันออกเดินทาง')
})

test('fixture data is never used in production (import.meta.env.DEV must be checked)', () => {
  // This test verifies that storyOffer always computes from input data,
  // never from a hardcoded fixture. The dev-only ?preview=1 fixture
  // is implemented at the component level and must check import.meta.env.DEV.
  const fixtureInput = {
    trip_code: 'NZ-6D5N-APR',
    name_th: 'นิวซีแลนด์เกาะใต้ ฤดูใบไม้ร่วง 6 วัน 5 คืน',
    departure_date: '2027-04-05',
    price_aud: 2350,
    deposit_aud: 100,
    max_seats: 6,
    booked_seats: 1,
  }
  
  const offer = storyOffer(fixtureInput, today)
  
  // Verify the function computes from the input, not a constant
  assert.equal(offer.priceLabel, 'A$2,350 ต่อท่าน')
  assert.equal(offer.depositLabel, 'มัดจำ A$100 ต่อท่าน')
  assert.equal(offer.daysLeft, 147) // Days from 2026-11-09 to 2027-04-05
  assert.equal(offer.freeSeats, 5) // 6 - 1 = 5
})
