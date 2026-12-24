import { useMemo, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import type { LearnOutletContext } from '../../components/learn/LearnLayout'
import { learnText, searchLearn } from '../../content/travelLearn'
import LearnGuideList from '../../components/learn/LearnGuideList'
import LearnHero from '../../components/learn/LearnHero'
import LearnTrips from '../../components/learn/LearnTrips'
import LearnVideoList from '../../components/learn/LearnVideoList'
import LearnViewfinder from '../../components/learn/LearnViewfinder'
import { spotImage } from '../../components/learn/SpotCover'
import type { PhotoSpotDetail } from '../../lib/photoSpotsApi'
import { placeName, spotMatches, usePhotoSpots } from './usePhotoSpots'

/** จุดที่ขึ้นในช่องมองกล้องหน้าแรก เรียงตามนี้ จุดที่ยังไม่มีรูปจะถูกข้าม */
const VIEWFINDER_SLUGS = [
  'field-of-light-uluru',
  'milford-sound',
  'cradle-dove-lake',
  'moeraki-boulders',
  'uluru-sunset',
  'that-wanaka-tree',
  'nugget-point-lighthouse',
  'anna-bay-sand-dunes',
]

export default function LearnHomePage() {
  const { lang } = useOutletContext<LearnOutletContext>()
  const { spots, status } = usePhotoSpots()
  const [query, setQuery] = useState('')
  const searching = query.trim().length >= 2
  const guides = useMemo(() => (searching ? searchLearn(query) : []), [query, searching])
  const spotHits = useMemo(
    () => (searching ? spots.filter((spot) => spotMatches(spot, query)) : []),
    [query, searching, spots],
  )
  const empty = searching && status !== 'loading' && guides.length === 0 && spotHits.length === 0
  const frames = VIEWFINDER_SLUGS.map((slug) => spots.find((spot) => spot.slug === slug)).filter(
    (spot): spot is PhotoSpotDetail => Boolean(spot && spotImage(spot)),
  )
  const videoItems = spots
    .filter((spot) => spot.video_url?.trim())
    .slice(0, 2)
    .map((spot) => ({ spot, poster: spotImage(spot) }))

  return (
    <div>
      <LearnHero lang={lang} />

      <div className="mx-auto max-w-5xl px-4 pt-8">
        <form role="search" onSubmit={(event) => event.preventDefault()}>
          <label className="sr-only" htmlFor="learn-search">
            {lang === 'th' ? 'ค้นหาประเทศหรือเมือง' : 'Search a country or city'}
          </label>
          <input
            id="learn-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={lang === 'th' ? 'อยากไปประเทศหรือเมืองไหน?' : 'Which country or city?'}
            className="w-full rounded-full border border-[#8E887F] bg-white px-6 py-4 text-[1.0625rem] text-[#181614] outline-none placeholder:text-[#57524B] focus:border-[#181614]"
          />
        </form>

        {searching ? (
          <section aria-live="polite" className="mt-6">
            <h2 className="text-lg font-bold">
              {lang === 'th' ? 'ผลการค้นหา' : 'Results'}
            </h2>
            {empty ? (
              <div className="mt-3 rounded-[24px] bg-[#F7F6F4] p-5 text-sm leading-6 text-[#181614]">
                <p>
                  {lang === 'th'
                    ? 'ยังไม่มีคู่มือของคำนี้'
                    : 'Nothing matched that word.'}
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="inline-flex min-h-11 items-center rounded-full bg-[#F2F0ED] px-4 font-bold text-[#181614]"
                  >
                    {lang === 'th' ? 'ล้างคำค้น' : 'Clear search'}
                  </button>
                  <Link
                    to="/learn/places"
                    className="inline-flex min-h-11 items-center rounded-full bg-[#181614] px-4 font-bold text-white"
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
                    <Link to={`/learn/places/${spot.slug}`} className="flex gap-3 overflow-hidden rounded-[20px] bg-[#F7F6F4] font-semibold">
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
                        <span className="mt-1 block text-sm font-normal text-[#57524B]">
                          {placeName(spot.location_en, spot.location_th)}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
                {guides.map((guide) => (
                  <li key={guide.slug}>
                    <Link to={`/learn/guides/${guide.slug}`} className="block rounded-[20px] bg-[#F7F6F4] px-4 py-3 font-semibold">
                      {learnText(guide.title, lang)}
                      <span className="mt-1 block text-sm font-normal text-[#57524B]">{learnText(guide.summary, lang)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ) : null}

        <section className="mt-12 px-2">
          <h2 className="mb-5 text-[2rem] leading-snug">{lang === 'th' ? 'คู่มือ' : 'Guides'}</h2>
          <LearnGuideList lang={lang} spots={spots} />
        </section>
      </div>

      {frames.length > 0 ? (
        <section className="mt-14 bg-[#181614] pb-12 pt-10 text-white md:py-16">
          <div className="mx-auto mb-5 flex max-w-5xl items-baseline justify-between gap-4 px-6 md:mb-8 md:px-4">
            <h2 className="text-[2rem] leading-snug">{lang === 'th' ? 'จุดหมาย' : 'Places'}</h2>
            <Link to="/learn/places" className="shrink-0 font-medium underline underline-offset-4">
              {lang === 'th' ? `ดูทั้งหมด ${spots.length} จุด` : `See all ${spots.length}`}
            </Link>
          </div>
          <LearnViewfinder spots={frames} lang={lang} />
        </section>
      ) : null}

      <div className="pt-14">
        <LearnTrips lang={lang} />
      </div>

      <div className="mx-auto max-w-5xl px-4 pt-14">
        <LearnVideoList items={videoItems} lang={lang} />
      </div>
    </div>
  )
}
