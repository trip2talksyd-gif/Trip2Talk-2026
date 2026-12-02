import { useEffect, useRef } from 'react'
import type { LearnLang } from '../../../content/travelLearn'
import type { PhotoSpotDetail } from '../../../lib/photoSpotsApi'
import { placeName } from '../../../pages/learn/usePhotoSpots'
import { spotImage } from '../SpotCover'

export default function PlanPlaceStrip({
  spots,
  status,
  lang,
  selectedSlug,
  coverSrc,
  onSelect,
}: {
  spots: PhotoSpotDetail[]
  status: 'loading' | 'ready' | 'empty' | 'error'
  lang: LearnLang
  selectedSlug: string
  coverSrc: string
  onSelect: (slug: string) => void
}) {
  const scrollerRef = useRef<HTMLUListElement>(null)
  const seen = new Set<string>()
  if (coverSrc) seen.add(coverSrc)

  useEffect(() => {
    const selected = scrollerRef.current?.querySelector<HTMLElement>('[data-selected="true"]')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    selected?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', inline: 'nearest', block: 'nearest' })
  }, [selectedSlug, spots.length])

  function scrollCards(direction: number) {
    const scroller = scrollerRef.current
    if (!scroller) return
    const card = scroller.querySelector('li')
    const width = (card?.getBoundingClientRect().width ?? 144) + 12
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    scroller.scrollBy({ left: direction * width, behavior: reduce ? 'auto' : 'smooth' })
  }

  if (status === 'loading') {
    return <p className="mt-4 text-sm text-[#656e66]">{lang === 'th' ? 'กำลังโหลดจุดหมายจากคลังภาพ' : 'Loading places from the photo library'}</p>
  }
  if (status === 'error' || spots.length === 0) {
    return (
      <p className="mt-4 text-sm leading-6 text-[#775e3e]">
        {lang === 'th'
          ? 'ยังโหลดจุดหมายจากคลังภาพไม่ได้ แผนส่วนอื่นยังกรอกได้'
          : 'The photo library did not load. The rest of the plan can still be filled in.'}
      </p>
    )
  }

  return (
    <div className="mt-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="text-sm font-bold">{lang === 'th' ? 'เลือกจุดหมายจากคลังภาพ' : 'Choose a place from the photo library'}</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollCards(-1)}
            className="inline-flex min-h-11 items-center rounded-full bg-[#edf1eb] px-3 text-sm font-bold text-[#31594d]"
          >
            {lang === 'th' ? 'ก่อนหน้า' : 'Previous'}
          </button>
          <button
            type="button"
            onClick={() => scrollCards(1)}
            className="inline-flex min-h-11 items-center rounded-full bg-[#edf1eb] px-3 text-sm font-bold text-[#31594d]"
          >
            {lang === 'th' ? 'ถัดไป' : 'Next'}
          </button>
        </div>
      </div>
      <ul
        ref={scrollerRef}
        className="flex gap-3 overflow-x-auto pb-2"
        aria-label={lang === 'th' ? 'แถบจุดหมาย' : 'Place strip'}
      >
        {spots.map((spot) => {
          const src = spotImage(spot)
          const showImage = Boolean(src) && !seen.has(src)
          if (src) seen.add(src)
          const title = placeName(spot.title_en, spot.title_th)
          const selected = spot.slug === selectedSlug
          return (
            <li key={spot.id} className="w-36 shrink-0" data-selected={selected ? 'true' : 'false'}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => onSelect(spot.slug)}
                className={`block min-h-11 w-full overflow-hidden rounded-2xl bg-white text-left ${
                  selected ? 'ring-2 ring-[#f4b836]' : ''
                }`}
              >
                {showImage ? (
                  <img src={src} alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" decoding="async" />
                ) : null}
                <span className="block px-2 py-2 text-xs font-bold leading-4">{title}</span>
                {selected ? (
                  <span className="block px-2 pb-2 text-[11px] font-bold text-[#31594d]">
                    {lang === 'th' ? 'เลือกอยู่' : 'Selected'}
                  </span>
                ) : null}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
