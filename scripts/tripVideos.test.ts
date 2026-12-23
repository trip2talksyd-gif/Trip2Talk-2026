import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import test from 'node:test'
import { getTripCoverVideoAiLabel, getTripCoverVideoUrl } from '../src/data/tripVideos.ts'

test('both WA rounds use the WA cover video, and the file exists', () => {
  for (const code of ['WA-4D3N-R1', 'WA-4D3N-R2']) {
    assert.equal(getTripCoverVideoUrl(code), '/trip-videos/WA_web.mp4')
  }
  assert.ok(existsSync('public/trip-videos/WA_web.mp4'))
})

test('the WA video is labelled as AI, real footage is not', () => {
  assert.match(getTripCoverVideoAiLabel('WA-4D3N-R1') ?? '', /AI/)
  assert.equal(getTripCoverVideoAiLabel('NZ-6D5N'), null)
  assert.equal(getTripCoverVideoAiLabel('TAS-3D2N'), null)
})

test('trips without a cover video still fall back to a photo', () => {
  assert.equal(getTripCoverVideoUrl('KIA-1DAY'), null)
})
