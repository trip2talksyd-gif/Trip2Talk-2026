import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Share2 } from 'lucide-react'
import SeoHead from '../seo/SeoHead'
import { BRAND_BADGE_SRC, BRAND_NAME } from '../../data/brand'
import { LearnIcon, NAV_ICONS } from './learnIcons'
import type { LearnLang } from '../../content/travelLearn'
import { LearnReviewNotes } from './LearnNote'
import LearnFooter from './LearnFooter'

const NAV = [
  { to: '/learn', end: true, th: 'หน้าแรก', en: 'Home' },
  { to: '/learn/guides', end: false, th: 'คู่มือ', en: 'Guides' },
  { to: '/learn/places', end: false, th: 'จุดหมาย', en: 'Places' },
  { to: '/learn/plan', end: false, th: 'วางแผน', en: 'Plan' },
  { to: '/trips', end: false, th: 'ทริป', en: 'Trips' },
] as const

export type LearnOutletContext = {
  lang: LearnLang
}

export default function LearnLayout() {
  const [lang, setLang] = useState<LearnLang>(() => {
    try {
      return sessionStorage.getItem('trip2talk-learn-lang') === 'en' ? 'en' : 'th'
    } catch {
      return 'th'
    }
  })
  const { pathname } = useLocation()
  const [shared, setShared] = useState<'idle' | 'sent' | 'copied'>('idle')

  async function shareWithFamily() {
    const url = window.location.href
    const title = lang === 'th' ? 'คู่มือเที่ยว Trip2Talk' : 'Trip2Talk travel guide'
    const text = lang === 'th' ? 'เปิดคู่มือนี้แล้วส่งให้ที่บ้านดูได้' : 'Open this guide and send it home'
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url })
        setShared('sent')
      } else {
        await navigator.clipboard.writeText(url)
        setShared('copied')
      }
    } catch {
      setShared('idle')
    }
  }

  useEffect(() => {
    document.querySelector<HTMLElement>('[data-app-scroll]')?.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    try {
      sessionStorage.setItem('trip2talk-learn-lang', lang)
    } catch {
      /* the language still works for this view */
    }
  }, [lang])

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#faf9f5] font-thai text-[#242a25]">
      <SeoHead
        title="คู่มือเที่ยวต่างประเทศด้วยตัวเอง | Trip2Talk"
        description="คู่มือวางแผนเที่ยวเองสำหรับคนไทย เริ่มจากออสเตรเลียและนิวซีแลนด์ ฉบับร่าง ยังไม่เผยแพร่"
        path={pathname.startsWith('/learn') ? pathname : '/learn'}
        noindex
      />
      <header className="z-40 shrink-0 border-b border-[#e4e1d8] bg-[#faf9f5] pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2">
          <NavLink to="/learn" className="inline-flex min-h-11 min-w-0 items-center gap-2" aria-label={BRAND_NAME}>
            <img
              src={BRAND_BADGE_SRC}
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 rounded-2xl object-cover"
              decoding="async"
            />
            <span className="hidden truncate text-base font-bold text-[#31594d] sm:inline">Trip2Talk</span>
          </NavLink>
          <div className="flex items-center gap-2">
            <nav className="hidden items-center gap-4 md:flex" aria-label={lang === 'th' ? 'เมนูคู่มือ' : 'Guide menu'}>
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold ${isActive ? 'bg-[#f4b836] text-[#1c2a26]' : 'text-[#31594d]'}`
                  }
                >
                  <LearnIcon icon={NAV_ICONS[item.to]} />
                  {lang === 'th' ? item.th : item.en}
                </NavLink>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => void shareWithFamily()}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#f4b836] px-3 text-sm font-bold text-[#1c2a26]"
              aria-label={lang === 'th' ? 'ส่งหน้านี้ให้ที่บ้าน' : 'Send this page home'}
            >
              <Share2 className="h-4 w-4" aria-hidden />
              {shared === 'copied' ? (lang === 'th' ? 'คัดลอกแล้ว' : 'Copied') : lang === 'th' ? 'ส่งบ้าน' : 'Share'}
            </button>
            <div role="group" aria-label={lang === 'th' ? 'ภาษา' : 'Language'} className="flex rounded-full border border-[#e4e1d8] p-0.5 text-xs font-bold">
              <button
                type="button"
                aria-pressed={lang === 'th'}
                onClick={() => setLang('th')}
                className={`min-h-11 rounded-full px-3 ${lang === 'th' ? 'bg-[#31594d] text-white' : 'text-[#52665c]'}`}
              >
                TH
              </button>
              <button
                type="button"
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
                className={`min-h-11 rounded-full px-3 ${lang === 'en' ? 'bg-[#31594d] text-white' : 'text-[#52665c]'}`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="app-scroll" data-app-scroll>
        <div className="mx-auto w-full max-w-5xl px-4 py-4">
        <LearnReviewNotes lang={lang} />
        <Outlet context={{ lang } satisfies LearnOutletContext} />
        <LearnFooter lang={lang} />
        </div>
      </main>

      <nav
        className="shrink-0 bg-transparent px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2 md:hidden"
        aria-label={lang === 'th' ? 'เมนูล่าง' : 'Bottom menu'}
      >
        <ul className="mx-auto flex max-w-lg items-center gap-1 rounded-[22px] border border-white/20 bg-black/40 p-1.5 shadow-[0_18px_40px_-24px_rgba(0,0,0,.75)] backdrop-blur-xl">
          {NAV.map((item) => (
            <li key={item.to} className="min-w-0 flex-1">
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-2xl px-1 text-[11px] font-bold leading-none ${
                    isActive ? 'bg-[#ffe14a] text-[#14221c]' : 'bg-white/90 text-[#14221c]'
                  }`
                }
              >
                <LearnIcon icon={NAV_ICONS[item.to]} className="h-4 w-4 stroke-[1.75]" />
                {lang === 'th' ? item.th : item.en}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
