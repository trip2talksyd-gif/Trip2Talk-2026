import { Suspense } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ArrowLeft, Menu, User, X } from 'lucide-react'
import { useState } from 'react'
import { useLang } from '../../hooks/useLang'
import InstallPrompt from '../InstallPrompt'
import PublicFooter from './PublicFooter'
import AppTabBar from './AppTabBar'
import OfflineBanner from './OfflineBanner'
import BrandLogo from '../brand/BrandLogo'
import ShareButton from '../ui/ShareButton'
import PublicRouteSeo from '../seo/PublicRouteSeo'

const menuLinks = [
  { to: '/', key: 'nav.home' as const },
  { to: '/photo-guide', key: 'nav.photoGuide' as const },
  { to: '/trips', key: 'nav.trips' as const },
  { to: '/calendar', key: 'nav.calendar' as const },
  { to: '/pricing', key: 'nav.pricing' as const },
  { to: '/about', key: 'nav.about' as const },
  { to: '/favorites', key: 'nav.favorites' as const },
  { to: '/my-trip', key: 'nav.myTrip' as const },
  { to: '/account', key: 'nav.account' as const },
  { to: '/help', key: 'nav.help' as const },
  { to: '/app', key: 'nav.portal' as const },
]

const desktopNavOrder = [
  '/photo-guide',
  '/trips',
  '/calendar',
  '/pricing',
  '/about',
]

export default function PublicLayout() {
  const { t, setLang, lang } = useLang()
  const [menuOpen, setMenuOpen] = useState(false)
  const onHome = useLocation().pathname === '/'

  return (
    <>
      <PublicRouteSeo />
    <div className="relative flex h-full max-h-full flex-col overflow-hidden bg-cream pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]">
      <OfflineBanner />

      <header
        className={
          onHome
            ? 'z-50 shrink-0 bg-[#181614] pt-[env(safe-area-inset-top)] text-white home-bar'
            : 'z-50 shrink-0 border-b border-line bg-card/95 pt-[env(safe-area-inset-top)] backdrop-blur'
        }
      >
        <div
          className={`mx-auto flex items-center justify-between gap-3 px-4 sm:px-6 ${
            onHome ? 'max-w-5xl py-2' : 'max-w-[1280px] py-3 lg:px-10 lg:py-[18px]'
          }`}
        >
          <Link
            to="/"
            className={`flex min-w-0 items-center gap-2 font-thai text-base font-bold sm:gap-2.5 sm:text-lg ${onHome ? 'text-white' : 'text-teal-800'}`}
          >
            <BrandLogo
              size={onHome ? 'md' : 'xl'}
              tone={onHome ? 'dark' : 'light'}
              withWordmark
              decorative
              wordmarkClassName={onHome ? 'text-white' : 'text-teal-800'}
            />
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-6 lg:flex">
            {onHome ? (
              <Link to="/learn" className="whitespace-nowrap text-[16px] font-medium leading-snug text-white/85 hover:text-white">
                {lang === 'th' ? 'วางแผนเที่ยวเอง' : 'Plan your own'}
              </Link>
            ) : null}
            {desktopNavOrder
              .map((to) => menuLinks.find((l) => l.to === to))
              .filter((l): l is (typeof menuLinks)[number] => Boolean(l))
              .map(({ to, key }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `${onHome ? 'whitespace-nowrap text-[16px] font-medium' : 'text-[12.5px] font-semibold'} leading-snug transition-colors ${
                      onHome
                        ? isActive
                          ? 'text-[#F7C52E]'
                          : 'text-white/85 hover:text-white'
                        : isActive
                          ? 'text-teal-700'
                          : 'text-ink-soft hover:text-ink'
                    }`
                  }
                >
                  {t(key)}
                </NavLink>
              ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <div
              role="group"
              aria-label="Language"
              className={`inline-flex rounded-full border p-[3px] text-[10px] font-bold ${
                onHome ? 'border-white/30 bg-white/15 backdrop-blur-xl' : 'border-line bg-mint-100'
              }`}
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  lang === 'en'
                    ? onHome
                      ? 'bg-white text-[#181614]'
                      : 'bg-teal-500 text-cream'
                    : onHome
                      ? 'text-white'
                      : 'text-teal-800'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('th')}
                aria-pressed={lang === 'th'}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  lang === 'th'
                    ? onHome
                      ? 'bg-white text-[#181614]'
                      : 'bg-teal-500 text-cream'
                    : onHome
                      ? 'text-white'
                      : 'text-teal-800'
                }`}
              >
                TH
              </button>
            </div>

            <ShareButton tone={onHome ? 'hero' : 'header'} />

            <NavLink
              to="/account"
              aria-label={t('nav.account')}
              className={({ isActive }) =>
                `rounded-editorial p-2 ${
                  onHome
                    ? 'text-white hover:bg-white/10'
                    : isActive
                      ? 'text-teal-700'
                      : 'text-ink-soft hover:bg-mint-100 hover:text-ink'
                }`
              }
            >
              <User className="h-4 w-4" />
            </NavLink>

            {/* Wrapper owns the breakpoint: .nav-cta sets display:block outside
                Tailwind's layers, so `hidden` on the link itself loses. */}
            <span className="hidden sm:block">
              <Link
                to="/trips"
                className={
                  onHome
                    ? 'inline-flex min-h-10 items-center rounded-full bg-[#F7C52E] px-4 text-[13px] font-bold text-[#181614]'
                    : 'nav-cta !px-5 !py-2.5 !text-[11.5px]'
                }
              >
                {t('btn.bookNow')}
              </Link>
            </span>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className={`rounded-editorial p-2 lg:hidden ${onHome ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-mint-100'}`}
              aria-label="Menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {onHome ? null : (
          <Link
            to="/learn"
            className="flex min-h-11 items-center justify-center gap-2 bg-[#31594d] px-4 text-sm font-bold text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            {t('nav.backToApp')}
          </Link>
        )}

        {menuOpen && (
          <nav className="max-h-[calc(100dvh-7.5rem)] overflow-y-auto border-t border-line bg-card px-4 py-3 pb-24 lg:hidden">
            <ul className="space-y-1">
              <li>
                <NavLink
                  to="/learn"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-2xl bg-[#31594d] px-3 py-3 text-sm font-bold text-white"
                >
                  {t('nav.backToApp')}
                </NavLink>
              </li>
              {menuLinks.map(({ to, key }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-editorial px-3 py-2 text-sm ${
                        isActive ? 'font-medium text-teal-700' : 'text-ink-soft'
                      }`
                    }
                  >
                    {t(key)}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <div className="app-scroll" data-app-scroll>
        <main className={`mx-auto w-full flex-1 px-4 pb-0 text-ink sm:px-6 lg:px-10 ${onHome ? 'max-w-none pt-0' : 'max-w-[1280px] pt-4'}`}>
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </main>

        <PublicFooter />
      </div>

      <AppTabBar />

      <InstallPrompt />
    </div>
    </>
  )
}
