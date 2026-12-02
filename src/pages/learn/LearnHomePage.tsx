import { useMemo, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import type { LearnOutletContext } from '../../components/learn/LearnLayout'
import { GUIDE_GALLERY, GUIDE_PLACE_SLUG, LEARN_GUIDES, LEARN_HERO_SLUG, learnText, searchLearn } from '../../content/travelLearn'
import { claimPoster, hasUsedPhoto, markUsedPhoto, takeUnusedPhoto } from '../../lib/learnPhotos'
import GuidePhotoCard from '../../components/learn/GuidePhotoCard'
import LearnHero from '../../components/learn/LearnHero'
import LearnPolaroidBanner from '../../components/learn/LearnPolaroidBanner'
import LearnVideoList from '../../components/learn/LearnVideoList'
import { spotImage } from '../../components/learn/SpotCover'
import { isAustraliaSpot } from '../../components/learn/LearnSpotSlider'
import { placeName, spotMatches, usePhotoSpots } from './usePhotoSpots'
import type { PhotoSpotDetail } from '../../lib/photoSpotsApi'

function imageOf(spot: PhotoSpotDetail): string {
  return spotImage(spot)
}

export default function LearnHomePage() {
  const { lang } = useOutletContext<LearnOutletContext>()
  const { spots, status, source } = usePhotoSpots()
  const [query, setQuery] = useState('')
  const searching = query.trim().length >= 2
  const guides = useMemo(() => (searching ? searchLearn(query) : []), [query, searching])
  const spotHits = useMemo(
    () => (searching ? spots.filter((spot) => spotMatches(spot, query)) : []),
    [query, searching, spots],
  )
  const empty = searching && status !== 'loading' && guides.length === 0 && spotHits.length === 0
  const heroSpot = spots.find((spot) => spot.slug === LEARN_HERO_SLUG)
  const usedPhotos = new Set<string>()
  if (heroSpot && imageOf(heroSpot)) markUsedPhoto(heroSpot, imageOf(heroSpot), usedPhotos)
  for (const slug of Object.values(GUIDE_GALLERY).flat()) {
    const reserved = spots.find((spot) => spot.slug === slug)
    if (reserved && imageOf(reserved)) markUsedPhoto(reserved, imageOf(reserved), usedPhotos)
  }
  const guideCards = LEARN_GUIDES.map((guide) => {
    const preferred = spots.find((spot) => spot.slug === GUIDE_PLACE_SLUG[guide.slug])
    let chosen = preferred && imageOf(preferred) && !hasUsedPhoto(preferred, imageOf(preferred), usedPhotos) ? preferred : undefined
    if (!chosen && guide.slug === 'australia-visitor-visa-thai-passport') chosen = takeUnusedPhoto(spots, usedPhotos, imageOf, isAustraliaSpot)
    if (!chosen && guide.slug === 'nz-entry') {
      chosen = takeUnusedPhoto(spots, usedPhotos, imageOf, (spot) => /new zealand|นิวซีแลนด์/i.test(`${spot.location_en} ${spot.location_th} ${spot.title_en} ${spot.title_th}`))
    }
    if (!chosen && guide.slug === 'city-transport') chosen = takeUnusedPhoto(spots, usedPhotos, imageOf, isAustraliaSpot)
    if (chosen) markUsedPhoto(chosen, imageOf(chosen), usedPhotos)
    return { guide, spot: chosen }
  })
  const videoItems = spots
    .filter((spot) => spot.video_url?.trim())
    .slice(0, 2)
    .map((spot) => ({ spot, poster: claimPoster(spot, imageOf(spot), usedPhotos) }))
  const preview = spots.filter((spot) => imageOf(spot) && !hasUsedPhoto(spot, imageOf(spot), usedPhotos)).slice(0, 6)
  preview.forEach((spot) => markUsedPhoto(spot, imageOf(spot), usedPhotos))
  const tripSpot = takeUnusedPhoto(spots, usedPhotos, imageOf)
  const bannerPhotos = Array.from({ length: 3 }, () => takeUnusedPhoto(spots, usedPhotos, imageOf)).filter(
    (spot): spot is PhotoSpotDetail => Boolean(spot),
  )

  return (
    <div className="space-y-8">
      <LearnHero lang={lang} spot={heroSpot} />

      <form role="search" onSubmit={(event) => event.preventDefault()}>
        <label className="sr-only" htmlFor="learn-search">
          {lang === 'th' ? 'ค้นหาประเทศหรือเมือง' : 'Search a country or city'}
        </label>
        <input
          id="learn-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={lang === 'th' ? 'อยากไปประเทศหรือเมืองไหน?' : 'Which country or city?'}
          className="w-full rounded-2xl border border-[#e1ded5] bg-white px-4 py-4 text-base text-[#242a25] outline-none placeholder:text-[#7c827a] focus:border-[#31594d]"
        />
      </form>

      {searching ? (
        <section aria-live="polite">
          <h2 className="text-lg font-bold">
            {lang === 'th' ? 'ผลการค้นหา' : 'Results'}
          </h2>
          {empty ? (
            <div className="mt-3 rounded-2xl bg-white p-4 text-sm leading-6 text-[#3d4a43]">
              <p>
                {lang === 'th'
                  ? 'ยังไม่มีคู่มือของคำนี้'
                  : 'Nothing matched that word.'}
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="inline-flex min-h-11 items-center rounded-2xl bg-[#edf1eb] px-4 font-bold text-[#31594d]"
                >
                  {lang === 'th' ? 'ล้างคำค้น' : 'Clear search'}
                </button>
                <Link
                  to="/learn/places"
                  className="inline-flex min-h-11 items-center rounded-2xl bg-[#31594d] px-4 font-bold text-white"
                >
                  {lang === 'th' ? 'ดูจุดหมายทั้งหมด' : 'See all places'}
                </Link>
              </div>
            </div>
          ) : (
            <ul className="mt-3 space-y-2">
              {status === 'loading' ? (
                <li className="text-sm">{lang === 'th' ? 'กำลังโหลดจุดถ่ายภาพ' : 'Loading photo spots'}</li>
              ) : null}
              {spotHits.map((spot) => (
                <li key={spot.id}>
                  <Link to={`/learn/places/${spot.slug}`} className="flex gap-3 overflow-hidden rounded-2xl bg-white font-semibold">
                    {spotImage(spot) ? (
                      <img
                        src={spotImage(spot)}
                        alt=""
                        className="h-20 w-24 shrink-0 object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : null}
                    <span className="px-3 py-3">
                      {placeName(spot.title_en, spot.title_th)}
                      <span className="mt-1 block text-sm font-normal text-[#757a73]">
                        {placeName(spot.location_en, spot.location_th)}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
              {guides.map((guide) => (
                <li key={guide.slug}>
                  <Link to={`/learn/guides/${guide.slug}`} className="block rounded-2xl bg-white px-4 py-3 font-semibold">
                    {learnText(guide.title, lang)}
                    <span className="mt-1 block text-sm font-normal text-[#757a73]">{learnText(guide.summary, lang)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}

      <section>
        <h2 className="text-2xl font-bold">{lang === 'th' ? 'เริ่มเที่ยวเองจากเรื่องพื้นฐาน' : 'Start with the basics'}</h2>
        <p className="mt-1 text-sm text-[#757a73]">
          {lang === 'th' ? 'คู่มือสั้น ๆ ช่วยวางแผนก่อนออกเดินทาง' : 'Short notes before you book anything'}
        </p>
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {guideCards.map(({ guide, spot }) => (
            <li key={guide.slug}>
              <GuidePhotoCard guide={guide} lang={lang} spots={spots} spotOverride={spot ?? null} />
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold">{lang === 'th' ? 'จุดถ่ายภาพจาก Discover' : 'Photo spots from Discover'}</h2>
        <p className="mt-1 text-sm text-[#757a73]">
          {lang === 'th'
            ? 'ชื่อและคำอธิบายมาจากตาราง photo_spots ชุดเดียวกับหน้า Discover'
            : 'Names and descriptions come from the same photo_spots rows as Discover.'}
        </p>
        {source === 'draft' ? (
          <p className="mt-2 text-sm text-[#775e3e]">
            {lang === 'th'
              ? 'ตอนนี้แสดงชุดร่างในเครื่อง เพราะอ่านตารางสดไม่ได้หรือตารางว่าง'
              : 'Showing the local draft set because the live table could not be read or was empty.'}
          </p>
        ) : null}
        {status === 'loading' ? (
          <p className="mt-3 text-sm">{lang === 'th' ? 'กำลังโหลดจุดถ่ายภาพ' : 'Loading photo spots'}</p>
        ) : null}
        {status === 'error' || status === 'empty' ? (
          <p className="mt-3 text-sm leading-6">
            {lang === 'th' ? 'ยังอ่านรายการจุดถ่ายภาพไม่ได้ จึงไม่แสดงการ์ดว่าง' : 'The photo-spot list could not be read, so no empty cards are shown.'}{' '}
            <Link to="/learn/places" className="font-semibold text-[#31594d] underline">
              {lang === 'th' ? 'ไปหน้าจุดหมาย' : 'Open places'}
            </Link>
          </p>
        ) : null}
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {preview.map((spot) => (
            <li key={spot.id}>
              <Link to={`/learn/places/${spot.slug}`} className="block overflow-hidden rounded-2xl bg-white">
                {spot.thumbSrc || spot.heroSrc ? (
                  <img
                    src={spot.thumbSrc || spot.heroSrc || ''}
                    alt={placeName(spot.title_en, spot.title_th)}
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="block bg-[#e7e4dc] px-3 py-8 text-sm text-[#656e66]">
                    {spot.video_url
                      ? lang === 'th'
                        ? 'มีวิดีโอ แต่ยังไม่มีภาพปก'
                        : 'Video on file, no cover image'
                      : lang === 'th'
                        ? 'ยังไม่มีรูปในคลัง'
                        : 'No photo in the library yet'}
                  </span>
                )}
                <span className="block px-3 py-3">
                  <span className="block font-bold">{placeName(spot.title_en, spot.title_th)}</span>
                  <span className="mt-1 block text-sm text-[#70766e]">{placeName(spot.location_en, spot.location_th)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {spots.length > preview.length ? (
          <Link to="/learn/places" className="mt-4 inline-flex min-h-11 items-center font-semibold text-[#31594d] underline">
            {lang === 'th' ? 'ดูจุดถ่ายภาพทั้งหมด' : 'See every photo spot'}
          </Link>
        ) : null}
      </section>

      <LearnVideoList items={videoItems} lang={lang} />

      <section className="overflow-hidden rounded-[22px] bg-[#e9eee8]">
        {spotImage(tripSpot) ? (
          <img
            src={spotImage(tripSpot)}
            alt={`${placeName(tripSpot?.title_en, tripSpot?.title_th)}, ${placeName(tripSpot?.location_en, tripSpot?.location_th)}`}
            className="aspect-[16/8] w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        ) : null}
        <div className="p-5">
        <p className="text-xs font-bold tracking-wide text-[#507064]">
          {lang === 'th' ? 'อยากมีคนช่วยพาไป?' : 'Want someone to take you?'}
        </p>
        <h2 className="mt-2 text-2xl font-bold">{lang === 'th' ? 'ลองออกทริปกับ Trip2Talk' : 'Look at a Trip2Talk trip'}</h2>
        <p className="mt-2 text-sm leading-6 text-[#656e66]">
          {lang === 'th'
            ? 'ถ้าอยากเที่ยวสบายขึ้น หรืออยากได้ภาพจากทริป พี่แสนพาไปเป็นกลุ่มเล็กไม่เกิน 6 คน และมีภาพถ่ายจากทริปกลับไป'
            : 'For an easier trip, or photos to take home, P’ Saen leads groups of up to 6 and photographs the trip.'}
        </p>
        <Link
          to="/trips"
          className="mt-4 inline-flex rounded-2xl bg-[#31594d] px-5 py-3 text-sm font-bold text-white"
        >
          {lang === 'th' ? 'ดูทริปที่เปิดรับ' : 'See open trips'}
        </Link>
        </div>
      </section>

      <LearnPolaroidBanner spots={bannerPhotos} lang={lang} />
    </div>
  )
}
