import { useEffect, useState, type ComponentType } from 'react'

/** Sydney CBD — default day-drive origin for NSW coastal spots. */
export const SYDNEY_CBD: [number, number] = [-33.8688, 151.2093]

const ORIGINS = {
  sydney: { labelEn: 'Sydney', labelTh: 'ซิดนีย์', latlng: SYDNEY_CBD as [number, number] },
  christchurch: {
    labelEn: 'Christchurch',
    labelTh: 'ไครสต์เชิร์ช',
    latlng: [-43.5321, 172.6362] as [number, number],
  },
  hobart: {
    labelEn: 'Hobart',
    labelTh: 'โฮบาร์ต',
    latlng: [-42.8821, 147.3272] as [number, number],
  },
  alice: {
    labelEn: 'Alice Springs',
    labelTh: 'อลิซสปริงส์',
    latlng: [-23.698, 133.8807] as [number, number],
  },
} as const

export type RouteOriginKey = keyof typeof ORIGINS | 'pin-only'

export type RouteOrigin = {
  key: RouteOriginKey
  labelEn: string
  labelTh: string
  latlng: [number, number] | null
}

/**
 * Pick a sensible indicative start point for the preview polyline.
 * Day-drive NSW → Sydney; SI NZ → Christchurch; TAS → Hobart; Uluru region → Alice Springs;
 * otherwise pin-only (no false “drive from Sydney” for flights).
 */
export function resolveRouteOrigin(opts: {
  latitude: number
  longitude: number
  locationEn?: string | null
  driveTimeFromSydney?: string | null
}): RouteOrigin {
  const { latitude: lat, longitude: lng } = opts
  const loc = (opts.locationEn ?? '').toLowerCase()
  const drive = (opts.driveTimeFromSydney ?? '').toLowerCase()
  const mentionsFlight = /flight|fly|airport|not a sydney day drive/.test(drive)

  // New Zealand (all current NZ seeds are South Island)
  if (lng >= 165 || /\bnz\b|new zealand|นิวซีแลนด์|otago|canterbury|mackenzie|wānaka|wanaka|aoraki|pukaki|tekapo/.test(loc)) {
    return { key: 'christchurch', ...ORIGINS.christchurch }
  }

  // Tasmania
  if ((lat < -40.5 && lng < 149) || /tasmania|cradle|dove lake|โฮบาร์ต|แทสเมเนีย/.test(loc)) {
    return { key: 'hobart', ...ORIGINS.hobart }
  }

  // Central Australia / Uluru–Kata Tjuta
  if (
    (lat > -28 && lng < 138) ||
    /uluru|kata tjuta|northern territory|\bnt\b|อูลูรู/.test(loc)
  ) {
    return { key: 'alice', ...ORIGINS.alice }
  }

  // Explicit multi-day / flight copy without a regional origin → pin only
  if (mentionsFlight) {
    return { key: 'pin-only', labelEn: '', labelTh: '', latlng: null }
  }

  return { key: 'sydney', ...ORIGINS.sydney }
}

type Props = {
  latitude: number
  longitude: number
  title: string
  locationEn?: string | null
  driveTimeFromSydney?: string | null
  className?: string
}

export default function SpotRoutePreview(props: Props) {
  const [MapCanvas, setMapCanvas] = useState<ComponentType<Props> | null>(null)

  useEffect(() => {
    let active = true
    // Leaflet reads `window` while its module loads, so prerender must not import it.
    void import('./SpotRoutePreviewCanvas').then((mod) => {
      if (active) setMapCanvas(() => mod.default)
    })
    return () => {
      active = false
    }
  }, [])

  if (!MapCanvas) {
    return <div className={`h-[120px] rounded-[14px] bg-teal-soft sm:h-[140px] ${props.className ?? ''}`} />
  }

  return <MapCanvas {...props} />
}
