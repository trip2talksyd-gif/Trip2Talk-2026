import { useEffect, useState } from 'react'
import { PHOTO_SPOTS_DRAFT } from '../../data/photoSpotsDraft'
import { fetchPhotoSpots, type PhotoSpotDetail } from '../../lib/photoSpotsApi'
import type { LearnLang } from '../../content/travelLearn'

const DRAFT_IDS = new Set(PHOTO_SPOTS_DRAFT.map((spot) => spot.id))

export function spotText(lang: LearnLang, th: string | null | undefined, en: string | null | undefined): string {
  const thai = th?.trim() ?? ''
  const english = en?.trim() ?? ''
  if (lang === 'th') return thai || english
  return english || thai
}

/** Place and location titles stay in English. Thai remains for descriptions. */
export function placeName(en: string | null | undefined, th?: string | null): string {
  const english = en?.trim() ?? ''
  if (english) return english
  return th?.trim() ?? ''
}

export function spotMatches(spot: PhotoSpotDetail, query: string): boolean {
  const q = query.trim().toLowerCase()
  if (q.length < 2) return false
  const blob = [
    spot.title_th,
    spot.title_en,
    spot.location_th,
    spot.location_en,
    spot.slug,
    spot.description_th ?? '',
    spot.description_en ?? '',
    ...spot.categories,
  ]
    .join('\n')
    .toLowerCase()
  return blob.includes(q)
}

export function usePhotoSpots(): {
  spots: PhotoSpotDetail[]
  status: 'loading' | 'ready' | 'empty' | 'error'
  source: 'live' | 'draft' | 'none'
} {
  const [spots, setSpots] = useState<PhotoSpotDetail[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'empty' | 'error'>('loading')
  const [source, setSource] = useState<'live' | 'draft' | 'none'>('none')

  useEffect(() => {
    let cancelled = false
    fetchPhotoSpots()
      .then((rows) => {
        if (cancelled) return
        const draftOnly =
          rows.length > 0 && rows.length === DRAFT_IDS.size && rows.every((row) => DRAFT_IDS.has(row.id))
        setSpots(rows)
        setSource(rows.length === 0 ? 'none' : draftOnly ? 'draft' : 'live')
        setStatus(rows.length > 0 ? 'ready' : 'empty')
      })
      .catch(() => {
        if (!cancelled) {
          setStatus('error')
          setSource('none')
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  return { spots, status, source }
}
