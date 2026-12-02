import { Link } from 'react-router-dom'
import type { LearnLang } from '../../content/travelLearn'
import type { PhotoSpotDetail } from '../../lib/photoSpotsApi'
import { placeName } from '../../pages/learn/usePhotoSpots'
import { spotImage } from './SpotCover'

export default function LearnHero({ lang, spot }: { lang: LearnLang; spot?: PhotoSpotDetail }) {
  const src = spotImage(spot)
  const title = spot ? placeName(spot.title_en, spot.title_th) : ''
  const place = spot ? placeName(spot.location_en, spot.location_th) : ''

  return (
    <section className="relative min-h-[240px] overflow-hidden rounded-[28px] bg-[#31594d] text-white">
      {src ? (
        <img
          src={src}
          alt={`${title}, ${place}`}
          className="absolute inset-0 h-full w-full object-cover"
          decoding="async"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1c2a26]/85 via-[#1c2a26]/35 to-[#1c2a26]/10" />
      <div className="relative z-10 flex min-h-[240px] flex-col justify-end px-5 pb-5 pt-5">
        <h1 className="max-w-xl text-3xl font-bold leading-tight">
          {lang === 'th' ? 'วางแผนเที่ยวเอง แล้วให้ที่บ้านดู' : 'Plan the trip, then show it at home'}
        </h1>
        <p className="mt-2 max-w-md text-base leading-6 text-white">
          {lang === 'th'
            ? 'เริ่มจากคู่มือและจุดหมาย กดส่งให้ที่บ้านได้จากมุมขวาบน'
            : 'Start with the guides and places. Send the page home from the top right.'}
        </p>
        {place ? <p className="mt-3 text-sm text-white/90">{title}</p> : null}
        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            to="/learn/preview"
            className="inline-flex min-h-11 items-center rounded-2xl bg-[#f4b836] px-5 text-base font-bold text-[#1c2a26]"
          >
            {lang === 'th' ? 'ลองเลื่อนดูทริป' : 'Slide to picture a trip'}
          </Link>
          <Link
            to="/learn/plan"
            className="inline-flex min-h-11 items-center rounded-2xl bg-[#2f584c] px-5 text-base font-bold text-white"
          >
            {lang === 'th' ? 'เริ่มวางแผนเที่ยว' : 'Start planning'}
          </Link>
        </div>
      </div>
    </section>
  )
}
