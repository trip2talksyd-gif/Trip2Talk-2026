import { useState } from 'react'
import { BadgeCheck, Hourglass, IdCard, Stamp, type LucideIcon } from 'lucide-react'
import { learnText, type LearnCopy, type LearnLang } from '../../content/travelLearn'

const CASE_ICONS: { icon: LucideIcon; badge: string; ink: string }[] = [
  { icon: Stamp, badge: 'bg-[#f6e7c1]', ink: 'text-[#775e3e]' },
  { icon: Hourglass, badge: 'bg-[#edf1eb]', ink: 'text-[#31594d]' },
  { icon: BadgeCheck, badge: 'bg-[#31594d]', ink: 'text-[#faf9f5]' },
  { icon: IdCard, badge: 'bg-[#f2eee5]', ink: 'text-[#31594d]' },
]

export function NzCaseCards({
  cases,
  lang,
}: {
  cases: { title: LearnCopy; body: LearnCopy }[]
  lang: LearnLang
}) {
  const [open, setOpen] = useState(0)
  const selected = cases[open] ?? cases[0]

  return (
    <div className="mt-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="tablist" aria-label={lang === 'th' ? 'เลือกกรณีพาสปอร์ต' : 'Choose a passport case'}>
        {cases.map((item, index) => {
          const style = CASE_ICONS[index] ?? CASE_ICONS[0]
          const Icon = style.icon
          const active = index === open
          return (
            <button
              key={item.title.th}
              type="button"
              role="tab"
              id={`nz-case-tab-${index}`}
              aria-selected={active}
              aria-controls="nz-case-panel"
              onClick={() => setOpen(index)}
              className={`flex min-h-11 items-center gap-3 rounded-2xl bg-white p-3 text-left shadow-sm transition duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#31594d] active:scale-[0.99] motion-reduce:transform-none motion-reduce:transition-none ${
                active ? 'ring-2 ring-[#31594d]' : 'ring-1 ring-[#e4e1d8]'
              }`}
            >
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${style.badge} ${style.ink}`}>
                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="text-sm font-bold leading-5 text-[#242a25]">{learnText(item.title, lang)}</span>
            </button>
          )
        })}
      </div>
      {selected ? (
        <div
          id="nz-case-panel"
          role="tabpanel"
          aria-labelledby={`nz-case-tab-${open}`}
          className="mt-3 rounded-2xl bg-white p-4 text-sm leading-6 text-[#3d4a43]"
        >
          <h2 className="text-lg font-bold text-[#242a25]">{learnText(selected.title, lang)}</h2>
          <p className="mt-2">{learnText(selected.body, lang)}</p>
        </div>
      ) : null}
    </div>
  )
}
