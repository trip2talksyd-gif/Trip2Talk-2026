import type { ReactNode } from 'react'
import { CalendarCheck, CircleAlert, Wallet, type LucideIcon } from 'lucide-react'
import type { LearnLang } from '../../content/travelLearn'
import { LearnIcon } from './learnIcons'

export function LearnNote({
  icon,
  children,
  className = '',
  iconClassName = 'text-[#31594d]',
}: {
  icon: LucideIcon
  children: ReactNode
  className?: string
  iconClassName?: string
}) {
  return (
    <p className={`flex items-start gap-3 text-sm leading-6 ${className}`}>
      <LearnIcon icon={icon} className={`mt-0.5 ${iconClassName}`} />
      <span>{children}</span>
    </p>
  )
}

const REVIEW = {
  th: [
    'ฉบับนี้ยังไม่เผยแพร่',
    'ส่วนที่ไม่มีแหล่งอ้างอิงเป็นวิธีวางแผน ไม่ใช่ราคาหรือกติกาของวันเดินทาง',
    'ส่วนที่มีแหล่ง ให้ดูวันที่ตรวจและเปิดลิงก์อีกครั้งก่อนใช้',
  ],
  en: [
    'This edition is not published yet.',
    'Text without a source is a planning method, not a price or a rule for your travel day.',
    'Where a source is listed, read the check date and open the link again before you use it.',
  ],
} as const

const REVIEW_ICONS = [CircleAlert, Wallet, CalendarCheck] as const

export function LearnReviewNotes({ lang }: { lang: LearnLang }) {
  return (
    <div className="mb-4 space-y-2 rounded-2xl bg-[#e9eee8] px-4 py-3 text-[#3d4a43]">
      {REVIEW[lang].map((line, index) => (
        <LearnNote key={line} icon={REVIEW_ICONS[index]}>
          {line}
        </LearnNote>
      ))}
    </div>
  )
}
