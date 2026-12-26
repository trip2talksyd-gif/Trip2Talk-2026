import { useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  CalendarDays,
  Camera,
  CheckCircle2,
  ChevronRight,
  Heart,
  Hotel,
  IdCard,
  MapPin,
  MessageCircle,
  Sparkles,
  Users,
  XCircle,
} from 'lucide-react'
import { countdownFinished } from '../../lib/departureCountdown'
import PhotoScopeCard from '../../components/public/PhotoScopeCard'
import { useLang } from '../../hooks/useLang'
import { useIsFavorite, useToggleFavorite } from '../../hooks/useFavorites'
import {
  fetchFeaturedTours,
  fetchTourByCode,
  formatAud,
  isListedPriceHidden,
  isTourBookable,
  seatsRemaining,
} from '../../lib/toursApi'
import {
  isAuroraTrip,
  tourDestination,
  tourDestinationLabel,
  tourDurationLabel,
  tripPriceLeadLabel,
} from '../../lib/tourDisplay'
import { getTripDetails } from '../../data/tripDetails'
import { getItinerary } from '../../data/itineraries'
import { isPremiumTrip } from '../../data/tripTiers'
import { AURORA_DISCLAIMER } from '../../data/risks'
import { getTripMap, googleMapsEmbedUrl } from '../../data/tripMaps'
import { getRouteMapUrl } from '../../data/tripRouteMaps'
import {
  getGalleryPhotosForTrip,
  getPreviewPhotoForTrip,
  photoThumbSrc,
  type GalleryPhoto,
} from '../../data/galleryPhotos'
import { storageImageSrc, STORAGE_IMG } from '../../lib/storageImage'
import { getTripCoverVideoAiLabel, getTripCoverVideoUrl } from '../../data/tripVideos'
import AiImageLabel from '../../components/trips/AiImageLabel'
import { getTestimonialsForTrip } from '../../data/testimonials'
import { FACEBOOK_PAGE_URL } from '../../data/contactChannels'
import type { Tour } from '../../types/tour'
import { Skeleton } from '../../components/ui/Skeleton'
import { PageError } from '../../components/ui/PageError'
import BiText from '../../components/ui/BiText'
import SplitFlapPrice from '../../components/ui/SplitFlapPrice'
import TripPhotoHero from '../../components/trips/TripPhotoHero'
import TripQuickFacts from '../../components/trips/TripQuickFacts'
import TripPricingCard from '../../components/trips/TripPricingCard'
import PhotoLimitsNotice from '../../components/trips/PhotoLimitsNotice'
import TripBookButton from '../../components/trips/TripBookButton'
import TripStickyBookBar from '../../components/trips/TripStickyBookBar'
import AuroraTracker from '../../components/trips/AuroraTracker'
import TripTimeline from '../../components/trips/TripTimeline'
import PremiumTripCallout from '../../components/trips/PremiumTripCallout'
import TestimonialSection from '../../components/trips/TestimonialSection'
import type { TranslationKey } from '../../i18n/translations'
import SeoHead from '../../components/seo/SeoHead'
import JsonLd from '../../components/seo/JsonLd'
import { tripStructuredData } from '../../components/seo/structuredData'
import { tripSeoDescription, tripSeoTitle } from '../../components/seo/tripSeo'
import { PrerenderToursContext } from '../../prerender/sink'

/** Mobile-only tabs (mockup .tab-row). On md+ every pane is shown at once. */
type DetailTab = 'details' | 'itinerary' | 'reviews'

const TAB_KEYS: { id: DetailTab; key: TranslationKey }[] = [
  { id: 'details', key: 'detail.tab.details' },
  { id: 'itinerary', key: 'detail.tab.itinerary' },
  { id: 'reviews', key: 'detail.tab.reviews' },
]

