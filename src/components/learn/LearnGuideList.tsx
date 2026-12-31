import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { GUIDE_PLACE_SLUG, LEARN_GUIDES, learnText, type LearnLang } from '../../content/travelLearn'
import type { PhotoSpotDetail } from '../../lib/photoSpotsApi'
import { placeName } from '../../pages/learn/usePhotoSpots'
import { spotImage } from './SpotCover'

/** คู่มือเรื่องแรกเป็นภาพใหญ่ ที่เหลือเป็นรายการตัวหนังสือ */
export default function LearnGuideList({ lang, spots }: { lang: LearnLang; spots: PhotoSpotDetail[] }) {
  const [first, ...rest] = LEARN_GUIDES
  const cover = spots.find((spot) => spot.slug === GUIDE_PLACE_SLUG[first.slug])
  const src = spotImage(cover)

  return (
    <div className="grid gap-3 md:grid-cols-2 md:gap-10">
      <Link
        to={`/learn/guides/${first.slug}`}
        className="group relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-[28px] bg-[#181614] p-5 text-white md:min-h-[400px]"
      >
        {src ? (
          <img
            src={src}
            alt={placeName(cover?.title_en, cover?.title_th)}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />
        ) : null}
        <span className="absolute inset-0 bg-gradient-to-t from-[#120e0a]/90 to-transparent to-70%" />
        <span className="relative text-[1.625rem] font-semibold leading-snug">{learnText(first.title, lang)}</span>
        <span className="relative mt-1">{learnText(first.summary, lang)}</span>
      </Link>
      <ul className="divide-y divide-[#E4E1DC]">
        {rest.map((guide) => (
          <li key={guide.slug}>
            <Link to={`/learn/guides/${guide.slug}`} className="group flex min-h-[76px] items-center justify-between gap-4 py-3">
              <span className="min-w-0">
                <span className="block text-[1.1875rem] font-medium leading-7">{learnText(guide.title, lang)}</span>
                <span className="line-clamp-2 text-base leading-6 text-[#57524B]">{learnText(guide.summary, lang)}</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" strokeWidth={1.5} aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
