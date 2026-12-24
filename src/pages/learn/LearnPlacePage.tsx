import { useEffect, useState } from 'react'
import { Link, useOutletContext, useParams } from 'react-router-dom'
import {
  Bus,
  CalendarRange,
  Camera,
  Car,
  Info,
  Lightbulb,
  MapPin,
  Moon,
  Mountain,
  Sparkles,
  Sunrise,
  Sunset,
  TriangleAlert,
  User,
  Waves,
  type LucideIcon,
} from 'lucide-react'
import type { LearnOutletContext } from '../../components/learn/LearnLayout'
import LearnSpotMedia from '../../components/learn/LearnSpotMedia'
import { LearnNote } from '../../components/learn/LearnNote'
import { LearnIcon } from '../../components/learn/learnIcons'
import { LEARN_GUIDES, learnText } from '../../content/travelLearn'
import { fetchPhotoSpotByKey, type PhotoSpotDetail } from '../../lib/photoSpotsApi'
import { placeName, spotText } from './usePhotoSpots'

function categoryIcon(category: string): LucideIcon {
  const name = category.toLowerCase()
  if (name.includes('portrait')) return User
  if (name.includes('sunset')) return Sunset
  if (name.includes('sunrise')) return Sunrise
  if (name.includes('coast') || name.includes('beach')) return Waves
  if (name.includes('night')) return Moon
  if (name.includes('aurora')) return Sparkles
  if (name.includes('land')) return Mountain
  return Camera
}

function kept(value: string | null | undefined): string {
  const text = value?.trim() ?? ''
  return text && text !== '—' ? text : ''
}

export default function LearnPlacePage() {
  const { lang } = useOutletContext<LearnOutletContext>()
  const { slug } = useParams()
  const [spot, setSpot] = useState<PhotoSpotDetail | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'missing'>('loading')

  useEffect(() => {
    let cancelled = false
    setStatus('loading')
    fetchPhotoSpotByKey(slug ?? '')
      .then((row) => {
        if (cancelled) return
        setSpot(row)
        setStatus(row ? 'ready' : 'missing')
      })
      .catch(() => {
        if (!cancelled) setStatus('missing')
      })
    return () => {
      cancelled = true
    }
  }, [slug])

  if (status === 'loading') {
    return <p>{lang === 'th' ? 'กำลังโหลดจุดถ่ายภาพ' : 'Loading this photo spot'}</p>
  }
  if (!spot) {
    return (
      <section>
        <h1 className="text-3xl font-bold">{lang === 'th' ? 'ไม่พบจุดถ่ายภาพนี้' : 'We could not find this photo spot'}</h1>
        <Link to="/learn/places" className="mt-4 inline-flex min-h-11 items-center font-semibold text-[#181614] underline">
          {lang === 'th' ? 'กลับไปจุดหมายทั้งหมด' : 'All places'}
        </Link>
      </section>
    )
  }

  const description = spotText(lang, spot.description_th, spot.description_en)
  const tips = spotText(lang, spot.tips_th, spot.tips_en)
  const warnings = spotText(lang, spot.warnings_th, spot.warnings_en)
  const facts: { icon: LucideIcon; text: string }[] = [
    { icon: Sunrise, text: kept(spot.best_time) },
    { icon: CalendarRange, text: kept(spot.best_season) },
    { icon: Car, text: kept(spot.drive_time_from_sydney) },
    { icon: Car, text: kept(spot.access_private_car) },
    { icon: Bus, text: kept(spot.access_public_transport) },
  ].filter((item) => item.text)

  return (
    <article>
      <Link to="/learn/places" className="text-sm font-semibold text-[#181614]">
        {lang === 'th' ? 'กลับไปจุดหมายทั้งหมด' : 'All places'}
      </Link>
      <p className="mt-4 text-xs font-bold tracking-wide text-[#57524B]">
        {lang === 'th' ? 'บันทึกของพี่แสน' : 'Saen’s notes'}
      </p>
      <h1 className="mt-1 text-3xl font-bold">{placeName(spot.title_en, spot.title_th)}</h1>
      <p className="mt-2 text-[#57524B]">{placeName(spot.location_en, spot.location_th)}</p>
      <div className="mt-4">
        <LearnSpotMedia spot={spot} lang={lang} />
      </div>
      {description ? <p className="mt-4 text-sm leading-6">{description}</p> : null}
      {spot.categories.length > 0 ? (
        <ul className="mt-3 flex flex-wrap gap-2">
          {spot.categories.map((category) => (
            <li key={category} className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-[#F2F0ED] px-3 py-1 text-xs font-semibold text-[#181614]">
              <LearnIcon icon={categoryIcon(category)} className="h-3.5 w-3.5" />
              {category}
            </li>
          ))}
        </ul>
      ) : null}
      {tips ? (
        <LearnNote icon={Lightbulb} className="mt-4">
          <span className="font-bold">{lang === 'th' ? 'คำแนะนำ: ' : 'Tip: '}</span>
          {tips}
        </LearnNote>
      ) : null}
      {warnings ? (
        <LearnNote icon={TriangleAlert} className="mt-3" iconClassName="text-[#8a5a12]">
          <span className="font-bold">{lang === 'th' ? 'ข้อควรระวัง: ' : 'Take care: '}</span>
          {warnings}
        </LearnNote>
      ) : null}
      {facts.length > 0 ? (
        <ul className="mt-4 space-y-2 text-[#181614]">
          {facts.map((fact) => (
            <li key={fact.text}>
              <LearnNote icon={fact.icon}>{fact.text}</LearnNote>
            </li>
          ))}
        </ul>
      ) : null}
      <LearnNote icon={Info} className="mt-3 text-xs leading-5 text-[#57524B]" iconClassName="text-[#57524B]">
        {lang === 'th'
          ? 'ข้อมูลนี้ไม่ใช่เวลาเปิดทำการ ราคา หรือตารางเดินทางปัจจุบัน เช็กอีกครั้งก่อนไป'
          : 'These notes are not current opening hours, prices, or timetables. Check again before you go.'}
      </LearnNote>
      {spot.mapsUrl ? (
        <a href={spot.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-[#181614] underline">
          <MapPin className="h-4 w-4" aria-hidden />
          {lang === 'th' ? 'เปิดพิกัดที่บันทึกไว้ในแผนที่' : 'Open the saved pin in Maps'}
        </a>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-3">
        {spot.linked_trip_code || spot.related_trip_code ? (
          <Link to={spot.tripHref} className="inline-flex min-h-11 items-center rounded-full bg-[#181614] px-4 font-bold text-white">
            {lang === 'th' ? 'ดูทริปที่เชื่อมกับจุดนี้' : 'Open the linked trip'}
          </Link>
        ) : null}
      </div>

      <section className="mt-8">
        <h2 className="text-lg font-bold">{lang === 'th' ? 'คู่มือวางแผน' : 'Planning guides'}</h2>
        <p className="mt-1 text-sm text-[#57524B]">
          {lang === 'th'
            ? 'อ่านก่อนจองตั๋วหรือที่พัก'
            : 'Read these before you book a fare or a stay.'}
        </p>
        <ul className="mt-3 space-y-2">
          {LEARN_GUIDES.map((guide) => (
            <li key={guide.slug}>
              <Link to={`/learn/guides/${guide.slug}`} className="font-semibold text-[#181614] underline">
                {learnText(guide.title, lang)}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
