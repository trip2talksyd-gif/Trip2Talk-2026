/**
 * Homepage v7 sections — approved mockup at docs/mockups/homepage-v7.
 * Mobile-first: swipe rows on phones, grids from md up; tap targets ≥ 48px.
 * Same look as /learn: Prompt type, white / warm black / yellow (see home.css).
 */
import { useMemo, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Play } from 'lucide-react'
import { useLang } from '../../hooks/useLang'
import {
  HOME_DAY,
  HOME_FINAL,
  HOME_FOLLOW,
  HOME_GALLERY,
  HOME_IMG,
  HOME_REELS,
  HOME_SAEN,
  HOME_TRIPS,
  HOME_WHY,
  type Bi,
  type HiHeading,
} from '../../data/homeContent'
import { FACEBOOK_MESSENGER_URL, FACEBOOK_PAGE_URL } from '../../data/contactChannels'
import { YOUTUBE_URL, useBi } from './homeV7Hooks'
import { FacebookIcon, YouTubeIcon } from '../contact/contactIcons'
import { GALLERY_PHOTOS, getGalleryPhotosForTrip, photoThumbSrc } from '../../data/galleryPhotos'
import { isListedPriceHidden, seatsRemaining } from '../../lib/toursApi'
import { sydneyToday } from '../../lib/departureCountdown'
import { upcomingDate } from '../../lib/homeTrips'
import { tripDateRange } from '../../lib/tripDates'
import CoverFallback from '../trips/CoverFallback'
import type { Tour } from '../../types/tour'


/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

/** Full-bleed band: cancels PublicLayout's <main> side padding. */
export function Bleed({ className = '', children, id }: { className?: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className={`-mx-4 scroll-mt-8 sm:-mx-6 lg:-mx-10 ${className}`}>
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-6 ">{children}</div>
    </section>
  )
}

/** Bilingual headline: active language large, the other as a small line under it. */
export function HiTitle({ h, as: Tag = 'h2' }: { h: HiHeading; as?: 'h1' | 'h2' }) {
  const { lang } = useLang()
  const order = lang === 'th' ? (['th', 'en'] as const) : (['en', 'th'] as const)
  const hero = Tag === 'h1'
  const main = hero
    ? 'text-[2.375rem] leading-[1.35] md:text-6xl md:leading-[1.25]'
    : 'text-[2rem] leading-snug md:text-[2.75rem] md:leading-tight'
  return (
    <Tag>
      {order.map((l, i) => (
        <span key={l} lang={l} className={`block ${i === 0 ? main : 'mt-1 text-[1.0625rem] font-medium leading-normal opacity-75'}`}>
          {h[l].pre}
          <span className={hero && i === 0 ? 'block' : 'inline-block'}>{h[l].hi}</span>
          {h[l].post.startsWith(' ') ? ' ' : ''}
          {h[l].post ? <span className="inline-block">{h[l].post.trim()}</span> : null}
        </span>
      ))}
    </Tag>
  )
}

/** Body text in the active language with the right font. */
export function BiP({ text, className = '' }: { text: Bi; className?: string }) {
  const { lang } = useLang()
  return (
    <p lang={lang} className={`${lang === 'th' ? 'font-thai' : ''} ${className}`}>
      {lang === 'th' ? text.th : text.en}
    </p>
  )
}

/** Horizontal snap row on phones, 3-col grid from md. */
function SnapRow({ children }: { children: ReactNode }) {
  return (
    <div className="hide-scrollbar -mx-5 mt-7 grid snap-x snap-mandatory auto-cols-[84%] grid-flow-col gap-3.5 overflow-x-auto scroll-px-5 px-5 pb-1.5 sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:auto-cols-auto md:grid-flow-row md:grid-cols-3 md:overflow-visible md:px-0">
      {children}
    </div>
  )
}

