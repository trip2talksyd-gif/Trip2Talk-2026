/** Shared hooks/constants for homepage v7 (kept separate for React fast refresh). */
import { useContext, useEffect, useState } from 'react'
import { useLang } from '../../hooks/useLang'
import type { Bi } from '../../data/homeContent'
import { SOCIAL_PROFILES } from '../../data/contactChannels'
import { sydneyToday } from '../../lib/departureCountdown'
import { homeTripList } from '../../lib/homeTrips'
import { fetchAllTours, sortToursForListing } from '../../lib/toursApi'
import { PrerenderToursContext } from '../../prerender/sink'
import type { Tour } from '../../types/tour'

export const YOUTUBE_URL =
  SOCIAL_PROFILES.find((s) => s.id === 'youtube')?.href ?? 'https://www.youtube.com/@trip2talksyd960'

/** Pick the active language string. */
export function useBi() {
  const { lang } = useLang()
  return (b: Bi) => (lang === 'th' ? b.th : b.en)
}

const listTours = (rows: Tour[]) => homeTripList(sortToursForListing(rows), sydneyToday())

/** Loads public catalog trips once; shared by Trips + stats. */
export function useHomeTours() {
  const seeded = useContext(PrerenderToursContext)
  // An empty seeded list is a real off-sale catalog, not a page that is still loading.
  const [tours, setTours] = useState<Tour[] | null>(seeded == null ? null : listTours(seeded))
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let cancelled = false
    fetchAllTours()
      .then((rows) => {
        if (cancelled) return
        setTours(listTours(rows))
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })
    return () => {
      cancelled = true
    }
  }, [])
  return { tours, failed }
}
