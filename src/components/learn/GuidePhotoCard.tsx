import { Link } from 'react-router-dom'
import { GUIDE_PLACE_SLUG, learnText, type LearnGuide, type LearnLang } from '../../content/travelLearn'
import type { PhotoSpotDetail } from '../../lib/photoSpotsApi'
import { placeName } from '../../pages/learn/usePhotoSpots'
import { GUIDE_ICONS, LearnIcon } from './learnIcons'
import { spotImage } from './SpotCover'

export default function GuidePhotoCard({
  guide,
  lang,
  spots,
  spotOverride,
}: {
  guide: LearnGuide
  lang: LearnLang
  spots: PhotoSpotDetail[]
  spotOverride?: PhotoSpotDetail | null
}) {
  const spot = spotOverride === undefined ? spots.find((item) => item.slug === GUIDE_PLACE_SLUG[guide.slug]) : spotOverride
  const src = spot ? spotImage(spot) : ''
  const place = spot ? placeName(spot.location_en, spot.location_th) : ''

  return (
    <Link to={`/learn/guides/${guide.slug}`} className="block overflow-hidden rounded-2xl bg-white shadow-sm">
      {src ? (
        <span className="relative block">
          <img
            src={src}
            alt={spot ? `${placeName(spot.title_en, spot.title_th)}, ${place}` : ''}
            className="aspect-[16/9] w-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <span className="absolute left-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-[#faf9f5]/95 text-[#31594d]">
            <LearnIcon icon={GUIDE_ICONS[guide.slug]} />
          </span>
        </span>
      ) : (
        <span className="grid h-11 w-11 place-items-center text-[#31594d]">
          <LearnIcon icon={GUIDE_ICONS[guide.slug]} />
        </span>
      )}
      <span className="block px-4 py-3">
        <span className="text-xs font-bold text-[#507064]">{guide.order}</span>
        <span className="mt-1 block text-lg font-bold text-[#242a25]">{learnText(guide.title, lang)}</span>
        <span className="mt-1 block text-sm text-[#70766e]">{learnText(guide.summary, lang)}</span>
        {place ? <span className="mt-2 block text-xs text-[#656e66]">{place}</span> : null}
      </span>
    </Link>
  )
}
