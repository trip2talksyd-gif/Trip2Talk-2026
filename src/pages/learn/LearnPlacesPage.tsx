import { useMemo, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { List, Map as MapIcon } from 'lucide-react'
import type { LearnOutletContext } from '../../components/learn/LearnLayout'
import { LearnIcon, NAV_ICONS } from '../../components/learn/learnIcons'
import SpotsMap from '../../components/spots/SpotsMap'
import { filterSpotsByCategory, type PhotoSpotDetail } from '../../lib/photoSpotsApi'
import { placeName, usePhotoSpots } from './usePhotoSpots'

const CHIPS = [
  { id: 'All', th: 'ทั้งหมด', en: 'All' },
  { id: 'Aurora', th: 'ออโรร่า', en: 'Aurora' },
  { id: 'Portrait', th: 'พอร์ตเทรต', en: 'Portrait' },
  { id: 'Landscape', th: 'วิว', en: 'Landscape' },
  { id: 'Coastal', th: 'ชายฝั่ง', en: 'Coastal' },
  { id: 'Night', th: 'กลางคืน', en: 'Night' },
] as const

function SpotThumb({ spot, lang }: { spot: PhotoSpotDetail; lang: LearnOutletContext['lang'] }) {
  const label = placeName(spot.title_en, spot.title_th)
  if (spot.thumbSrc || spot.heroSrc) {
    return (
      <img
        src={spot.thumbSrc || spot.heroSrc || ''}
        alt={label}
        className="aspect-[4/3] w-full object-cover"
        loading="lazy"
        decoding="async"
      />
    )
  }
  return (
    <p className="bg-[#e7e4dc] px-3 py-6 text-sm text-[#656e66]">
      {spot.video_url
        ? lang === 'th'
          ? 'มีวิดีโอในคลัง แต่ยังไม่มีภาพปก'
          : 'This spot has a video and no cover image.'
        : lang === 'th'
          ? 'จุดนี้ยังไม่มีรูปในคลัง'
          : 'This spot has no photo in the library yet.'}
    </p>
  )
}

export default function LearnPlacesPage() {
  const { lang } = useOutletContext<LearnOutletContext>()
  const { spots, status, source } = usePhotoSpots()
  const [chip, setChip] = useState<(typeof CHIPS)[number]['id']>('All')
  const [query, setQuery] = useState('')
  const [view, setView] = useState<'map' | 'list'>('list')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const frames = useMemo(
    () =>
      spots
        .filter((spot) => spot.collection_101_frames)
        .sort((a, b) => (a.collection_rank ?? 9999) - (b.collection_rank ?? 9999) || a.title_en.localeCompare(b.title_en)),
    [spots],
  )

  const filtered = useMemo(() => {
    const byChip = filterSpotsByCategory(spots, chip)
    const q = query.trim().toLowerCase()
    if (q.length < 2) return byChip
    return byChip.filter((spot) =>
      [
        spot.title_th,
        spot.title_en,
        spot.location_th,
        spot.location_en,
        spot.description_th ?? '',
        spot.description_en ?? '',
        ...spot.categories,
      ]
        .join('\n')
        .toLowerCase()
        .includes(q),
    )
  }, [spots, chip, query])

  const selected = filtered.find((spot) => spot.id === selectedId) ?? null

  return (
    <section>
      <h1 className="flex items-center gap-2 text-3xl font-bold">
        <LearnIcon icon={NAV_ICONS['/learn/places']} />
        {lang === 'th' ? 'จุดหมายและมุมถ่ายภาพ' : 'Places and photo spots'}
      </h1>
      <p className="mt-2 text-sm leading-6 text-[#656e66]">
        {lang === 'th'
          ? 'รายการจากตาราง photo_spots ชุดเดียวกับ Discover เดิม ชื่อและคำอธิบายเป็นของพี่แสน'
          : 'The same photo_spots rows as the old Discover page. Names and descriptions are Saen’s.'}
      </p>
      {frames.length > 0 ? (
        <p className="mt-2 text-sm font-semibold text-[#31594d]">
          {lang === 'th' ? `101 มุมกล้อง · ${frames.length} จุดในคลัง` : `101 Frames · ${frames.length} spots in the library`}
        </p>
      ) : null}

      {source === 'draft' ? (
        <p className="mt-3 text-sm leading-6 text-[#775e3e]">
          {lang === 'th'
            ? 'ตอนนี้แสดงชุดร่างในเครื่อง เพราะอ่านตารางสดไม่ได้หรือตารางว่าง'
            : 'Showing the local draft set because the live table could not be read or was empty.'}
        </p>
      ) : null}
      {status === 'loading' ? <p className="mt-4 text-sm">{lang === 'th' ? 'กำลังโหลดจุดถ่ายภาพ' : 'Loading photo spots'}</p> : null}
      {status === 'error' || status === 'empty' ? (
        <p className="mt-4 text-sm leading-6">
          {lang === 'th' ? 'ยังอ่านรายการจุดถ่ายภาพไม่ได้ จึงไม่แสดงการ์ดว่าง' : 'The photo-spot list could not be read, so no empty cards are shown.'}
        </p>
      ) : null}

      <form className="mt-4" role="search" onSubmit={(event) => event.preventDefault()}>
        <label className="sr-only" htmlFor="place-search">
          {lang === 'th' ? 'ค้นหามุมถ่ายภาพ' : 'Search photo spots'}
        </label>
        <input
          id="place-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={lang === 'th' ? 'ค้นหาชื่อหรือสถานที่' : 'Search a name or place'}
          className="min-h-11 w-full rounded-2xl border border-[#e1ded5] bg-white px-4 text-base outline-none focus:border-[#31594d]"
        />
      </form>

      <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label={lang === 'th' ? 'หมวดมุมถ่าย' : 'Spot categories'}>
        {CHIPS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={chip === item.id}
            onClick={() => setChip(item.id)}
            className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold ${
              chip === item.id ? 'bg-[#31594d] text-white' : 'bg-white text-[#3d4a43]'
            }`}
          >
            {lang === 'th' ? item.th : item.en}
          </button>
        ))}
      </div>

      <div className="mt-3 inline-flex rounded-full bg-white p-1" role="group" aria-label={lang === 'th' ? 'มุมมอง' : 'View'}>
        <button
          type="button"
          aria-pressed={view === 'list'}
          onClick={() => setView('list')}
          className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold ${view === 'list' ? 'bg-[#31594d] text-white' : 'text-[#52665c]'}`}
        >
          <List className="h-5 w-5" aria-hidden />
          {lang === 'th' ? 'รายการ' : 'List'}
        </button>
        <button
          type="button"
          aria-pressed={view === 'map'}
          onClick={() => setView('map')}
          className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold ${view === 'map' ? 'bg-[#31594d] text-white' : 'text-[#52665c]'}`}
        >
          <MapIcon className="h-5 w-5" aria-hidden />
          {lang === 'th' ? 'แผนที่' : 'Map'}
        </button>
      </div>

      {frames.length > 0 ? (
        <ul className="mt-4 flex gap-3 overflow-x-auto pb-1">
          {frames.map((spot) => (
            <li key={spot.id} className="w-40 shrink-0">
              <Link to={`/learn/places/${spot.slug}`} className="block overflow-hidden rounded-2xl bg-white">
                <SpotThumb spot={spot} lang={lang} />
                <span className="block px-2 py-2 text-sm font-bold">{placeName(spot.title_en, spot.title_th)}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}

      {view === 'map' && filtered.length > 0 ? (
        <div className="mt-4 overflow-hidden rounded-2xl bg-white">
          <SpotsMap
            spots={filtered}
            selectedId={selected?.id ?? null}
            onSelect={(spot) => setSelectedId(spot.id)}
            className="h-[280px] w-full sm:h-[360px]"
          />
          {selected ? (
            <Link to={`/learn/places/${selected.slug}`} className="block px-3 py-3 font-semibold">
              {placeName(selected.title_en, selected.title_th)}
              <span className="mt-1 block text-sm font-normal text-[#656e66]">
                {placeName(selected.location_en, selected.location_th)}
              </span>
            </Link>
          ) : null}
        </div>
      ) : null}

      {status === 'ready' && filtered.length === 0 ? (
        <div className="mt-4 rounded-2xl bg-white p-4 text-sm leading-6">
          <p>{lang === 'th' ? 'ไม่พบมุมที่ตรงกับคำค้นหรือหมวดนี้' : 'No spots match that search or category.'}</p>
          <button
            type="button"
            onClick={() => {
              setChip('All')
              setQuery('')
            }}
            className="mt-3 inline-flex min-h-11 items-center rounded-2xl bg-[#edf1eb] px-4 font-bold text-[#31594d]"
          >
            {lang === 'th' ? 'ล้างตัวกรอง' : 'Clear filters'}
          </button>
        </div>
      ) : null}

      {view === 'list' ? (
        <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {filtered.map((spot) => (
            <li key={spot.id}>
              <Link to={`/learn/places/${spot.slug}`} className="block overflow-hidden rounded-2xl bg-white">
                <SpotThumb spot={spot} lang={lang} />
                <span className="block px-3 py-3">
                  <span className="block text-lg font-bold">{placeName(spot.title_en, spot.title_th)}</span>
                  <span className="mt-1 block text-sm text-[#656e66]">{placeName(spot.location_en, spot.location_th)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}
