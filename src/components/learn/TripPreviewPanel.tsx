import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Info, SlidersHorizontal } from 'lucide-react'
import { LearnNote } from './LearnNote'
import type { LearnLang } from '../../content/travelLearn'
import {
  tripPreview,
  TRIP_FEELS,
  TRIP_STYLES,
  type TripFeel,
  type TripStyle,
} from '../../lib/tripPreview'

const FEEL_LABEL = {
  own: { th: 'เดินเอง', en: 'On your own' },
  guided: { th: 'มีคนพาถ่าย', en: 'With a photographer' },
  arranged: { th: 'จัดเส้นทางให้', en: 'Route arranged' },
} as const

const STYLE_LABEL = {
  photo: { th: 'ถ่ายภาพ', en: 'Photos' },
  landscape: { th: 'วิว', en: 'Lookouts' },
  coast: { th: 'ชายฝั่ง', en: 'Coast' },
} as const

export default function TripPreviewPanel({ lang }: { lang: LearnLang }) {
  const [days, setDays] = useState(3)
  const [feel, setFeel] = useState<TripFeel>('guided')
  const [style, setStyle] = useState<TripStyle>('landscape')
  const preview = tripPreview(days, feel, style)
  const title = lang === 'th' ? preview.titleTh : preview.titleEn
  const picture = lang === 'th' ? preview.pictureTh : preview.pictureEn

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold">{lang === 'th' ? 'เลื่อนดูตัวอย่างทริป' : 'Slide for a trip preview'}</h2>
      <LearnNote icon={SlidersHorizontal} className="mt-1 text-[#57524B]">
        {lang === 'th'
          ? 'เลื่อนเพื่อดูภาพรวมทันที ค่าตรงนี้ไม่ถูกบันทึก และไม่ใช่ราคา'
          : 'Slide to see the picture immediately. These values are not saved, and this is not a price.'}
      </LearnNote>

      <div className="mt-3 space-y-6">
        <div>
          <p className="flex items-baseline gap-3 text-xl font-medium">
            <span className="text-[6rem] font-medium leading-none tracking-tighter">{preview.days}</span>
            {lang === 'th' ? 'วัน' : preview.days === 1 ? 'day' : 'days'}
          </p>
          <div className="learn-ruler mt-3">
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={days}
              onChange={(event) => setDays(Number(event.target.value))}
              aria-label={lang === 'th' ? 'จำนวนวันสำหรับตัวอย่าง' : 'Preview days'}
            />
          </div>
        </div>

        <label className="block">
          <span className="text-sm font-bold">{lang === 'th' ? 'ความรู้สึกของงบ' : 'Budget feel'}</span>
          <input
            type="range"
            min={0}
            max={2}
            step={1}
            value={TRIP_FEELS.indexOf(feel)}
            onChange={(event) => setFeel(TRIP_FEELS[Number(event.target.value)] ?? 'own')}
            aria-valuemin={0}
            aria-valuemax={2}
            aria-valuenow={TRIP_FEELS.indexOf(feel)}
            aria-valuetext={lang === 'th' ? FEEL_LABEL[feel].th : FEEL_LABEL[feel].en}
            aria-label={lang === 'th' ? 'ความรู้สึกของงบสำหรับตัวอย่าง' : 'Preview budget feel'}
            className="mt-3 h-11 w-full accent-[#181614]"
          />
          <span className="mt-1 grid grid-cols-3 text-center text-xs font-semibold text-[#57524B]">
            {TRIP_FEELS.map((item) => (
              <span key={item}>{lang === 'th' ? FEEL_LABEL[item].th : FEEL_LABEL[item].en}</span>
            ))}
          </span>
        </label>

        <fieldset>
          <legend className="text-sm font-bold">{lang === 'th' ? 'สไตล์' : 'Style'}</legend>
          <div className="mt-1 flex gap-7 border-b border-[#E4E1DC]">
            {TRIP_STYLES.map((item) => {
              const selected = style === item
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setStyle(item)}
                  className={`-mb-px min-h-12 border-b-2 text-lg ${selected ? 'border-[#181614] font-semibold' : 'border-transparent text-[#57524B]'}`}
                >
                  {lang === 'th' ? STYLE_LABEL[item].th : STYLE_LABEL[item].en}
                </button>
              )
            })}
          </div>
        </fieldset>
      </div>

      <section aria-live="polite" className="mt-6 rounded-[32px] bg-[#181614] p-6 text-white">
        <p className="text-sm font-semibold text-[#F7C52E]">{lang === 'th' ? 'ภาพรวมตอนนี้' : 'Picture right now'}</p>
        <p className="mt-1 text-2xl font-bold leading-tight">{title}</p>
        <LearnNote icon={Info} className="mt-3 text-base text-white" iconClassName="text-[#F7C52E]">
          {picture}
        </LearnNote>
        <ol className="mt-5 space-y-3 border-l border-white/40">
          {preview.places.map((place) => (
            <li
              key={place}
              className="relative pl-6 text-xl font-medium before:absolute before:-left-[5px] before:top-2.5 before:h-[9px] before:w-[9px] before:rounded-full before:bg-[#F7C52E]"
            >
              {place}
            </li>
          ))}
        </ol>
        <LearnNote icon={Info} className="mt-4 text-[#f7f3df]" iconClassName="text-[#F7C52E]">
          {lang === 'th'
            ? 'ชื่อสถานที่เป็นภาษาอังกฤษ ข้อความนี้เป็นตัวอย่าง ไม่ใช่ราคา ที่นั่ง หรือการจอง'
            : 'Place names stay in English. This is a preview, not a price, a seat, or a booking.'}
        </LearnNote>
        <Link
          to="/trips"
          className="mt-4 inline-flex min-h-11 items-center rounded-full bg-[#F7C52E] px-6 text-sm font-bold text-[#181614]"
        >
          {lang === 'th' ? 'ดูทริปที่เปิดอยู่' : 'See open trips'}
        </Link>
      </section>
    </div>
  )
}
