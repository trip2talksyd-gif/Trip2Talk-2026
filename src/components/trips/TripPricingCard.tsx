import { Camera, Car, Check, MapPin, Plane, BedDouble } from 'lucide-react'
import type { Tour } from '../../types/tour'
import { useLang } from '../../hooks/useLang'
import { isOneDayTrip, tourDestination, tourDurationLabel } from '../../lib/tourDisplay'
import { formatAud, formatDate, getUnbookableReason, isListedPriceHidden, seatsRemaining } from '../../lib/toursApi'
import { isPremiumTrip } from '../../data/tripTiers'
import SplitFlapPrice from '../ui/SplitFlapPrice'
import DepartureCountdown from './DepartureCountdown'
import SeatPeople from './SeatPeople'
import TripBookButton from './TripBookButton'
import AfterpayAcceptedBadge from './AfterpayAcceptedBadge'
import LuxuryUpgradeCard from './LuxuryUpgradeCard'

type Props = {
  tour: Tour
  includes: string[]
  displayPriceAud: number
}

const TILE = 'group rounded-[10px] px-1 py-2 text-center transition duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-95'

const ONE_DAY_FEATURE_ICONS = [
  { icon: Car, en: 'Route pickup', th: 'รถรับ–ส่งตามเส้นทาง', tone: 'bg-teal-800 text-cream hover:bg-teal-700' },
  { icon: MapPin, en: 'Thai Town / Starbucks', th: 'นัดพบ Thai Town / Starbucks', tone: 'bg-coral text-cream hover:bg-coral/90' },
  { icon: Camera, en: 'Photographer', th: 'ช่างภาพ', tone: 'bg-mint-100 text-teal-800 hover:bg-teal-800 hover:text-cream' },
] as const

const TRAVEL_FEATURE_ICONS = [
  { icon: Plane, en: 'Flight help', th: 'ช่วยจองบิน', tone: 'bg-teal-800 text-cream hover:bg-teal-700' },
  { icon: BedDouble, en: 'Stay included', th: 'รวมที่พัก', tone: 'bg-coral text-cream hover:bg-coral/90' },
  { icon: Camera, en: 'Photographer', th: 'ช่างภาพ', tone: 'bg-mint-100 text-teal-800 hover:bg-teal-800 hover:text-cream' },
] as const

