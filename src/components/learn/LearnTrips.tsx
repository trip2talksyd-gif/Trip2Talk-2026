import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { LearnLang } from '../../content/travelLearn'
import { getHeroPhotoForTrip, getPreviewPhotoForTrip, photoThumbSrc } from '../../data/galleryPhotos'
import { sydneyToday } from '../../lib/departureCountdown'
import { fetchAllTours, isListedPriceHidden, seatsRemaining } from '../../lib/toursApi'
import type { Tour } from '../../types/tour'

const DAY = 86_400_000
const utc = (iso: string) => Date.parse(`${iso.slice(0, 10)}T00:00:00Z`)

/** 16–18 มี.ค. 2027 (ปี ค.ศ. ให้ตรงกับตั๋วเครื่องบิน) */
function tripDates(tour: Tour, lang: LearnLang): string {
  if (!tour.departure_date) return ''
  const start = new Date(utc(tour.departure_date))
  const end = new Date(start.getTime() + (Math.max(1, tour.duration_days ?? 1) - 1) * DAY)
  return new Intl.DateTimeFormat(lang === 'th' ? 'th-TH-u-ca-gregory' : 'en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .formatRange(start, end)
    .replace(/ค\.ศ\.\s*/g, '')
}

/** ถ้ารูปปกโหลดไม่ได้ ลองรูปถัดไปของทริปเดียวกัน จนหมดแล้วเหลือพื้นสีเข้ม */
function TripCover({ sources }: { sources: string[] }) {
  const [at, setAt] = useState(0)
  if (!sources[at]) return null
  return (
    <img
      key={sources[at]}
      src={sources[at]}
      alt=""
      onError={() => setAt((n) => n + 1)}
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
      loading="lazy"
      decoding="async"
    />
  )
}

export default function LearnTrips({ lang }: { lang: LearnLang }) {
  const [tours, setTours] = useState<Tour[]>([])

  useEffect(() => {
    let live = true
    fetchAllTours()
      .then((rows) => {
        if (!live) return
        setTours(rows.filter((tour) => tour.departure_date && seatsRemaining(tour) > 0 && !isListedPriceHidden(tour)).slice(0, 3))
      })
      .catch(() => undefined) // โหลดไม่ได้ก็ยังมีปุ่มไปหน้าทริป
    return () => {
      live = false
    }
  }, [])

  const today = utc(sydneyToday())

  return (
    <section className="mx-auto max-w-5xl px-4">
      <h2 className="px-2 text-[2rem] leading-snug">{lang === 'th' ? 'ให้พี่แสนพาไป' : 'Travel with Saen'}</h2>
      <p className="mt-1 max-w-xl px-2 text-[1.0625rem] leading-7 text-[#57524B]">
        {lang === 'th'
          ? 'กลุ่มเล็กไม่เกิน 6 คน มีช่างภาพไปด้วย และได้ภาพถ่ายจากทริปกลับบ้าน'
          : 'Groups of up to 6 with a photographer, and photos to take home.'}
      </p>
      {tours.length > 0 ? (
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {tours.map((tour) => {
            const photo = getHeroPhotoForTrip(tour.trip_code)
            const preview = getPreviewPhotoForTrip(tour.trip_code)
            const covers = [tour.cover_image_url, photo && photoThumbSrc(photo), preview && photoThumbSrc(preview)].filter(
              (src, index, all): src is string => Boolean(src) && all.indexOf(src) === index,
            )
            const aiLabel = photo?.aiLabel ?? preview?.aiLabel
            const days = Math.round((utc(tour.departure_date ?? '') - today) / DAY)
            return (
              <li key={tour.id}>
                <Link
                  to={`/trips/${tour.trip_code}`}
                  className="group relative flex min-h-[400px] flex-col justify-end overflow-hidden rounded-[32px] bg-[#181614] p-5 text-white"
                >
                  <TripCover sources={covers} />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#120e0a]/90 via-[#120e0a]/30 via-45% to-transparent" />
                  <span className="absolute right-4 top-4 rounded-full bg-[#181614]/60 px-4 py-1.5 font-medium backdrop-blur">
                    {lang === 'th' ? `อีก ${days} วัน` : `In ${days} days`}
                  </span>
                  {aiLabel ? <span className="relative mb-2 text-sm">{aiLabel}</span> : null}
                  <span className="relative line-clamp-3 text-[1.375rem] font-semibold leading-snug">
                    {lang === 'th' ? tour.name_th || tour.name_en : tour.name_en || tour.name_th}
                  </span>
                  <span className="relative mt-2 flex flex-wrap items-baseline justify-between gap-x-3">
                    <span>{tripDates(tour, lang)}</span>
                    <span className="text-lg font-semibold text-[#F7C52E]">
                      {lang === 'th' ? 'เริ่ม' : 'From'} ${Math.round(tour.price_aud).toLocaleString('en-AU')}
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      ) : null}
      <Link
        to="/trips"
        className="mt-5 flex min-h-[54px] items-center justify-center rounded-full bg-[#181614] px-8 text-lg font-semibold text-white md:inline-flex"
      >
        {lang === 'th' ? 'ดูทริปที่เปิดรับทั้งหมด' : 'See every open trip'}
      </Link>
    </section>
  )
}
