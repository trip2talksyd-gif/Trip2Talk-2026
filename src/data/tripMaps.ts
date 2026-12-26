/** Static OpenStreetMap preview per trip (no API key). Fallback handled in UI via onerror. */

export type TripMapConfig = {
  center: string
  zoom: number
  markers: string
  path?: string
  caption: { en: string; th: string }
  fallbackSeed: string
}

const MAPS: Record<string, TripMapConfig> = {
  NZ: {
    // Flights land in Queenstown only — no Christchurch leg on any NZ trip,
    // so the route (and the Google Maps embed built from these markers)
    // must start at Queenstown, not Christchurch.
    center: '-44.84,168.29',
    zoom: 8,
    markers: '-45.0312,168.6626,orange1|-44.6414,167.9256,lightblue1',
    path: 'color:0xe2734add|weight:4|-45.0312,168.6626|-44.6414,167.9256',
    caption: {
      en: 'Queenstown → Milford Sound',
      th: 'ควีนส์ทาวน์ → มิลฟอร์ดซาวด์',
    },
    fallbackSeed: 'nz-route-map',
  },
  TAS: {
    center: '-42.0,146.8',
    zoom: 7,
    markers: '-41.4332,147.1441,lightblue1|-42.8821,147.3272,orange1',
    path: 'color:0xe2734add|weight:4|-41.4332,147.1441|-42.8821,147.3272',
    caption: {
      en: 'Launceston → Hobart',
      th: 'ลอนเซสตัน → โฮบาร์ต',
    },
    fallbackSeed: 'tas-route-map',
  },
  ULU: {
    center: '-25.3444,131.0369',
    zoom: 9,
    markers: '-25.3444,131.0369,orange1|-25.3545,130.7370,lightblue1',
    caption: {
      en: 'Uluru → Kata Tjuta',
      th: 'อูลูรู → คาตาจูตา',
    },
    fallbackSeed: 'ulu-route-map',
  },
  SYD: {
    center: '-33.8688,151.2093',
    zoom: 11,
    markers: '-33.8568,151.2153,orange1|-33.8915,151.2767,lightblue1',
    caption: {
      en: 'Sydney Harbour · Bondi',
      th: 'ท่าเรือซิดนีย์ · บอนได',
    },
    fallbackSeed: 'syd-route-map',
  },
  MEL: {
    center: '-38.3,143.5',
    zoom: 7,
    markers: '-37.8136,144.9631,lightblue1|-38.6700,143.1000,orange1',
    path: 'color:0xe2734add|weight:4|-37.8136,144.9631|-38.6700,143.1000',
    caption: {
      en: 'Melbourne → Great Ocean Road',
      th: 'เมลเบิร์น → เกรทโอเชียนโรด',
    },
    fallbackSeed: 'mel-route-map',
  },
  WA: {
    center: '-32.2,117.4',
    zoom: 6,
    markers: '-31.9403,115.9669,lightblue1|-32.4447,118.8978,orange1',
    path: 'color:0xe2734add|weight:4|-31.9403,115.9669|-32.1930,117.6800|-32.4447,118.8978|-31.9510,115.8610',
    caption: {
      en: 'Perth Airport → Wheatbelt → Wave Rock → Perth',
      th: 'สนามบินเพิร์ธ → Wheatbelt → Wave Rock → เพิร์ธ',
    },
    fallbackSeed: 'wa-route-map',
  },
}

/** Departures whose route differs from the regional default. */
const TRIP_MAPS: Record<string, TripMapConfig> = {
  'TAS-SU-JAN22_25': {
    center: '-42.1,147.8',
    zoom: 7,
    markers: '-42.8821,147.3272,orange1|-41.3203,148.2489,lightblue1',
    path: 'color:0xe2734add|weight:4|-42.8821,147.3272|-41.4332,147.1441|-41.3203,148.2489|-42.8821,147.3272',
    caption: { en: 'Hobart → Bay of Fires → Hobart', th: 'โฮบาร์ต → Bay of Fires → โฮบาร์ต' },
    fallbackSeed: 'tas-route-map',
  },
}