export default function TripDetailPage() {
  const { tripCode } = useParams<{ tripCode: string }>()
  const { tt, lang } = useLang()
  const seededTours = useContext(PrerenderToursContext)
  const seeded = seededTours?.find((tour) => tour.trip_code === tripCode) ?? null
  const [tour, setTour] = useState<Tour | null>(seeded)
  const [loading, setLoading] = useState(seededTours == null)
  const [error, setError] = useState('')
  const favorited = useIsFavorite(tripCode ?? '')
  const toggleFavorite = useToggleFavorite()
  const [previewPhoto, setPreviewPhoto] = useState<GalleryPhoto | null>(null)
  const [tab, setTab] = useState<DetailTab>('details')
  const [moreTrips, setMoreTrips] = useState<Tour[]>([])

  const errorBi = tt('common.error')

  useEffect(() => {
    if (!tripCode) {
      setLoading(false)
      return
    }
    setLoading(true)
    fetchTourByCode(tripCode)
      .then(setTour)
      .catch(() => setError(errorBi.en))
      .finally(() => setLoading(false))
  }, [tripCode, errorBi.en])

  useEffect(() => {
    setPreviewPhoto(null)
    setTab('details')
  }, [tripCode])

  useEffect(() => {
    let cancelled = false
    fetchFeaturedTours(6)
      .then((tours) => {
        if (cancelled) return
        setMoreTrips(tours.filter((t) => t.trip_code !== tripCode).slice(0, 3))
      })
      .catch(() => {
        if (!cancelled) setMoreTrips([])
      })
    return () => {
      cancelled = true
    }
  }, [tripCode])

  const stripPhotos = useMemo(() => {
    if (!tour) return []
    return getGalleryPhotosForTrip(tour.trip_code).slice(0, 8)
  }, [tour])

  if (loading) {
    return (
      <div className="space-y-4">
        <SeoHead
          title="Photo Trip | Trip2Talk"
          description="A Trip2Talk small-group photo trip."
          path={`/trips/${tripCode ?? ''}`}
        />
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-48 w-full rounded-editorial" />
      </div>
    )
  }

  if (error) {
    return (
      <>
        <SeoHead
          title="Trip not found | Trip2Talk"
          description="This Trip2Talk trip code is not an open departure."
          path={`/trips/${tripCode ?? ''}`}
          noindex
        />
        <PageError message={error} />
      </>
    )
  }

  if (!tour) {
    return (
      <>
        <SeoHead
          title="Trip not found | Trip2Talk"
          description="This Trip2Talk trip code is not an open departure."
          path={`/trips/${tripCode ?? ''}`}
          noindex
        />
        <div className="mx-auto max-w-md py-16 text-center">
          <h1 className="font-serif text-2xl text-ink">Trip not found</h1>
          <p lang="th" className="mt-1 font-thai text-sm text-ink-soft">
            ไม่พบทริปนี้
          </p>
          <p className="mt-3 text-sm text-ink-soft">
            {tripCode} is not an open Trip2Talk departure.
          </p>
          <Link to="/trips" className="btn-embossed mt-6 inline-flex">
            {lang === 'th' ? 'ดูทริปที่เปิดรับ' : 'See open trips'}
          </Link>
        </div>
      </>
    )
  }

  if (countdownFinished(tour.departure_date)) {
    return (
      <>
        <SeoHead
          title={`${tripSeoTitle(tour)}`}
          description="This Trip2Talk departure has already left."
          path={`/trips/${tour.trip_code}`}
          noindex
        />
        <PageError
          message={
            lang === 'th'
              ? 'ทริปรอบนี้ออกเดินทางแล้ว รายการจองและบัญชียังอยู่ในหลังบ้าน'
              : 'This departure has already left. Bookings and accounts stay in the back office.'
          }
        />
      </>
    )
  }

  const details = getTripDetails(tour.trip_code)
  const durationEn = tourDurationLabel(tour, 'en')
  const durationTh = tourDurationLabel(tour, 'th')
  const itinerary = getItinerary(tour.trip_code, undefined, undefined, tour.itinerary)
  const isMultiDay = (tour.duration_days ?? 0) > 1 || /[2-9]D|\d{2,}D/.test(tour.trip_code.toUpperCase())
  const showItineraryComingSoon = !itinerary && isMultiDay
  const mapCfg = getTripMap(tour.trip_code)
  const routeMapUrl = getRouteMapUrl(tour.trip_code)
  const coverVideoUrl = getTripCoverVideoUrl(tour.trip_code)
  const bookable = isTourBookable(tour)
  const priceHidden = isListedPriceHidden(tour)
  const remaining = seatsRemaining(tour)
  const displayPriceAud = tour.price_aud
  const testimonials = getTestimonialsForTrip(tour.trip_code)
  const lowSeats =
    bookable && tour.max_seats > 0 && remaining <= Math.max(2, Math.ceil(tour.max_seats * 0.34))

  const pane = (id: DetailTab) => (tab === id ? '' : 'hidden md:block')

  const navTrips = tt('nav.trips')
  const favAdd = tt('favorites.add')
  const favRemove = tt('favorites.remove')
  const swipe = tt('detail.swipePhotos')
  const highlightsBi = tt('detail.highlights')
  const includesBi = tt('detail.includes')
  const excludesBi = tt('detail.excludes')
  const accomBi = tt('detail.accommodation')
  const visaBi = tt('detail.visa')
  const visaGuideBi = tt('detail.visaGuide')
  const prepBi = tt('detail.prep')
  const guideBi = tt('detail.photoGuide')
  const moreBi = tt('detail.moreTrips')
  const auroraBi = tt('common.aurora')
  const fromBi = tt('detail.fromPrice')
  const priceTba = tt('trips.priceTba')

  return (
    <div className="space-y-6 pb-28 md:pb-4">
      <SeoHead
        title={tripSeoTitle(tour)}
        description={tripSeoDescription(tour)}
        path={`/trips/${tour.trip_code}`}
        image={tour.cover_image_url ?? undefined}
      />
      <JsonLd id="jsonld-trip" data={tripStructuredData(tour, priceHidden)} />
      <div className="hidden items-center justify-between gap-3 md:flex">
        <Link to="/trips" className="inline-flex items-center gap-1 text-sm text-teal-700">
          <ArrowLeft className="h-4 w-4" />
          <span>
            {navTrips.en}
            <span className="ml-1 font-thai text-[11px] opacity-80">{navTrips.th}</span>
          </span>
        </Link>
        <button
          type="button"
          onClick={() => toggleFavorite(tour.trip_code)}
          aria-pressed={favorited}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-3 py-1.5 text-xs font-medium text-ink"
        >
          <Heart
            className={`h-4 w-4 ${favorited ? 'fill-coral text-coral' : 'text-ink/50'}`}
            strokeWidth={2}
          />
          {favorited ? `${favRemove.en} / ${favRemove.th}` : `${favAdd.en} / ${favAdd.th}`}
        </button>
      </div>

      <PhotoScopeCard />

      <div className="-mx-4 overflow-hidden sm:-mx-6 md:mx-0 md:rounded-2xl">
        <div className="relative">
          {coverVideoUrl && !previewPhoto ? (
            <video
              key={coverVideoUrl}
              src={coverVideoUrl}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="aspect-[6/5] w-full object-cover md:aspect-[21/9]"
            />
          ) : (
            <TripPhotoHero
              tripCode={tour.trip_code}
              alt={tour.name_en}
              className="aspect-[6/5] w-full transition-opacity duration-150 md:aspect-[21/9]"
              overridePhoto={previewPhoto}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-teal-900/85 via-teal-900/20 to-transparent" />
          {coverVideoUrl && !previewPhoto && (
            <AiImageLabel
              label={getTripCoverVideoAiLabel(tour.trip_code)}
              className="!left-auto right-1.5"
            />
          )}

          <div className="absolute inset-x-3.5 top-3 flex items-center justify-between md:hidden">
            <Link
              to="/trips"
              aria-label={`${navTrips.en} / ${navTrips.th}`}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-ink shadow-[0_2px_8px_-2px_rgba(0,0,0,0.35)]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2.25} />
            </Link>
            <button
              type="button"
              onClick={() => toggleFavorite(tour.trip_code)}
              aria-pressed={favorited}
              aria-label={
                favorited ? `${favRemove.en} / ${favRemove.th}` : `${favAdd.en} / ${favAdd.th}`
              }
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.35)]"
            >
              <Heart
                className={`h-4 w-4 ${favorited ? 'fill-coral text-coral' : 'text-ink/60'}`}
                strokeWidth={2.25}
              />
            </button>
          </div>

          {lowSeats && (
            <span className="absolute bottom-3 left-4 animate-pulse rounded-full bg-coral px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide text-white shadow-[0_4px_12px_-4px_rgba(0,0,0,0.5)] md:bottom-auto md:left-auto md:right-3 md:top-3">
              🔥 {remaining} left · เหลือ {remaining}
            </span>
          )}

          <div className="absolute bottom-0 hidden p-4 md:block sm:p-5">
            <p className="text-[10px] uppercase tracking-wider text-cream/65">{tour.trip_code}</p>
            <h1 className="font-serif text-2xl text-cream sm:text-3xl">{tour.name_en}</h1>
            <p className="mt-1 font-thai text-sm text-cream/80">{tour.name_th}</p>
            <p className="mt-1 text-xs text-cream/65">
              {tourDestination(tour.trip_code)} · {durationEn} / {durationTh}
            </p>
          </div>
        </div>
      </div>

      <div className="md:hidden">
        <p className="text-[9.5px] font-bold uppercase tracking-[0.04em] text-teal-600">
          {tourDestinationLabel(tour.trip_code, 'en')} · {tour.trip_code}
          <span className="ml-1 font-thai text-[8px] font-medium normal-case tracking-normal opacity-80">
            {tourDestinationLabel(tour.trip_code, 'th')}
          </span>
        </p>
        <p className="mt-[3px] font-thai text-[17px] font-bold leading-snug text-ink">
          {tour.name_en}
          <span className="mt-px block text-[11.5px] font-medium text-ink-soft">{tour.name_th}</span>
        </p>
      </div>

      <TripQuickFacts tour={tour} stayTier="standard" displayPriceAud={displayPriceAud} />

      <div
        className="-mt-2 flex gap-3.5 border-b border-line md:hidden"
        role="tablist"
        aria-label={tour.name_en}
      >
        {TAB_KEYS.map((item) => {
          const active = tab === item.id
          const label = tt(item.key)
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`pb-[7px] text-[10.5px] font-bold ${
                active ? 'border-b-2 border-teal-700 text-teal-700' : 'text-ink-soft'
              }`}
            >
              {label.en}
              <span className="font-thai font-medium opacity-85"> · {label.th}</span>
            </button>
          )
        })}
      </div>

      <div className="hidden items-center gap-3 rounded-2xl border border-line bg-card p-3 shadow-[0_8px_22px_-14px_rgba(15,28,30,0.35)] md:flex">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-1.5">
            {priceHidden ? (
              <span className="text-[15px] font-extrabold text-ink">{priceTba.en}</span>
            ) : (
              <>
                <span className="text-[10px] font-semibold text-ink-soft">
                  {tripPriceLeadLabel(tour.trip_code, 'en', fromBi.en)}
                </span>
                <SplitFlapPrice
                  amountAud={displayPriceAud}
                  board
                  className="text-[15px] font-extrabold leading-none"
                />
                <span className="text-[10px] font-semibold text-ink-soft">AUD</span>
              </>
            )}
          </div>
          <p className="mt-0.5 truncate text-[10px] text-ink-soft">
            {priceHidden
              ? `${priceTba.th} · ${tour.max_seats} pax private / กลุ่มส่วนตัว ${tour.max_seats} คน`
              : bookable && lowSeats
                ? `${remaining} seats left · deposit locks your seat / เหลือ ${remaining} · มัดจำล็อคที่นั่ง`
                : 'per person · deposit locks your seat / ต่อคน · มัดจำล็อคที่นั่ง'}
          </p>
        </div>
        <TripBookButton tour={tour} variant="deep" className="!w-auto shrink-0 !px-5 !py-2.5" />
      </div>

      {stripPhotos.length > 0 && (
        <div
          className={`-mx-4 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 ${pane('details')}`}
        >
          <div className="flex gap-2.5">
            {stripPhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                aria-label={swipe.en}
                onMouseEnter={() => setPreviewPhoto(photo)}
                onMouseLeave={() => setPreviewPhoto(null)}
                onFocus={() => setPreviewPhoto(photo)}
                onBlur={() => setPreviewPhoto(null)}
                onClick={() => setPreviewPhoto(photo)}
                className={`relative h-20 w-[7.5rem] shrink-0 overflow-hidden rounded-[14px] ring-1 transition-all sm:h-[170px] sm:w-[230px] ${
                  previewPhoto?.id === photo.id
                    ? 'ring-2 ring-teal-600'
                    : 'ring-line hover:ring-teal-600/60'
                }`}
              >
                <img
                  src={photoThumbSrc(photo, { width: 480, quality: 68, format: 'webp' })}
                  alt={`${photo.caption_en} / ${photo.caption_th}`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <AiImageLabel label={photo.aiLabel} />
              </button>
            ))}
          </div>
          <BiText
            as="p"
            en={swipe.en}
            th={swipe.th}
            className="mt-1.5 text-[11px] text-ink-soft"
            thClassName="mt-px block font-thai text-[10px] text-ink-soft/85"
          />
        </div>
      )}

      {details?.tagline && (
        <div
          className={`space-y-1.5 text-[13px] leading-relaxed text-ink-soft sm:text-sm ${pane('details')}`}
        >
          <p>{details.tagline.en}</p>
          <p className="font-thai text-[12px] sm:text-[13px]">{details.tagline.th}</p>
        </div>
      )}

      <div className="hidden flex-wrap gap-x-[22px] gap-y-3 border-y border-line py-4 md:flex">
        <MetaIcon
          icon={<CalendarDays className="mb-1 h-4 w-4 text-teal-700" strokeWidth={2} />}
          value={durationEn}
          label={tt('detail.stat.duration')}
        />
        <MetaIcon
          icon={<MapPin className="mb-1 h-4 w-4 text-teal-700" strokeWidth={2} />}
          value={tourDestination(tour.trip_code)}
          label={tt('detail.stat.destination')}
        />
        <MetaIcon
          icon={<Users className="mb-1 h-4 w-4 text-teal-700" strokeWidth={2} />}
          value={`Max ${tour.max_seats}`}
          label={tt('detail.stat.group')}
        />
        <MetaIcon
          icon={<Camera className="mb-1 h-4 w-4 text-teal-700" strokeWidth={2} />}
          value={tt('detail.stat.photographer').en}
          label={tt('detail.stat.photographerSub')}
        />
      </div>

      {isPremiumTrip(tour.trip_code) && (
        <div className={pane('details')}>
          <PremiumTripCallout tripCode={tour.trip_code} />
        </div>
      )}

      <div className="grid gap-9 lg:grid-cols-[1.7fr_1fr] lg:items-start">
        <div className="order-2 space-y-6 lg:order-1">
          {isAuroraTrip(tour) && (
            <div className={`space-y-6 ${pane('details')}`}>
              <AuroraTracker />
              <div className="flex gap-2 rounded-editorial border border-teal-900/15 bg-mint-100 p-4">
                <Sparkles className="h-5 w-5 shrink-0 text-teal-600" />
                <div>
                  <BiText
                    as="p"
                    en={auroraBi.en}
                    th={auroraBi.th}
                    className="text-sm font-medium text-teal-900"
                    thClassName="mt-0.5 block font-thai text-xs font-medium text-teal-800"
                  />
                  <p className="mt-1 text-xs text-ink/70">{AURORA_DISCLAIMER.en}</p>
                  <p className="mt-0.5 font-thai text-xs text-ink/60">{AURORA_DISCLAIMER.th}</p>
                </div>
              </div>
            </div>
          )}

          {details && details.highlights.en.length > 0 && (
            <section className={pane('details')}>
              <BiText
                as="h2"
                en={highlightsBi.en}
                th={highlightsBi.th}
                className="font-thai text-[15.5px] text-ink"
                thClassName="mt-0.5 block text-[12px] font-medium text-ink-soft"
              />
              <ul className="mt-2 space-y-2">
                {details.highlights.en.map((h, i) => (
                  <li key={h} className="flex gap-2 text-sm text-ink/80">
                    <Camera className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" strokeWidth={2.25} aria-hidden />
                    <span>
                      {h}
                      {details.highlights.th[i] && (
                        <span className="mt-0.5 block font-thai text-[12px] text-ink-soft">
                          {details.highlights.th[i]}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {itinerary && (
            <div className={pane('itinerary')}>
              <TripTimeline itinerary={itinerary} nextDate={tour.departure_date} />
            </div>
          )}

          {routeMapUrl && (
            <section className={pane('itinerary')}>
              <iframe
                src={routeMapUrl}
                title={`Route map ${tour.trip_code}`}
                loading="lazy"
                className="h-[720px] w-full rounded-2xl border border-line bg-white"
              />
            </section>
          )}

          {showItineraryComingSoon && (
            <section
              className={`rounded-2xl border border-dashed border-line bg-mint-100/50 px-4 py-5 ${pane('itinerary')}`}
            >
              <BiText
                as="h2"
                en="Day-by-day itinerary"
                th="แผนทริปวันต่อวัน"
                serif
                className="text-xl text-ink"
                thClassName="mt-0.5 block font-thai text-sm font-medium text-ink-soft"
              />
              <BiText
                as="p"
                en="Detailed day-by-day plan coming soon — we'll publish it here before departure."
                th="แผนวันต่อวันกำลังจัดทำ — จะอัปเดตก่อนออกเดินทาง"
                className="mt-2 text-sm text-ink-soft"
                thClassName="mt-1 block font-thai text-xs text-ink-soft"
              />
            </section>
          )}

          <div className={pane('reviews')}>
            <TestimonialSection testimonials={testimonials} />
            {testimonials.length === 0 && <ReviewsPlaceholder />}
          </div>

          <div className={`grid gap-4 sm:grid-cols-2 ${pane('details')}`}>
            {details && details.includes.en.length > 0 && (
              <section className="rounded-editorial border border-line bg-cream p-4">
                <BiText
                  as="h2"
                  en={includesBi.en}
                  th={includesBi.th}
                  className="text-sm font-medium text-ink"
                  thClassName="mt-0.5 block font-thai text-[11px] font-medium text-ink-soft"
                />
                <ul className="mt-2 space-y-1.5 text-sm text-ink/70">
                  {details.includes.en.map((item, i) => (
                    <li key={item} className="flex gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                        strokeWidth={2.25}
                        aria-hidden
                      />
                      <span className="min-w-0">
                        <b>{item}</b>
                        {details.includes.th[i] && (
                          <em className="mt-0.5 block font-thai text-[11px] not-italic text-ink-soft">
                            {details.includes.th[i]}
                          </em>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {details && details.excludes.en.length > 0 && (
              <section className="rounded-editorial border border-line bg-cream p-4">
                <BiText
                  as="h2"
                  en={excludesBi.en}
                  th={excludesBi.th}
                  className="text-sm font-medium text-ink"
                  thClassName="mt-0.5 block font-thai text-[11px] font-medium text-ink-soft"
                />
                <ul className="mt-2 space-y-1.5 text-sm text-ink/70">
                  {details.excludes.en.map((item, i) => (
                    <li key={item} className="flex gap-2">
                      <XCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-ink-soft"
                        strokeWidth={2.25}
                        aria-hidden
                      />
                      <span className="min-w-0">
                        {item}
                        {details.excludes.th[i] && (
                          <em className="mt-0.5 block font-thai text-[11px] not-italic text-ink-soft">
                            {details.excludes.th[i]}
                          </em>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Desktop: sit with included / not included, before the sidebar book button. */}
          <div className={`hidden lg:block ${pane('details')}`}>
            <PhotoLimitsNotice headingId="photo-limits-title" tripCode={tour.trip_code} />
          </div>

          {details?.accommodationNote && (
            <section
              className={`rounded-editorial border border-line bg-mint-100/80 p-4 ${pane('details')}`}
            >
              <div className="flex items-start gap-2">
                <Hotel
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark"
                  strokeWidth={2.25}
                  aria-hidden
                />
                <BiText
                  as="h2"
                  en={accomBi.en}
                  th={accomBi.th}
                  className="text-sm font-medium text-ink"
                  thClassName="mt-0.5 block font-thai text-[11px] font-medium text-ink-soft"
                />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">
                {details.accommodationNote.en}
              </p>
              <p className="mt-1 font-thai text-[12px] leading-relaxed text-ink/70">
                {details.accommodationNote.th}
              </p>
            </section>
          )}

          {details?.visaNote && (
            <section
              className={`rounded-editorial border border-line bg-mint-100/80 p-4 ${pane('details')}`}
            >
              <div className="flex items-start gap-2">
                <IdCard
                  className="mt-0.5 h-4 w-4 shrink-0 text-orange"
                  strokeWidth={2.25}
                  aria-hidden
                />
                <BiText
                  as="h2"
                  en={visaBi.en}
                  th={visaBi.th}
                  className="text-sm font-medium text-ink"
                  thClassName="mt-0.5 block font-thai text-[11px] font-medium text-ink-soft"
                />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">
                {details.visaNote.en}
              </p>
              <p className="mt-1 font-thai text-[12px] leading-relaxed text-ink/70">
                {details.visaNote.th}
              </p>
              <Link
                to="/learn/guides/nz-entry"
                className="mt-3 inline-flex flex-col text-[12px] font-bold text-teal-700"
              >
                <span>{visaGuideBi.en}</span>
                <span className="font-thai text-[11px] font-medium opacity-85">{visaGuideBi.th}</span>
              </Link>
            </section>
          )}

          <div className={`relative overflow-hidden rounded-2xl border border-line ${pane('details')}`}>
            <iframe
              src={googleMapsEmbedUrl(mapCfg)}
              title={mapCfg.caption.en}
              className="aspect-[760/285] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-teal-900/85 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-cream">
              Google Maps
            </span>
            <p className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-teal-900/90 to-transparent px-3 pb-3 pt-8 text-xs text-cream">
              {mapCfg.caption.en}
              <span className="mt-0.5 block font-thai text-[11px] text-cream/85">
                {mapCfg.caption.th}
              </span>
            </p>
          </div>

          <Link
            to={`/trips/${tour.trip_code}/prep`}
            className={`flex items-center justify-between rounded-editorial border border-line bg-cream px-4 py-3 text-sm text-ink transition-colors hover:border-teal-500/40 ${pane('details')}`}
          >
            <BiText
              en={prepBi.en}
              th={prepBi.th}
              thClassName="mt-0.5 block font-thai text-[11px] text-ink-soft"
            />
            <ChevronRight className="h-4 w-4 shrink-0 text-teal-600" />
          </Link>

          <Link
            to="/photo-guide"
            className={`flex items-center gap-3 rounded-editorial border border-line bg-mint-100 px-4 py-3 ${pane('details')}`}
          >
            <BiText
              en={guideBi.en}
              th={guideBi.th}
              className="text-sm font-medium text-ink"
              thClassName="mt-0.5 block font-thai text-[11px] font-medium text-ink-soft"
            />
            <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-teal-600" />
          </Link>
        </div>

        <div className={`order-1 space-y-4 lg:order-2 ${pane('details')}`}>
          {/* Mobile: the price card and its book button come first, so the notice sits just above them. */}
          <div className="lg:hidden">
            <PhotoLimitsNotice headingId="photo-limits-title-mobile" tripCode={tour.trip_code} />
          </div>
          <TripPricingCard
            tour={tour}
            includes={details?.includes.en ?? []}
            displayPriceAud={displayPriceAud}
          />
        </div>
      </div>

      {moreTrips.length > 0 && (
        <section className="border-t border-line pt-6">
          <BiText
            as="h2"
            en={moreBi.en}
            th={moreBi.th}
            serif
            className="text-lg text-ink sm:text-xl"
            thClassName="mt-0.5 block font-thai text-sm font-medium text-ink-soft"
          />
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {moreTrips.map((rec) => {
              const preview = getPreviewPhotoForTrip(rec.trip_code)
              const img =
                storageImageSrc(rec.cover_image_url, STORAGE_IMG.card) ||
                (preview ? photoThumbSrc(preview, STORAGE_IMG.card) : '')
              return (
                <Link
                  key={rec.id}
                  to={`/trips/${rec.trip_code}`}
                  className="overflow-hidden rounded-2xl border border-line bg-card shadow-[0_6px_18px_-12px_rgba(10,61,58,0.25)]"
                >
                  {img ? (
                    <img
                      src={img}
                      alt={`${rec.name_en} / ${rec.name_th}`}
                      className="aspect-[5/3.6] w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <TripPhotoHero
                      tripCode={rec.trip_code}
                      alt={`${rec.name_en} / ${rec.name_th}`}
                      size="card"
                      className="aspect-[5/3.6] w-full object-cover"
                    />
                  )}
                  <div className="p-3">
                    <p className="text-[9px] font-bold uppercase tracking-wide text-teal-600">
                      {tourDestinationLabel(rec.trip_code, 'en')}
                    </p>
                    <p className="mt-0.5 text-[12.5px] font-bold text-ink">
                      {rec.name_en}
                      <span className="mt-0.5 block font-thai text-[10px] font-medium text-ink-soft">
                        {rec.name_th}
                      </span>
                    </p>
                    <p className="mt-1 text-[12px] font-extrabold text-coral">
                      {isListedPriceHidden(rec) ? priceTba.en : `${formatAud(rec.price_aud)} AUD`}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
      )}

      <TripStickyBookBar tour={tour} displayPriceAud={displayPriceAud} />
    </div>
  )
}

function MetaIcon({
  icon,
  value,
  label,
}: {
  icon: ReactNode
  value: string
  label: { en: string; th: string }
}) {
  return (
    <div className="text-[11.5px] text-ink-soft">
      {icon}
      <b className="block text-[13px] text-ink">{value}</b>
      {label.en}
      <span className="block font-thai text-[10px] opacity-85">{label.th}</span>
    </div>
  )
}

/**
 * Mockup .rev-summary chrome without invented scores —
 * real quotes live in testimonials.ts; otherwise Facebook CTA.
 */
function ReviewsPlaceholder() {
  const { tt } = useLang()
  const title = tt('detail.reviews.title')
  const body = tt('detail.reviews.body')
  const cta = tt('detail.reviews.cta')

  return (
    <section className="rounded-2xl border border-line bg-card p-4">
      <BiText
        as="h2"
        en={title.en}
        th={title.th}
        serif
        className="text-lg text-ink"
        thClassName="mt-0.5 block font-thai text-sm font-medium text-ink-soft"
      />
      <BiText
        as="p"
        en={body.en}
        th={body.th}
        className="mt-1.5 text-[11.5px] leading-relaxed text-ink-soft"
        thClassName="mt-1 block font-thai text-[11px] text-ink-soft/85"
      />
      <a
        href={FACEBOOK_PAGE_URL}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex items-center gap-2 rounded-[11px] bg-mint-100 px-3.5 py-2 text-[11px] font-bold text-teal-700"
      >
        <MessageCircle className="h-3.5 w-3.5" strokeWidth={2.25} />
        {cta.en}
        <span className="font-thai font-medium opacity-85"> · {cta.th}</span>
      </a>
    </section>
  )
}