function SwipeHint({ text }: { text: Bi }) {
  return <BiP text={text} className="mt-3 text-[15px] text-[#57524B] md:hidden" />
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

export function WhySection() {
  const pick = useBi()
  const { lang } = useLang()
  return (
    <Bleed id="why" className="bg-white py-16 sm:py-24">
      <HiTitle h={HOME_WHY.heading} />
      <BiP text={HOME_WHY.lead} className="mt-4 max-w-[58ch] text-[17px] leading-[1.75] text-[#57524B]" />
      <SnapRow>
        {HOME_WHY.cards.map((c) => (
          <article key={c.tag} className="relative aspect-[4/5] snap-start overflow-hidden rounded-[28px] bg-[#181614]">
            <img src={c.img} alt={pick(c.alt)} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(180deg, transparent 30%, rgba(18,14,10,.92) 100%)' }}
              aria-hidden
            />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <h3 lang={lang} className={`mt-1.5 text-[20px] font-medium leading-snug ${lang === 'th' ? 'font-serif' : 'font-display tracking-[-0.01em]'}`}>
                {pick(c.title)}
              </h3>
              <BiP text={c.body} className="mt-1.5 text-[16px] leading-relaxed text-white/80" />
            </div>
          </article>
        ))}
      </SnapRow>
      <SwipeHint text={{ en: 'Swipe for more →', th: 'ปัดดูต่อ →' }} />
    </Bleed>
  )
}

export function DaySection() {
  const pick = useBi()
  const { lang } = useLang()
  return (
    <Bleed id="day" className="bg-[#181614] py-16 text-white sm:py-24">
      <HiTitle h={HOME_DAY.heading} />
      <ol className="mt-7 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {HOME_DAY.stops.map((s) => (
          <li
            key={s.time.en}
            className={`grid grid-cols-[96px_minmax(0,1fr)] items-center gap-3.5 rounded-[28px] border p-2.5 md:grid-cols-[128px_minmax(0,1fr)] ${
              s.final ? 'border-transparent bg-[#2B2824]' : 'border-transparent bg-[#2B2824]'
            }`}
          >
            <img src={s.img} alt={`${s.title.en} / ${s.title.th}`} loading="lazy" decoding="async" className="h-24 w-24 rounded-[20px] object-cover md:h-32 md:w-32" />
            <div className="min-w-0">
              <p lang={lang} className={`text-[14px] text-[#F7C52E] ${lang === 'th' && s.final ? 'font-serif' : 'font-mono'}`}>
                {pick(s.time)}
              </p>
              <h3 lang={lang} className={`mt-0.5 text-[17px] font-medium leading-snug ${lang === 'th' ? 'font-serif' : 'font-display'}`}>
                {pick(s.title)}
              </h3>
              <BiP text={s.body} className="mt-0.5 text-[16px] leading-relaxed text-white/75" />
            </div>
          </li>
        ))}
      </ol>
      <BiP text={HOME_DAY.note} className="mt-4 text-[15px] text-white/60" />
    </Bleed>
  )
}

