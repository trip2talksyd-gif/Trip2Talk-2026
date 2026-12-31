import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Share2 } from 'lucide-react'
import SeoHead from '../seo/SeoHead'
import { BRAND_BADGE_SRC, BRAND_NAME } from '../../data/brand'
import { LearnIcon, NAV_ICONS } from './learnIcons'
import type { LearnLang } from '../../content/travelLearn'
import LearnFooter from './LearnFooter'
import './learn.css'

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
  const isHome = pathname.replace(/\/$/, '') === '/learn'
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
    <div className="learn-app relative flex h-full flex-col overflow-hidden bg-white text-[#181614]">
      <SeoHead
        title="คู่มือเที่ยวต่างประเทศด้วยตัวเอง | Trip2Talk"
        description="คู่มือวางแผนเที่ยวเองสำหรับคนไทย เริ่มจากออสเตรเลียและนิวซีแลนด์"
        path={pathname.startsWith('/learn') ? pathname : '/learn'}
        noindex
      />
      <header className="z-40 shrink-0 bg-[#181614] text-white pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2">
          <NavLink to="/learn" className="inline-flex min-h-11 min-w-0 items-center gap-2" aria-label={BRAND_NAME}>
            <img
              src={BRAND_BADGE_SRC}
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 rounded-full object-cover"
              decoding="async"
            />
            <span className="hidden truncate text-lg font-medium min-[400px]:inline">Trip2Talk</span>
          </NavLink>
          <div className="flex items-center gap-2">
            <nav className="hidden items-center gap-4 lg:flex" aria-label={lang === 'th' ? 'เมนูคู่มือ' : 'Guide menu'}>
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `inline-flex min-h-11 items-center gap-1.5 rounded-full px-1 text-sm font-medium ${isActive ? 'text-[#F7C52E]' : 'text-[#E4DFD7] hover:text-white'}`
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
              className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/15 px-4 text-sm font-medium text-white"
              aria-label={lang === 'th' ? 'ส่งหน้านี้ให้ที่บ้าน' : 'Send this page home'}
            >
              <Share2 className="h-4 w-4" aria-hidden />
              {shared === 'copied' ? (lang === 'th' ? 'คัดลอกแล้ว' : 'Copied') : lang === 'th' ? 'ส่งให้ที่บ้าน' : 'Share'}
            </button>
            <div role="group" aria-label={lang === 'th' ? 'ภาษา' : 'Language'} className="flex rounded-full text-xs font-medium">
              <button
                type="button"
                aria-pressed={lang === 'th'}
                onClick={() => setLang('th')}
                className={`min-h-11 px-2 ${lang === 'th' ? 'text-[#F7C52E]' : 'text-[#CFC9C0]'}`}
              >
                TH
              </button>
              <button
                type="button"
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
                className={`min-h-11 px-2 ${lang === 'en' ? 'text-[#F7C52E]' : 'text-[#CFC9C0]'}`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="app-scroll relative" data-app-scroll>
        <div className={isHome ? '' : 'mx-auto w-full max-w-5xl px-5 pt-8'}>
          <Outlet context={{ lang } satisfies LearnOutletContext} />
        </div>
        <div className="mx-auto w-full max-w-5xl px-4 pb-28 pt-6 lg:pb-8">
          <LearnFooter lang={lang} />
        </div>
      </main>

      <nav
        className="pointer-events-none absolute inset-x-0 bottom-0 z-40 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2 lg:hidden"
        aria-label={lang === 'th' ? 'เมนูล่าง' : 'Bottom menu'}
      >
        <ul className="pointer-events-auto mx-auto flex max-w-lg items-center rounded-full bg-[#181614]/90 p-1.5 shadow-[0_12px_30px_-10px_rgba(0,0,0,.6)] backdrop-blur-xl">
          {NAV.map((item) => (
            <li key={item.to} className="min-w-0 flex-1">
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex min-h-[56px] flex-col items-center justify-center gap-1 rounded-full text-[0.84375rem] leading-none ${
                    isActive ? 'font-medium text-[#F7C52E]' : 'text-[#E4DFD7]'
                  }`
                }
              >
                <LearnIcon icon={NAV_ICONS[item.to]} className="stroke-[1.5]" />
                {lang === 'th' ? item.th : item.en}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