export function getTripMap(tripCode: string): TripMapConfig {
  const exact = TRIP_MAPS[tripCode.trim().toUpperCase()]
  if (exact) return exact
  const prefix = tripCode.split('-')[0]?.toUpperCase() ?? ''
  return (
    MAPS[prefix] ?? {
      center: '-25.2744,133.7751',
      zoom: 4,
      markers: '-25.2744,133.7751,orange1',
      caption: { en: 'Australia & New Zealand', th: 'ออสเตรเลียและนิวซีแลนด์' },
      fallbackSeed: 'aus-route-map',
    }
  )
}

/**
 * Hub city for Trip Prep weather widget — the real arrival / start point,
 * never a generic country name and never Christchurch for NZ (flights land
 * in Queenstown only).
 */
const WEATHER_HUB: Record<string, { en: string; th: string }> = {
  NZ: { en: 'Queenstown', th: 'ควีนส์ทาวน์' },
  TAS: { en: 'Hobart', th: 'โฮบาร์ต' },
  ULU: { en: 'Uluru', th: 'อูลูรู' },
  SYD: { en: 'Sydney', th: 'ซิดนีย์' },
  MEL: { en: 'Melbourne', th: 'เมลเบิร์น' },
  BER: { en: 'Bermagui', th: 'เบอร์มากุย' },
  CAN: { en: 'Canola Country', th: 'ทุ่งคาโนลา' },
  KIA: { en: 'Kiama', th: 'เคียมา' },
  PSP: { en: 'Palm Beach', th: 'ปาล์มบีช' },
  LAV: { en: 'La Perouse', th: 'ลาเปอรูส' },
  WA: { en: 'Perth', th: 'เพิร์ธ' },
}

export function getTripWeatherHub(tripCode: string, lang: 'en' | 'th' = 'en'): string {
  const prefix = tripCode.split('-')[0]?.toUpperCase() ?? ''
  const hub = WEATHER_HUB[prefix]
  if (hub) return lang === 'th' ? hub.th : hub.en

  // Fallback: first place name in the map caption (before → or ·)
  const caption = getTripMap(tripCode).caption[lang]
  const start = caption.split(/[→·]/)[0]?.trim()
  return start || caption
}

export function staticMapUrl(cfg: TripMapConfig, size = '760x285'): string {
  const params = new URLSearchParams({
    center: cfg.center,
    zoom: String(cfg.zoom),
    size,
    maptype: 'mapnik',
    markers: cfg.markers,
  })
  if (cfg.path) params.set('path', cfg.path)
  return `https://staticmap.openstreetmap.de/staticmap.php?${params.toString()}`
}

export function staticMapFallback(cfg: TripMapConfig): string {
  return `https://picsum.photos/seed/${cfg.fallbackSeed}/760/285`
}

function parseMarkerPoints(markers: string): { lat: number; lng: number }[] {
  return markers
    .split('|')
    .map((entry) => entry.split(','))
    .filter(([lat, lng]) => lat !== undefined && lng !== undefined)
    .map(([lat, lng]) => ({ lat: Number(lat), lng: Number(lng) }))
    .filter((p) => Number.isFinite(p.lat) && Number.isFinite(p.lng))
}

/**
 * Real, interactive Google Maps embed — no API key needed (uses the classic
 * maps.google.com?output=embed iframe form, not the paid Embed API). Two
 * markers renders an actual driving route between them; one marker (or none)
 * just centers on the point/region.
 */
export function googleMapsEmbedUrl(cfg: TripMapConfig): string {
  const points = parseMarkerPoints(cfg.markers)

  if (points.length >= 2) {
    const [start, end] = points
    return `https://maps.google.com/maps?saddr=${start.lat},${start.lng}&daddr=${end.lat},${end.lng}&output=embed`
  }

  if (points.length === 1) {
    return `https://maps.google.com/maps?q=${points[0].lat},${points[0].lng}&z=${cfg.zoom}&output=embed`
  }

  return `https://maps.google.com/maps?q=${cfg.center}&z=${cfg.zoom}&output=embed`
}
