import assert from 'node:assert/strict'
import test from 'node:test'
import {
  assertToursHttp,
  prerenderPaths,
  requireSupabasePublicEnv,
  selectActiveTrips,
  sitemapLocs,
} from './publicTrips.mjs'

const STATIC = ['/', '/trips', '/pricing']
const SITEMAP_STATIC = [
  { path: '/', priority: '1.0' },
  { path: '/trips', priority: '0.9' },
]

test('a successful query with no on-sale trips stays an empty catalog', () => {
  const rows = [
    { trip_code: 'OLD', status: 'confirmed', departure_date: '2020-01-01' },
    { trip_code: 'DRAFT', status: 'draft', departure_date: '2026-12-20' },
  ]
  const active = selectActiveTrips(rows, '2026-12-03')
  assert.deepEqual(active, [])
  const paths = prerenderPaths(active, STATIC)
  assert.deepEqual(paths, ['/trips', '/pricing', '/'])
  assert.equal(paths.some((path) => path.startsWith('/trips/')), false)
  const locs = sitemapLocs([], 'https://www.trip2talk.com.au', '2026-12-03', SITEMAP_STATIC)
  assert.deepEqual(
    locs.map((item) => item.loc),
    ['https://www.trip2talk.com.au/', 'https://www.trip2talk.com.au/trips'],
  )
})

test('an on-sale trip is included once', () => {
  const active = selectActiveTrips(
    [{ trip_code: 'TAS-1', status: 'published', departure_date: '2026-12-20' }],
    '2026-12-03',
  )
  assert.equal(active.length, 1)
  assert.ok(prerenderPaths(active, STATIC).includes('/trips/TAS-1'))
})

test('missing env fails the build', () => {
  assert.throws(() => requireSupabasePublicEnv('', 'key', 'prerender'), /VITE_SUPABASE_URL/)
  assert.throws(() => requireSupabasePublicEnv('https://example.test', '  ', 'prerender'), /VITE_SUPABASE_ANON_KEY/)
})

test('an HTTP or auth failure fails the build', () => {
  assert.throws(() => assertToursHttp(false, 401, 'prerender'), /401/)
  assert.throws(() => assertToursHttp(false, 500, 'generate-public-seo'), /500/)
})

test('a body that is not a list fails the build', () => {
  assert.throws(() => selectActiveTrips({ message: 'error' }, '2026-12-03'), /not a list/)
})
