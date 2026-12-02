import type { LearnLang } from '../../content/travelLearn'
import type { PhotoSpotDetail } from '../../lib/photoSpotsApi'
import { placeName } from '../../pages/learn/usePhotoSpots'

function altFor(spot: PhotoSpotDetail): string {
  return placeName(spot.title_en, spot.title_th) || spot.slug
}

export default function LearnSpotMedia({
  spot,
  lang,
}: {
  spot: PhotoSpotDetail
  lang: LearnLang
}) {
  const alt = altFor(spot)
  const poster = spot.thumbSrc || spot.heroSrc
  const video = spot.video_url?.trim() ?? ''
  const directVideo = video.length > 0 && !/youtube|youtu\.be|vimeo/i.test(video)

  return (
    <div className="overflow-hidden rounded-2xl bg-[#e7e4dc]">
      {poster ? (
        <img src={poster} alt={alt} className="aspect-[4/3] w-full object-cover" loading="lazy" decoding="async" />
      ) : null}
      {directVideo ? (
        <video
          className="aspect-video w-full bg-black object-contain"
          controls
          playsInline
          preload="none"
          poster={poster || undefined}
          aria-label={alt}
        >
          <source src={video} />
        </video>
      ) : null}
      {video && !directVideo ? (
        <a
          href={video}
          target="_blank"
          rel="noopener noreferrer"
          className="block px-3 py-3 text-sm font-semibold text-[#31594d] underline"
        >
          {lang === 'th' ? `เปิดวิดีโอของ ${placeName(spot.title_en, spot.title_th)}` : `Open the video for ${placeName(spot.title_en, spot.title_th)}`}
        </a>
      ) : null}
      {!poster && !video ? (
        <p className="px-3 py-6 text-sm text-[#656e66]">
          {lang === 'th' ? 'จุดนี้ยังไม่มีรูปหรือวิดีโอในคลัง' : 'This spot has no photo or video in the library yet.'}
        </p>
      ) : null}
    </div>
  )
}
