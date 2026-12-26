import { Camera } from 'lucide-react'
import BiText from '../ui/BiText'
import {
  PHOTO_LIMITS_ITEMS,
  PHOTO_LIMITS_TITLE,
  PHOTO_LIMITS_ULURU_ITEM,
} from '../../data/photoLimitsNotice'

/** Shared photography-limits notice. Text lives in photoLimitsNotice.ts. */
export default function PhotoLimitsNotice({
  headingId,
  tripCode,
}: {
  headingId: string
  tripCode: string
}) {
  const items = tripCode.toUpperCase().startsWith('ULU')
    ? [...PHOTO_LIMITS_ITEMS, PHOTO_LIMITS_ULURU_ITEM]
    : PHOTO_LIMITS_ITEMS
  return (
    <section
      className="rounded-editorial border border-line bg-cream p-4"
      aria-labelledby={headingId}
    >
      <div className="flex items-start gap-2">
        <Camera className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" strokeWidth={2.25} aria-hidden />
        <h2 id={headingId}>
          <BiText
            as="span"
            en={PHOTO_LIMITS_TITLE.en}
            th={PHOTO_LIMITS_TITLE.th}
            className="text-sm font-medium text-ink"
            thClassName="mt-0.5 block font-thai text-[11px] font-medium text-ink-soft"
          />
        </h2>
      </div>
      <ul className="mt-2 space-y-2 text-sm leading-relaxed text-ink/80">
        {items.map((item) => (
          <li key={item.en} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700" aria-hidden />
            <BiText
              as="span"
              en={item.en}
              th={item.th}
              className="min-w-0"
              thClassName="mt-0.5 block font-thai text-[12px] font-medium text-ink-soft"
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
