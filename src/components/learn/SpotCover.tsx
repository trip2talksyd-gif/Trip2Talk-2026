import type { LearnLang } from '../../content/travelLearn'
import type { PhotoSpotDetail } from '../../lib/photoSpotsApi'
import { placeName } from '../../pages/learn/usePhotoSpots'

export function spotImage(spot: PhotoSpotDetail | undefined): string {
  return spot?.heroSrc || spot?.thumbSrc || ''
}

export function SpotCover({
  spot,
  className,
  caption = false,
  eager = false,
}: {
  spot: PhotoSpotDetail | undefined
  lang: LearnLang
  className: string
  caption?: boolean
  eager?: boolean
}) {
  const src = spotImage(spot)
  if (!spot || !src) return null
  const title = placeName(spot.title_en, spot.title_th)
  const place = placeName(spot.location_en, spot.location_th)
  return (
    <figure className="overflow-hidden rounded-2xl bg-[#E4E1DC]">
      <img
        src={src}
        alt={`${title}, ${place}`}
        className={className}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
      {caption ? (
        <figcaption className="px-3 py-2 text-sm leading-6 text-[#181614]">
          {title}
          <span className="mt-0.5 block text-xs text-[#57524B]">{place}</span>
        </figcaption>
      ) : null}
    </figure>
  )
}
