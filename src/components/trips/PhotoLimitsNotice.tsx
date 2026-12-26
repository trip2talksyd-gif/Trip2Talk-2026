import { Camera } from 'lucide-react'
import { PHOTO_LIMITS_ITEMS, PHOTO_LIMITS_TITLE } from '../../data/photoLimitsNotice'

/** Shared photography-limits notice. Text lives in photoLimitsNotice.ts. */
export default function PhotoLimitsNotice({ headingId }: { headingId: string }) {
  return (
    <section
      lang="th"
      className="rounded-editorial border border-line bg-cream p-4"
      aria-labelledby={headingId}
    >
      <div className="flex items-start gap-2">
        <Camera className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" strokeWidth={2.25} aria-hidden />
        <h2 id={headingId} className="font-thai text-sm font-medium text-ink">
          {PHOTO_LIMITS_TITLE}
        </h2>
      </div>
      <ul className="mt-2 space-y-2 font-thai text-sm leading-relaxed text-ink/80">
        {PHOTO_LIMITS_ITEMS.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700" aria-hidden />
            <span className="min-w-0">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
