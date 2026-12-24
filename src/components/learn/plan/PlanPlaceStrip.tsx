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
  onSelect,
}: {
  spots: PhotoSpotDetail[]
  status: 'loading' | 'ready' | 'empty' | 'error'
  lang: LearnLang
  selectedSlug: string
  onSelect: (slug: string) => void
}) {
  const scrollerRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    // เลื่อนเฉพาะแถบนี้ ไม่ใช้ scrollIntoView เพราะจะดึงทั้งหน้าลงมาด้วย
    const scroller = scrollerRef.current
    const selected = scroller?.querySelector<HTMLElement>('[data-selected="true"]')
    if (!scroller || !selected) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const offset = selected.getBoundingClientRect().left - scroller.getBoundingClientRect().left
    scroller.scrollBy({ left: offset, behavior: reduce ? 'auto' : 'smooth' })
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
    return <p className="mt-4 text-sm text-[#57524B]">{lang === 'th' ? 'กำลังโหลดจุดหมาย' : 'Loading places'}</p>
  }
  if (status === 'error' || spots.length === 0) {
    return (
      <p className="mt-4 text-sm leading-6 text-[#775e3e]">
        {lang === 'th'
          ? 'ยังโหลดจุดหมายไม่ได้ แผนส่วนอื่นยังกรอกได้'
          : 'Places did not load. The rest of the plan can still be filled in.'}
      </p>
    )
  }

  return (
    <div className="mt-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="text-sm font-bold">{lang === 'th' ? 'เลือกจุดหมาย' : 'Choose a place'}</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollCards(-1)}
            className="inline-flex min-h-11 items-center rounded-full bg-[#F2F0ED] px-3 text-sm font-bold text-[#181614]"
          >
            {lang === 'th' ? 'ก่อนหน้า' : 'Previous'}
          </button>
          <button
            type="button"
            onClick={() => scrollCards(1)}
            className="inline-flex min-h-11 items-center rounded-full bg-[#F2F0ED] px-3 text-sm font-bold text-[#181614]"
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
          const title = placeName(spot.title_en, spot.title_th)
          const selected = spot.slug === selectedSlug
          return (
            <li key={spot.id} className="w-36 shrink-0" data-selected={selected ? 'true' : 'false'}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => onSelect(spot.slug)}
                className={`block min-h-11 w-full overflow-hidden rounded-2xl bg-[#F7F6F4] text-left ${
                  selected ? 'ring-2 ring-[#F7C52E]' : ''
                }`}
              >
                {src ? (
                  <img src={src} alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" decoding="async" />
                ) : null}
                <span className="block px-2 py-2 text-xs font-bold leading-4">{title}</span>
                {selected ? (
                  <span className="block px-2 pb-2 text-[11px] font-bold text-[#181614]">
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
