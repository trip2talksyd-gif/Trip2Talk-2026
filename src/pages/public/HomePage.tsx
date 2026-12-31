/**
 * Homepage v7 — sells the experience of travelling with a real photographer.
 * Same photo-magazine look as /learn (styles in components/home/home.css).
 * The photo-spot discovery map that used to live here is now at /discover.
 */
import { Link } from 'react-router-dom'
import {
  DaySection,
  FinalSection,
  FollowSection,
  GallerySection,
  HiTitle,
  ReelsSection,
  SaenSection,
  TripsSection,
  WhySection,
} from '../../components/home/HomeV7Sections'
import { useBi, useHomeTours } from '../../components/home/homeV7Hooks'
import { HOME_GALLERY, HOME_HERO, HOME_TRIPS } from '../../data/homeContent'
import { useLang } from '../../hooks/useLang'
import JsonLd from '../../components/seo/JsonLd'
import { homeStructuredData } from '../../components/seo/structuredData'
import { sydneyToday } from '../../lib/departureCountdown'
import { upcomingDate } from '../../lib/homeTrips'
import { seatsRemaining } from '../../lib/toursApi'
import { tourDestinationLabel } from '../../lib/tourDisplay'
import { tripDateRange } from '../../lib/tripDates'
import type { Tour } from '../../types/tour'
import '../../components/home/home.css'

function HomeHero({ next }: { next: Tour | null }) {
  const pick = useBi()
  const { lang } = useLang()
  const heroPhoto = HOME_GALLERY.featured[0]
  const seats = next ? seatsRemaining(next) : 0
  return (
    <section className="relative -mx-4 flex min-h-[calc(100svh-56px)] flex-col justify-end overflow-hidden bg-[#181614] text-white sm:-mx-6 lg:-mx-10">
      <img
        src={heroPhoto.src}
        alt={pick(heroPhoto.alt)}
        className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
        decoding="async"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#120e0a]/90 via-[#120e0a]/55 via-45% to-transparent to-85% md:bg-gradient-to-r md:from-[#120e0a]/85 md:via-[#120e0a]/40 md:via-40% md:to-65%" aria-hidden />
      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pb-28 pt-24 sm:px-6 md:pb-14">
        <HiTitle h={HOME_HERO.heading} as="h1" />
        <p lang={lang} className="mt-3 max-w-[40ch] text-[1.0625rem] leading-[1.75]">
          {pick(HOME_HERO.sub)}
        </p>
        {next ? (
          <Link
            to={`/trips/${encodeURIComponent(next.trip_code)}`}
            className="mt-4 flex max-w-md flex-wrap items-baseline justify-between gap-x-4 border-t border-white/60 pt-3 text-[1.0625rem]"
          >
            <span>{lang === 'th' ? 'รอบถัดไป' : 'Next trip'} {tourDestinationLabel(next.trip_code, 'en')}</span>
            <span className="text-[1.25rem] font-medium">{tripDateRange(next, lang)}</span>
            <span className="w-full text-[#F7C52E]">{pick(HOME_TRIPS.seatsLeft).replace('{n}', String(seats))}</span>
          </Link>
        ) : null}
        <div className="mt-5 flex max-w-md flex-wrap gap-x-6 gap-y-1">
          <a href="#trips" className="home-btn-primary flex-1 whitespace-nowrap">
            {pick(HOME_HERO.ctaTrips)}
          </a>
          <a href="#reel" className="inline-flex min-h-[54px] items-center text-[1.0625rem] font-medium underline underline-offset-4">
            {pick(HOME_HERO.ctaReel)}
          </a>
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  const { tours, failed } = useHomeTours()
  const today = sydneyToday()
  const next = tours?.find((tour) => upcomingDate(tour, today) && seatsRemaining(tour) > 0) ?? null

  return (
    <div className="home-mag bg-white text-[#181614]">
      <JsonLd id="jsonld-home" data={homeStructuredData()} />
      <HomeHero next={next} />
      <WhySection />
      <DaySection />
      <SaenSection openTrips={tours ? tours.length : null} />
      <GallerySection />
      <ReelsSection />
      <TripsSection tours={tours} failed={failed} />
      <FollowSection />
      <FinalSection />
    </div>
  )
}