export function SaenSection({ openTrips }: { openTrips: number | null }) {
  const pick = useBi()
  const { lang } = useLang()
  const stats: { n: string; label: Bi }[] = [
    { n: '10', label: HOME_SAEN.stats.years },
    { n: '6', label: HOME_SAEN.stats.group },
    ...(openTrips && openTrips > 0 ? [{ n: String(openTrips), label: HOME_SAEN.stats.trips }] : []),
  ]
  return (
    <Bleed id="saen" className="bg-white py-16 sm:py-24">
      <div className="grid items-center gap-8 md:grid-cols-[5fr_6fr] md:gap-16">
        <div className="relative aspect-[4/5] max-h-[560px] overflow-hidden rounded-[28px]">
          <img src={HOME_IMG.saen} alt={pick(HOME_SAEN.alt)} loading="lazy" decoding="async" className="h-full w-full object-cover object-[60%_center]" />
          <span className="absolute bottom-3.5 left-3.5 rounded-full bg-[#181614]/70 px-3 py-1.5 font-mono text-[14px] text-white/85 backdrop-blur">
            {HOME_SAEN.tag}
          </span>
        </div>
        <div>
          <HiTitle h={HOME_SAEN.heading} />
          <BiP text={HOME_SAEN.body} className="mt-4 max-w-[58ch] text-[17px] leading-[1.75] text-[#57524B]" />
          <blockquote className="my-6 border-l-[3px] border-[#F7C52E] pl-4">
            <p lang="th" className={`font-serif font-light leading-normal ${lang === 'th' ? 'text-[20px] text-[#181614]' : 'text-[15px] text-[#57524B]'}`}>
              {HOME_SAEN.quote.th}
            </p>
            <p lang="en" className={`mt-1 font-display ${lang === 'en' ? 'text-[20px] font-medium text-[#181614]' : 'text-[14px] text-[#57524B]'}`}>
              “{HOME_SAEN.quote.en}”
            </p>
          </blockquote>
          <div className={`grid gap-2.5 ${stats.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
            {stats.map((s) => (
              <div key={s.label.en} className="px-2 py-2">
                <p className="font-display text-[28px] font-extrabold leading-none tracking-[-0.03em] text-[#181614] tabular-nums">{s.n}</p>
                <p lang={lang} className={`mt-1.5 text-[15px] text-[#57524B] ${lang === 'th' ? 'font-thai' : ''}`}>
                  {pick(s.label)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Bleed>
  )
}

/** 1 feature photo (2×2 on desktop, full-width 16:9 on phones) + 8 squares = full rows at 2 and 4 cols. */
const GALLERY_COUNT = 9

export function GallerySection() {
  const pick = useBi()
  const featured = HOME_GALLERY.featured
  const photos = GALLERY_PHOTOS.slice(0, Math.max(0, GALLERY_COUNT - featured.length))
  if (photos.length === 0) return null
  return (
    <Bleed id="gallery" className="bg-white pb-16 sm:pb-24">
      <HiTitle h={HOME_GALLERY.heading} />
      <div className="mt-7 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
        {featured.map((p, i) => {
          const feature = i === 0
          return (
            <Link
              key={p.src}
              to="/gallery"
              className={`relative block overflow-hidden rounded-[20px] bg-[#E4DFD7] ${
                feature ? 'col-span-2 aspect-[16/9] md:row-span-2 md:aspect-square' : 'aspect-square'
              }`}
            >
              <img
                src={p.src}
                alt={pick(p.alt)}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
              />
              <span className="absolute bottom-2 left-2 max-w-[calc(100%-16px)] truncate rounded-full bg-[#181614]/70 px-2.5 py-0.5 font-thai text-[14px] text-white/90">
                {pick(p.caption)}
              </span>
            </Link>
          )
        })}
        {photos.map((p) => (
            <Link
              key={p.id}
              to="/gallery"
              className="relative block aspect-square overflow-hidden rounded-[20px] bg-[#E4DFD7]"
            >
              <img
                src={photoThumbSrc(p, { width: 560, quality: 70, format: 'webp' })}
                alt={`${p.caption_en} / ${p.caption_th}`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]"
              />
              <span className="absolute bottom-2 left-2 max-w-[calc(100%-16px)] truncate rounded-full bg-[#181614]/70 px-2.5 py-0.5 font-thai text-[14px] text-white/90">
                {pick({ en: p.caption_en, th: p.caption_th })}
              </span>
            </Link>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2.5">
        <Link to="/gallery" className="home-btn-ghost">
          {pick(HOME_GALLERY.seeGallery)} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
        <Link to="/discover" className="home-btn-ghost">
          {pick(HOME_GALLERY.seeSpots)} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </Bleed>
  )
}

export function ReelsSection() {
  const pick = useBi()
  const { lang } = useLang()
  return (
    <Bleed id="reel" className="bg-white pb-16 sm:pb-24">
      <HiTitle h={HOME_REELS.heading} />
      <SnapRow>
        {HOME_REELS.clips.map((c) => (
          <figure key={c.src} className="m-0 snap-start overflow-hidden rounded-[28px] bg-[#F4F1EC]">
            <video
              controls
              playsInline
              preload="none"
              poster={c.poster}
              className="block aspect-video w-full bg-black object-cover"
            >
              <source src={c.src} type="video/mp4" />
            </video>
            <figcaption className="flex items-baseline justify-between gap-2.5 px-4 pb-4 pt-3">
              <span className="min-w-0">
                <span lang={lang} className={`block text-[17px] font-medium ${lang === 'th' ? 'font-serif' : 'font-display'}`}>
                  {pick(c.title)}
                </span>
                <span lang={lang} className={`block text-[15px] text-[#57524B] ${lang === 'th' ? 'font-thai' : ''}`}>
                  {pick(c.sub)}
                </span>
              </span>
              <span className="font-mono text-[14px] text-[#181614]">{c.length}</span>
            </figcaption>
          </figure>
        ))}
      </SnapRow>
      <a href={`${YOUTUBE_URL}/videos`} target="_blank" rel="noopener noreferrer" className="home-btn-ghost mt-5">
        <Play className="h-4 w-4 fill-current" aria-hidden />
        {pick(HOME_REELS.allOnYoutube)}
      </a>
    </Bleed>
  )
}


export function TripsSection({ tours, failed }: { tours: Tour[] | null; failed: boolean }) {
  const pick = useBi()
  const { lang } = useLang()
  const today = sydneyToday()
  const shown = useMemo(() => (tours ?? []).slice(0, 6), [tours])
  /** Give every card a different photo; the rest stay as backups when a file is missing. */
  const covers = useMemo(() => {
    const used = new Set<string>()
    return shown.map((t) => {
      const all = [
        ...new Set([t.cover_image_url ?? '', ...getGalleryPhotosForTrip(t.trip_code).map((p) => photoThumbSrc(p))].filter(Boolean)),
      ]
      const sorted = [...all.filter((c) => !used.has(c)), ...all.filter((c) => used.has(c))]
      if (sorted[0]) used.add(sorted[0])
      return sorted
    })
  }, [shown])

  return (
    <Bleed id="trips" className="bg-white pb-16 sm:pb-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <HiTitle h={HOME_TRIPS.heading} />
        </div>
        <Link to="/trips" className="home-btn-ghost">
          {pick(HOME_TRIPS.allTrips)} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      {tours === null && !failed ? (
        <SnapRow>
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-[380px] snap-start animate-pulse rounded-[28px] bg-white" />
          ))}
        </SnapRow>
      ) : shown.length === 0 ? (
        <div className="mt-7 rounded-[28px] border border-line bg-white p-6">
          <BiP text={HOME_TRIPS.empty} className="text-[15px] text-[#57524B]" />
          <a href={FACEBOOK_MESSENGER_URL} target="_blank" rel="noopener noreferrer" className="home-btn-primary mt-4">
            {pick(HOME_FINAL.ctaChat)}
          </a>
        </div>
      ) : (
        <>
          <SnapRow>
            {shown.map((t, i) => {
              const date = upcomingDate(t, today)
              const seats = seatsRemaining(t)
              return (
                <Link
                  key={t.id}
                  to={`/trips/${encodeURIComponent(t.trip_code)}`}
                  className="group relative flex min-h-[400px] snap-start flex-col justify-end overflow-hidden rounded-[32px] bg-[#181614] p-5 text-white"
                >
                  <CoverFallback sources={covers[i]} />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#120e0a]/90 via-[#120e0a]/30 via-45% to-transparent" />
                  {date ? (
                    <span
                      className={`absolute right-4 top-4 rounded-full px-4 py-1.5 font-medium ${
                        seats > 0 && seats <= 3 ? 'bg-[#F7C52E] text-[#181614]' : 'bg-[#181614]/60 backdrop-blur'
                      }`}
                    >
                      {seats === 0 ? pick(HOME_TRIPS.full) : pick(HOME_TRIPS.seatsLeft).replace('{n}', String(seats))}
                    </span>
                  ) : null}
                  <h3 lang={lang} className="relative line-clamp-3 text-[1.375rem] leading-snug">
                    {lang === 'th' ? t.name_th || t.name_en : t.name_en}
                  </h3>
                  <span className="relative mt-2 flex flex-wrap items-baseline justify-between gap-x-3">
                    <span>{date ? tripDateRange(t, lang) : pick(HOME_TRIPS.dateTba)}</span>
                    <span className="text-lg font-semibold text-[#F7C52E]">
                      {!isListedPriceHidden(t) && t.price_aud > 0
                        ? `${pick(HOME_TRIPS.from)} $${Math.round(t.price_aud).toLocaleString('en-AU')}`
                        : pick(HOME_TRIPS.view)}
                    </span>
                  </span>
                </Link>
              )
            })}
          </SnapRow>
          <SwipeHint text={HOME_TRIPS.swipe} />
        </>
      )}
    </Bleed>
  )
}

export function FollowSection() {
  const pick = useBi()
  const { lang } = useLang()
  const items = [
    {
      href: `${YOUTUBE_URL}?sub_confirmation=1`,
      Icon: YouTubeIcon,
      color: 'text-[#ff3b30]',
      title: HOME_FOLLOW.youtube.title,
      sub: HOME_FOLLOW.youtube.sub,
      cta: HOME_FOLLOW.youtube.cta,
    },
    {
      href: FACEBOOK_PAGE_URL,
      Icon: FacebookIcon,
      color: 'text-[#3d8bff]',
      title: HOME_FOLLOW.facebook.title,
      sub: HOME_FOLLOW.facebook.sub,
      cta: HOME_FOLLOW.facebook.cta,
    },
  ]
  return (
    <Bleed id="follow" className="bg-white pb-16 sm:pb-24">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 rounded-[32px] bg-[#181614] px-5 py-7 text-white sm:p-10 md:grid-cols-2 md:items-center md:p-12">
        <div>
          <h2 lang={lang} className={`mt-2 text-balance text-[24px] font-light leading-snug sm:text-[32px] ${lang === 'th' ? 'font-serif' : 'font-display font-semibold tracking-[-0.02em]'}`}>
            {pick(HOME_FOLLOW.heading)}
          </h2>
          <BiP text={HOME_FOLLOW.body} className="mt-2 text-[15px] text-white/75" />
        </div>
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-2.5">
          {items.map(({ href, Icon, color, title, sub, cta }) => (
            <a
              key={title}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-16 items-center gap-3.5 rounded-2xl border border-transparent bg-[#2B2824] px-4 py-3 transition-colors hover:bg-[#38342F]"
            >
              <Icon className={`h-7 w-7 shrink-0 ${color}`} />
              <span className="min-w-0">
                <span className="block font-display text-[16px] font-semibold">{title}</span>
                <span lang={lang} className={`block truncate text-[15px] text-white/65 ${lang === 'th' ? 'font-thai' : ''}`}>
                  {pick(sub)}
                </span>
              </span>
              <span lang={lang} className={`ml-auto shrink-0 rounded-full bg-[#F7C52E] px-3.5 py-1.5 text-[15px] font-medium text-[#181614] ${lang === 'th' ? 'font-serif' : 'font-display'}`}>
                {pick(cta)}
              </span>
            </a>
          ))}
        </div>
      </div>
    </Bleed>
  )
}

export function FinalSection() {
  const pick = useBi()
  return (
    <Bleed className="bg-white pb-20 text-center sm:pb-28">
      <HiTitle h={HOME_FINAL.heading} />
      <BiP text={HOME_FINAL.body} className="mx-auto mt-3 max-w-[46ch] text-[16px] text-[#57524B]" />
      <div className="mx-auto mt-6 grid max-w-[520px] gap-2.5 sm:grid-cols-2">
        <a href="#trips" className="home-btn-primary">
          {pick({ en: 'See open trips', th: 'ดูทริปที่เปิดรับ' })}
        </a>
        <a href={FACEBOOK_MESSENGER_URL} target="_blank" rel="noopener noreferrer" className="home-btn-ghost justify-center">
          {pick(HOME_FINAL.ctaChat)}
        </a>
      </div>
    </Bleed>
  )
}
