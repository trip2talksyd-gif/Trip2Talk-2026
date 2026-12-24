import { Link } from 'react-router-dom'
import type { LearnLang } from '../../content/travelLearn'
import type { PhotoSpotDetail } from '../../lib/photoSpotsApi'
import { placeName } from '../../pages/learn/usePhotoSpots'
import { spotImage } from './SpotCover'

export default function LearnMorePlaces({ spots, lang }: { spots: PhotoSpotDetail[]; lang: LearnLang }) {
  const photos = spots.filter((spot) => spotImage(spot)).slice(0, 3)
  if (photos.length === 0) return null

  return (
    <section>
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-2xl">{lang === 'th' ? 'จุดถ่ายภาพที่น่าไปต่อ' : 'Photo spots to see next'}</h2>
        <Link to="/learn/places" className="shrink-0 font-medium underline underline-offset-4">
          {lang === 'th' ? 'ดูทั้งหมด' : 'See all'}
        </Link>
      </div>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {photos.map((spot) => (
          <li key={spot.id}>
            <Link to={`/learn/places/${spot.slug}`} className="relative block overflow-hidden rounded-[24px] bg-[#181614] text-white">
              <img src={spotImage(spot)} alt="" className="aspect-[4/3] w-full object-cover sm:aspect-[3/4]" loading="lazy" decoding="async" />
              <span className="absolute inset-0 bg-gradient-to-t from-[#120e0a]/85 to-transparent to-60%" />
              <span className="absolute inset-x-4 bottom-4 text-lg font-semibold leading-snug">{placeName(spot.title_en, spot.title_th)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
