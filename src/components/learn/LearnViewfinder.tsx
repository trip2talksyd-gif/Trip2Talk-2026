import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import type { LearnLang } from '../../content/travelLearn'
import { LEARN_PLAN_STORAGE_KEY, parsePlan, serializePlan } from '../../lib/learnPlan'
import type { PhotoSpotDetail } from '../../lib/photoSpotsApi'
import { placeName, spotText } from '../../pages/learn/usePhotoSpots'
import { spotImage } from './SpotCover'

/** กดชัตเตอร์ = เลือกจุดนี้ใส่แผนใน /learn/plan (เก็บในเครื่องลูกค้าเหมือนเดิม) */
function putInPlan(slug: string): boolean {
  try {
    const { plan, corrupt } = parsePlan(localStorage.getItem(LEARN_PLAN_STORAGE_KEY))
    if (corrupt) return false
    localStorage.setItem(LEARN_PLAN_STORAGE_KEY, serializePlan({ ...plan, placeSlug: slug }))
    return true
  } catch {
    return false
  }
}

export default function LearnViewfinder({ spots, lang }: { spots: PhotoSpotDetail[]; lang: LearnLang }) {
  const reel = useRef<HTMLUListElement>(null)
  const [at, setAt] = useState(0)
  const [shot, setShot] = useState<{ spot: PhotoSpotDetail; saved: boolean; key: number } | null>(null)
  if (spots.length === 0) return null
  const spot = spots[Math.min(at, spots.length - 1)]

  function goTo(index: number) {
    const el = reel.current
    if (!el) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: (index % spots.length) * el.clientWidth, behavior: calm ? 'auto' : 'smooth' })
  }

  return (
    <div className="mx-auto max-w-5xl md:grid md:grid-cols-[1.1fr_1fr] md:items-center md:gap-12 md:px-4">
      <div className="relative overflow-hidden bg-black md:rounded-[32px]">
        <ul
          ref={reel}
          className="learn-reel"
          tabIndex={0}
          aria-label={lang === 'th' ? 'ปัดดูจุดถ่ายภาพ' : 'Swipe through photo spots'}
          onScroll={(event) => {
            const el = event.currentTarget
            if (el.clientWidth > 0) setAt(Math.round(el.scrollLeft / el.clientWidth))
          }}
        >
          {spots.map((item, index) => (
            <li key={item.id}>
              <img
                src={spotImage(item)}
                alt={placeName(item.title_en, item.title_th)}
                className="aspect-[4/5] w-full object-cover"
                loading={index < 2 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </li>
          ))}
        </ul>
        <div className="learn-thirds pointer-events-none absolute inset-0" />
        <p className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#181614]/60 px-3.5 py-1 font-medium tabular-nums text-white">
          {Math.min(at, spots.length - 1) + 1} / {spots.length}
        </p>
        {shot ? <div key={shot.key} className="learn-blink pointer-events-none absolute inset-0 bg-black opacity-0" /> : null}
      </div>

      <div className="px-6 pt-5 md:px-0 md:pt-0">
        <h3 className="text-[1.75rem] leading-snug">
          <Link to={`/learn/places/${spot.slug}`}>{placeName(spot.title_en, spot.title_th)}</Link>
        </h3>
        <p className="mt-1 line-clamp-3 min-h-[5.25rem] text-[1.0625rem] leading-7 text-[#E4DFD7]">
          {spotText(lang, spot.description_th, spot.description_en) || placeName(spot.location_en, spot.location_th)}
        </p>
        <div className="mt-4 flex items-center justify-between md:justify-start md:gap-10">
          <Link
            to={`/learn/places/${(shot?.spot ?? spot).slug}`}
            className="block h-[52px] w-[52px] overflow-hidden rounded-full bg-[#35322E]"
            aria-label={lang === 'th' ? 'เปิดภาพล่าสุดที่เลือก' : 'Open the last chosen photo'}
          >
            {shot ? <img src={spotImage(shot.spot)} alt="" className="h-full w-full object-cover" /> : null}
          </Link>
          <button
            type="button"
            onClick={() => setShot({ spot, saved: putInPlan(spot.slug), key: (shot?.key ?? 0) + 1 })}
            className="group h-[74px] w-[74px] rounded-full border-2 border-white p-[5px]"
            aria-label={lang === 'th' ? 'กดชัตเตอร์ เลือกจุดนี้ใส่แผน' : 'Press the shutter to put this spot in your plan'}
          >
            <span className="block h-full w-full rounded-full bg-white transition-transform group-active:scale-90" />
          </button>
          <button
            type="button"
            onClick={() => goTo(at + 1)}
            className="grid h-[52px] w-[52px] place-items-center rounded-full bg-[#35322E]"
            aria-label={lang === 'th' ? 'จุดถัดไป' : 'Next spot'}
          >
            <ChevronRight className="h-6 w-6" strokeWidth={1.5} aria-hidden />
          </button>
        </div>
        <p className="mt-4 min-h-7 text-center md:text-left" role="status">
          {!shot ? (
            lang === 'th' ? 'กดปุ่มขาวเพื่อใส่จุดนี้ในแผน' : 'Press the white button to add this spot to your plan'
          ) : shot.saved ? (
            <Link to="/learn/plan" className="font-medium text-[#F7C52E] underline underline-offset-4">
              {lang === 'th'
                ? `ใส่ ${placeName(shot.spot.title_en, shot.spot.title_th)} ในแผนแล้ว เปิดแผน`
                : `${placeName(shot.spot.title_en, shot.spot.title_th)} is in your plan. Open it`}
            </Link>
          ) : lang === 'th' ? (
            'เบราว์เซอร์นี้บันทึกแผนไม่ได้'
          ) : (
            'This browser could not save the plan'
          )}
        </p>
      </div>
    </div>
  )
}
