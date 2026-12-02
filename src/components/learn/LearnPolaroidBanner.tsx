import { Link } from 'react-router-dom'
import type { LearnLang } from '../../content/travelLearn'
import type { PhotoSpotDetail } from '../../lib/photoSpotsApi'
import { placeName } from '../../pages/learn/usePhotoSpots'
import { spotImage } from './SpotCover'

const TILT = [-4, 2, 4]

export default function LearnPolaroidBanner({
  spots,
  lang,
}: {
  spots: PhotoSpotDetail[]
  lang: LearnLang
}) {
  const photos = spots.filter((spot) => spotImage(spot)).slice(0, 3)
  if (photos.length === 0) return null

  return (
    <section className="max-w-full overflow-hidden rounded-[28px] bg-[#1d2a4a] p-4 text-white sm:p-8">
      <div className="grid max-w-full gap-6 sm:grid-cols-[0.9fr_1.1fr] sm:items-center">
        <div className="min-w-0">
          <h2 className="text-3xl font-bold leading-tight">
            {lang === 'th' ? 'จุดหมายจากคลังภาพจริง' : 'Places from the real photo library'}
          </h2>
          <p className="mt-3 text-sm leading-6 text-white/80">
            {lang === 'th'
              ? 'แต่ละใบเป็นคนละสถานที่จากคลังภาพ ไม่ได้ใช้รูปซ้ำกับด้านบน'
              : 'Each photo is a different place from the library, and it is not repeated above.'}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link to="/learn/places" className="inline-flex min-h-11 items-center rounded-full bg-[#f4b836] px-5 font-bold text-[#242a25]">
              {lang === 'th' ? 'ดูจุดหมาย' : 'See places'}
            </Link>
            <Link to="/trips" className="inline-flex min-h-11 items-center rounded-full bg-white px-5 font-bold text-[#1d2a4a]">
              {lang === 'th' ? 'ดูทริป' : 'See trips'}
            </Link>
          </div>
        </div>
        <ul className="grid min-w-0 grid-cols-3 items-end gap-2 px-3 py-4">
          {photos.map((spot, index) => (
            <li key={spot.id} className={`min-w-0 ${index === 1 ? 'mb-3' : ''}`}>
              <Link
                to={`/learn/places/${spot.slug}`}
                className="block max-w-full rounded-sm bg-white p-1.5 pb-6 shadow-lg"
                style={{ transform: `rotate(${TILT[index] ?? 0}deg)` }}
              >
                <img
                  src={spotImage(spot)}
                  alt={`${placeName(spot.title_en, spot.title_th)}, ${placeName(spot.location_en, spot.location_th)}`}
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <span className="mt-2 block truncate text-center text-[11px] text-[#3d4a43]">
                  {placeName(spot.location_en, spot.location_th)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
