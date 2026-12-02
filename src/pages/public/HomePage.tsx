/**
 * Homepage v7 — sells the experience of travelling with a real photographer.
 * Approved mockup: docs/mockups/homepage-v7 (cream + deep green, mobile-first).
 * The photo-spot discovery map that used to live here is now at /discover.
 */
import { Play } from 'lucide-react'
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
import { upcomingDate, useBi, useHomeTours } from '../../components/home/homeV7Hooks'
import { HOME_GALLERY, HOME_HERO } from '../../data/homeContent'
import { useLang } from '../../hooks/useLang'
import JsonLd from '../../components/seo/JsonLd'
import { homeStructuredData } from '../../components/seo/structuredData'

function HomeHero({ nextDate }: { nextDate: string | null }) {
  const pick = useBi()
  const { lang } = useLang()
  const heroPhoto = HOME_GALLERY.featured[0]
  const when = nextDate
    ? new Date(`${nextDate}T00:00:00`).toLocaleDateString(lang === 'th' ? 'th-TH' : 'en-AU', {
        day: 'numeric',
        month: 'short',
      })
    : null
  return (
    <section className="relative -mx-4 overflow-hidden bg-[#10211c] text-white sm:-mx-6 lg:-mx-10">
      <div className="relative grid min-h-[100svh] grid-cols-1 grid-rows-1">
        <div className="relative col-start-1 row-start-1 overflow-hidden">
          <img
            src={heroPhoto.src}
            alt={pick(heroPhoto.alt)}
            className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
            decoding="async"
            fetchPriority="high"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(0,0,0,.18) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,.18) 100%)',
            }}
            aria-hidden
          />
        </div>

        <div className="relative z-10 col-start-1 row-start-1 flex items-end">
          <div className="mx-auto w-full max-w-[1180px] px-5 pb-8 pt-36 sm:px-6 lg:px-10 lg:pb-12">
            <div className="max-w-[12ch] sm:max-w-[14ch]">
              <HiTitle h={HOME_HERO.heading} as="h1" tone="bright" size="hero" />
            </div>

            <p
              lang={lang}
              className={`mt-4 max-w-[36ch] text-[16.5px] leading-relaxed text-white/90 ${lang === 'th' ? 'font-thai' : ''}`}
            >
              {pick(HOME_HERO.sub)}
            </p>

            <div className="mt-6 flex max-w-[520px] flex-wrap gap-2.5">
              <a
                href="#trips"
                className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#ffe14a] px-6 text-[16px] font-bold text-[#14221c]"
              >
                {pick(HOME_HERO.ctaTrips)}
              </a>
              <a
                href="#reel"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full border border-white/25 bg-black/45 px-6 text-[16px] font-bold text-white backdrop-blur-md"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden />
                {pick(HOME_HERO.ctaReel)}
              </a>
            </div>

            <a
              href="#trips"
              className="mt-6 flex max-w-[860px] flex-wrap items-center gap-2 rounded-[22px] border border-white/20 bg-black/35 p-2 text-white shadow-[0_18px_40px_-24px_rgba(0,0,0,.75)] backdrop-blur-xl"
            >
              <span className="inline-flex min-h-12 min-w-[120px] flex-1 flex-col justify-center rounded-2xl bg-white/90 px-4 text-[#14221c]">
                <span className="text-[10px] font-bold uppercase tracking-wide text-black/45">
                  {lang === 'th' ? 'กลุ่ม' : 'Group'}
                </span>
                <span className={`text-[14px] font-bold ${lang === 'th' ? 'font-thai' : ''}`}>
                  {lang === 'th' ? 'ไม่เกิน 6 คน' : '6 people max'}
                </span>
              </span>
              <span className="inline-flex min-h-12 min-w-[120px] flex-1 flex-col justify-center rounded-2xl bg-white/90 px-4 text-[#14221c]">
                <span className="text-[10px] font-bold uppercase tracking-wide text-black/45">
                  {lang === 'th' ? 'รอบถัดไป' : 'Next date'}
                </span>
                <span className={`text-[14px] font-bold ${lang === 'th' ? 'font-thai' : ''}`}>
                  {when ?? (lang === 'th' ? 'ดูในทริป' : 'See trips')}
                </span>
              </span>
              <span className="inline-flex min-h-12 items-center rounded-full bg-[#ffe14a] px-5 text-[14px] font-bold text-[#14221c]">
                {lang === 'th' ? 'ดูวันว่าง' : 'Check dates'}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  const { tours, failed } = useHomeTours()

  return (
    <div className="bg-cream-app text-ink">
      <JsonLd id="jsonld-home" data={homeStructuredData()} />
      <HomeHero nextDate={tours?.map((tour) => upcomingDate(tour)).find(Boolean) ?? null} />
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