export default function TripPricingCard({
  tour,
  includes,
  displayPriceAud,
}: Props) {
  const { lang } = useLang()
  const seats = seatsRemaining(tour)
  const oneDay = isOneDayTrip(tour.trip_code)
  const icons = oneDay ? ONE_DAY_FEATURE_ICONS : TRAVEL_FEATURE_ICONS
  const cancelled = getUnbookableReason(tour) === 'cancelled'
  const priceHidden = isListedPriceHidden(tour)

  if (cancelled) {
    return (
      <aside className="rounded-[18px] border border-line bg-card p-[22px] shadow-mockup lg:sticky lg:top-24">
        <p className="text-[12.5px] text-ink-soft">{tourDurationLabel(tour, lang)}</p>
        <p className="mt-1 text-[12.5px] font-bold text-ink">
          {tourDestination(tour.trip_code)} · {tour.trip_code}
        </p>
        <div className="mt-4 rounded-xl border border-ink-soft/20 bg-ink-soft/5 p-3.5 text-center">
          <p className="text-sm font-bold text-ink-soft">
            {lang === 'th' ? 'ทริปนี้งดจัดแล้ว' : 'This trip has been cancelled'}
          </p>
          {/* Operator cancellation: the guest chooses a refund or credit. */}
          <p className="mt-1 text-[11px] leading-relaxed text-ink-soft">
            {lang === 'th'
              ? 'หากจองไว้แล้ว เลือกได้ระหว่างรับเงินคืนเต็มจำนวนที่จ่ายแล้ว หรือเก็บเป็นเครดิต'
              : 'If you already booked, you can choose a full refund of what you paid, or credit.'}
          </p>
        </div>
        <TripBookButton tour={tour} variant="deep" className="mt-3" />
      </aside>
    )
  }

  return (
    <aside className="rounded-[18px] border border-line bg-card p-[22px] shadow-mockup lg:sticky lg:top-24">
      {isPremiumTrip(tour.trip_code) && (
        <span className="mb-3 inline-block rounded-md bg-coral px-2.5 py-1 text-[9.5px] font-extrabold uppercase tracking-wide text-cream">
          {lang === 'th' ? 'ทริปเรือธง' : 'Flagship Trip'}
        </span>
      )}

      <p className="text-[12.5px] text-ink-soft">{tourDurationLabel(tour, lang)}</p>
      <p className="mt-1 text-[12.5px] font-bold text-ink">
        {tourDestination(tour.trip_code)} · {tour.trip_code}
      </p>

      <div className="mt-3">
        {priceHidden ? (
          <>
            <p className="text-[22px] font-extrabold text-ink">
              {lang === 'th' ? 'ราคารอประกาศ' : 'Price TBA'}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-ink-soft">
              {lang === 'th'
                ? 'กำลังรวบรวมความสนใจ — ยังไม่เปิดจองออนไลน์'
                : 'Gathering interest — not open for online booking yet'}
            </p>
          </>
        ) : (
          <>
            <SplitFlapPrice amountAud={displayPriceAud} className="text-[28px] font-extrabold text-ink" board />
            <span className="ml-1 text-xs font-semibold text-ink-soft">
              {lang === 'th' ? 'AUD / คน' : 'AUD / person'}
            </span>
            <LuxuryUpgradeCard tour={tour} />
          </>
        )}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {icons.map(({ icon: Icon, en, th, tone }) => (
          <div key={en} className={`${TILE} ${tone}`}>
            <Icon className="mx-auto h-4 w-4 transition duration-200 group-hover:scale-110" strokeWidth={2} />
            <span className="mt-1 block text-[9px] font-bold leading-snug">
              {lang === 'th' ? th : en}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-[14px] border border-line bg-card p-3.5 shadow-[0_8px_18px_-12px_rgba(15,28,30,0.3)]">
        <p className="text-[12.5px] font-bold text-ink">
          {lang === 'th' ? 'กลุ่มทริปนี้' : 'Join this group'}
        </p>
        <div className="mt-2 space-y-1 text-[10.5px] text-ink-soft">
          <p>
            📅 {formatDate(tour.departure_date, lang)}
            {tour.departure_date
              ? lang === 'th'
                ? ' · นัดพบเช้าวันเดินทาง'
                : ' · meetup morning of'
              : lang === 'th'
                ? ' — สอบถามวันเดินทาง'
                : ' — inquire for dates'}
          </p>
          <DepartureCountdown date={tour.departure_date} lang={lang} className="mt-2" />
          <p>
            📍{' '}
            {oneDay
              ? lang === 'th'
                ? 'Thai Town / Starbucks · รับ–ส่งตามเส้นทางทริป'
                : 'Thai Town / Starbucks · pickup along the route'
              : `${tourDestination(tour.trip_code)}${
                  lang === 'th' ? ' · จุดรับหลังมัดจำ' : ' · pickup details after deposit'
                }`}
          </p>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-teal-700">
            {priceHidden
              ? lang === 'th'
                ? `กลุ่มส่วนตัว สูงสุด ${tour.max_seats} คน`
                : `Private group · max ${tour.max_seats}`
              : `${seats} ${lang === 'th' ? 'ที่นั่งว่าง' : 'seats left'}`}
            {oneDay && (
              <span className="mt-0.5 block text-[9px] font-medium text-ink-soft">
                {lang === 'th'
                  ? `สูงสุด ${tour.max_seats} คน / ทริป`
                  : `Max ${tour.max_seats} guests / trip`}
              </span>
            )}
          </span>
          <SeatPeople maxSeats={tour.max_seats} bookedSeats={tour.booked_seats} />
        </div>
        {oneDay && (
          <p className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold text-teal-800">
            <Car className="h-3.5 w-3.5 shrink-0" strokeWidth={2.25} />
            {lang === 'th'
              ? 'Tesla Model Y · รับจาก Thai Town · ไม่รวมบิน/ที่พัก'
              : 'Tesla Model Y · pickup from Thai Town · no flights or stay'}
          </p>
        )}
      </div>

      {includes.length > 0 && (
        <ul className="mt-4 space-y-1.5 border-t border-dashed border-line pt-3">
          {includes.slice(0, 4).map((item) => (
            <li key={item} className="flex gap-2 text-[11px] text-ink-soft">
              <Check className="mt-0.5 h-3 w-3 shrink-0 text-teal-600" strokeWidth={2.5} />
              {item}
            </li>
          ))}
        </ul>
      )}

      <p className="mt-3 text-[10.5px] text-ink-soft">
        {priceHidden
          ? lang === 'th'
            ? 'มัดจำจะประกาศพร้อมวันเดินทาง'
            : 'Deposit announced with departure dates'
          : `${lang === 'th' ? 'มัดจำ' : 'Deposit'}: ${formatAud(tour.deposit_aud)}`}
      </p>

      <TripBookButton tour={tour} variant="deep" className="mt-1.5" />
      <AfterpayAcceptedBadge />
    </aside>
  )
}
