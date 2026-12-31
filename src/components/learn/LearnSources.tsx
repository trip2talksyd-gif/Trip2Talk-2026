import type { LearnLang } from '../../content/travelLearn'
import { sourcesById } from '../../content/travelLearn'

export default function LearnSources({ ids, lang }: { ids: string[]; lang: LearnLang }) {
  const sources = sourcesById(ids)
  if (sources.length === 0) return null

  return (
    <section className="mt-6 rounded-2xl bg-[#F7F6F4] p-4">
      <h2 className="text-lg font-bold">{lang === 'th' ? 'แหล่งที่ตรวจแล้ว' : 'Sources checked'}</h2>
      <ul className="mt-3 space-y-4">
        {sources.map((source) => (
          <li key={source.id} className="text-sm leading-6 text-[#181614]">
            <a
              href={source.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#181614] underline"
            >
              {source.name[lang]}
            </a>
            <span className="mt-1 block text-[#57524B]">
              {lang === 'th'
                ? `เปิดเว็บทางการในแท็บใหม่ · ตรวจเมื่อ ${source.checkedOn}`
                : `Opens the official site in a new tab · checked ${source.checkedOn}`}
            </span>
            <span className="mt-1 block break-words">{source.note[lang]}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
