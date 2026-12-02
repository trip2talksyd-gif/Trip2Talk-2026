import type { LearnLang } from '../../content/travelLearn'
import { isEmbedVideo } from '../../lib/learnPhotos'
import type { PhotoSpotDetail } from '../../lib/photoSpotsApi'
import { placeName } from '../../pages/learn/usePhotoSpots'

export default function LearnVideoList({
  items,
  lang,
}: {
  items: { spot: PhotoSpotDetail; poster: string }[]
  lang: LearnLang
}) {
  const rows = items.filter((item) => item.spot.video_url?.trim()).slice(0, 2)
  if (rows.length === 0) return null

  return (
    <section>
      <h2 className="text-2xl font-bold">{lang === 'th' ? 'วิดีโอจากจุดถ่ายภาพ' : 'Video from the photo spots'}</h2>
      <p className="mt-1 text-sm text-[#656e66]">
        {lang === 'th' ? 'กดเล่นเองได้ วิดีโอไม่เริ่มเอง' : 'Press play yourself. Nothing starts on its own.'}
      </p>
      <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {rows.map(({ spot, poster }) => {
          const video = spot.video_url?.trim() ?? ''
          const title = placeName(spot.title_en, spot.title_th)
          const place = placeName(spot.location_en, spot.location_th)
          return (
            <li key={spot.id} className="overflow-hidden rounded-2xl bg-white">
              {isEmbedVideo(video) ? (
                <a href={video} target="_blank" rel="noopener noreferrer" className="block">
                  {poster ? (
                    <img src={poster} alt={`${title}, ${place}`} className="aspect-video w-full object-cover" loading="lazy" decoding="async" />
                  ) : (
                    <span className="block bg-[#e7e4dc] px-4 py-8 text-sm text-[#656e66]">
                      {lang === 'th' ? 'เปิดวิดีโอในหน้าใหม่' : 'Open the video in a new page'}
                    </span>
                  )}
                  <span className="block px-4 py-3 font-bold text-[#31594d]">
                    {lang === 'th' ? 'เปิดวิดีโอสถานที่' : 'Open the place video'}
                  </span>
                </a>
              ) : (
                <video
                  className="aspect-video w-full bg-black object-contain"
                  controls
                  playsInline
                  preload="none"
                  poster={poster || undefined}
                  aria-label={`${title}, ${place}`}
                >
                  <source src={video} />
                </video>
              )}
              <p className="px-3 py-3">
                <span className="block font-bold">{title}</span>
                <span className="mt-1 block text-sm text-[#656e66]">{place}</span>
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
