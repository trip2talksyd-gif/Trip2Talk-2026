import assert from 'node:assert/strict'
import test from 'node:test'
import { tripPreview } from '../src/lib/tripPreview.ts'

test('one coastal day stays on the Sydney coast', () => {
  const preview = tripPreview(1, 'own', 'coast')
  assert.deepEqual(preview.places, ['Sydney Northern Beaches', 'Sea Cliff Bridge'])
  assert.equal(preview.titleEn, 'One day on the coast')
  assert.equal(/\$|AUD|บาท|ราคา/.test(preview.pictureTh + preview.pictureEn), false)
})

test('a longer lookout trip changes the places', () => {
  const shortTrip = tripPreview(3, 'guided', 'landscape')
  const longTrip = tripPreview(8, 'arranged', 'landscape')
  assert.deepEqual(shortTrip.places, ['Hobart', 'Cradle Mountain', 'Bruny Island'])
  assert.ok(longTrip.places.includes('Milford Sound / Piopiotahi'))
  assert.notEqual(shortTrip.places.join(), longTrip.places.join())
})

test('days outside 1 to 10 clamp, and a beach week is not sold as the lake road', () => {
  assert.equal(tripPreview(0, 'arranged', 'photo').days, 1)
  assert.equal(tripPreview(40, 'arranged', 'landscape').days, 10)
  const coast = tripPreview(8, 'arranged', 'coast')
  assert.match(coast.pictureEn, /not a week of beaches/)
  assert.equal(coast.places.includes('Milford Sound / Piopiotahi'), false)
})
