import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { LearnLang } from '../../content/travelLearn'
import type { PhotoSpotDetail } from '../../lib/photoSpotsApi'
import { placeName } from '../../pages/learn/usePhotoSpots'
import { SpotCover, spotImage } from './SpotCover'

function placeLine(spot: PhotoSpotDetail): string {
  return `${spot.location_en} ${spot.location_th} ${spot.title_en} ${spot.title_th}`
}

export function isAustraliaSpot(spot: PhotoSpotDetail): boolean {
  const blob = placeLine(spot)
  if (/new zealand|นิวซีแลนด์/i.test(blob)) return false
  return /australia|nsw|new south wales|victoria|tasmania|queensland|นิวเซาท์|วิกตอเรีย|แทสเมเนีย|ควีนส์แลนด์|ออสเตรเลีย/i.test(blob)
}

export function isNewZealandSpot(spot: PhotoSpotDetail): boolean {
  const blob = placeLine(spot)
  return /new zealand|นิวซีแลนด์|\bNZ\b/i.test(blob)
}

export function LearnSpotSlider({
  spots,
  lang,
}: {
  spots: PhotoSpotDetail[]
  lang: LearnLang
}) {
  const slides = spots.filter((spot) => spotImage(spot))
  const [index, setIndex] = useState(0)
  if (slides.length === 0) return null
  if (slides.length === 1) {
    return <SpotCover spot={slides[0]} lang={lang} caption eager className="aspect-[16/9] w-full object-cover sm:aspect-[2/1]" />
  }

  const current = Math.min(index, slides.length - 1)
  const spot = slides[current]
  const title = placeName(spot.title_en, spot.title_th)
  const place = placeName(spot.location_en, spot.location_th)
  const go = (next: number) => setIndex((next + slides.length) % slides.length)

  return (
    <section
      className="overflow-hidden rounded-2xl bg-[#e7e4dc]"
      aria-roledescription="carousel"
      aria-label={lang === 'th' ? 'ภาพสถานที่' : 'Place photos'}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault()
          go(current + 1)
        }
        if (event.key === 'ArrowLeft') {
          event.preventDefault()
          go(current - 1)
        }
      }}
      onPointerUp={(event) => {
        const start = Number(event.currentTarget.dataset.x ?? '')
        if (!Number.isFinite(start)) return
        const delta = event.clientX - start
        if (delta > 48) go(current - 1)
        if (delta < -48) go(current + 1)
      }}
      onPointerDown={(event) => {
        event.currentTarget.dataset.x = String(event.clientX)
      }}
    >
      <img
        src={spotImage(spot)}
        alt={`${title}, ${place}`}
        className="aspect-[16/9] w-full object-cover sm:aspect-[2/1]"
        decoding="async"
      />
      <div className="flex items-center gap-2 bg-[#faf9f5] px-2 py-2">
        <button
          type="button"
          onClick={() => go(current - 1)}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#edf1eb] text-[#31594d]"
          aria-label={lang === 'th' ? 'ภาพก่อนหน้า' : 'Previous photo'}
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <p className="min-w-0 flex-1 text-sm leading-5 text-[#3d4a43]">
          <span className="block font-bold">{title}</span>
          <span className="block text-xs text-[#656e66]">{place}</span>
        </p>
        <p className="shrink-0 text-xs font-bold text-[#507064]" aria-live="polite">
          {current + 1} / {slides.length}
        </p>
        <button
          type="button"
          onClick={() => go(current + 1)}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#edf1eb] text-[#31594d]"
          aria-label={lang === 'th' ? 'ภาพถัดไป' : 'Next photo'}
        >
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>
      <div className="flex justify-center gap-2 bg-[#faf9f5] pb-3" role="group" aria-label={lang === 'th' ? 'ตำแหน่งภาพ' : 'Photo position'}>
        {slides.map((item, itemIndex) => (
          <button
            key={item.slug}
            type="button"
            aria-label={placeName(item.title_en, item.title_th)}
            aria-current={itemIndex === current}
            onClick={() => go(itemIndex)}
            className="grid h-11 w-11 place-items-center"
          >
            <span className={`h-2.5 w-2.5 rounded-full ${itemIndex === current ? 'bg-[#31594d]' : 'bg-[#c9d2cb]'}`} />
          </button>
        ))}
      </div>
    </section>
  )
}
