/**
 * Shared catalog rules for the production build.
 * A successful query can return zero on-sale trips. That is an empty catalog.
 * A missing env, an HTTP failure, or a body that is not a list is a failed build.
 */

export function requireSupabasePublicEnv(url, key, label) {
  if (!url?.trim() || !key?.trim()) {
    throw new Error(
      `${label}: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are required. Refusing to ship empty pages.`,
    )
  }
}

export function assertToursHttp(ok, status, label) {
  if (!ok) {
    throw new Error(`${label}: Supabase tours fetch failed (${status}). Refusing to ship empty pages.`)
  }
}

export function selectActiveTrips(rows, today) {
  if (!Array.isArray(rows)) throw new Error('public trips: tours response was not a list')
  return rows.filter((row) => {
    const status = String(row?.status ?? '').toLowerCase()
    const departure = String(row?.departure_date ?? row?.next_date ?? '')
    if (!['confirmed', 'published', 'active'].includes(status)) return false
    if (!/^\d{4}-\d{2}-\d{2}/.test(departure)) return false
    return departure.slice(0, 10) >= today
  })
}

export function prerenderPaths(activeRows, staticPaths) {
  const tripPaths = activeRows
    .map((row) => String(row?.trip_code ?? '').trim())
    .filter(Boolean)
    .map((code) => `/trips/${encodeURIComponent(code)}`)
  const paths = [...staticPaths, ...tripPaths]
  return [...new Set(paths.filter((path) => path !== '/')), '/']
}

export function sitemapLocs(trips, origin, today, staticItems) {
  return [
    ...staticItems.map((item) => ({
      loc: `${origin}${item.path === '/' ? '/' : item.path}`,
      lastmod: today,
      priority: item.priority,
    })),
    ...trips.map((trip) => ({
      loc: `${origin}/trips/${encodeURIComponent(trip.code)}`,
      lastmod: String(trip.updated ?? '').slice(0, 10) || today,
      priority: '0.8',
    })),
  ]
}
