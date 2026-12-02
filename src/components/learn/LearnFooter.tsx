import { Link } from 'react-router-dom'
import { CONTACT_CHANNELS, enabledSocialProfiles } from '../../data/contactChannels'
import { BRAND_NAME } from '../../data/brand'
import type { LearnLang } from '../../content/travelLearn'
import { LearnIcon, NAV_ICONS } from './learnIcons'

const PAGES = [
  { to: '/', th: 'หน้าแรก', en: 'Home' },
  { to: '/learn/guides', th: 'คู่มือ', en: 'Guides' },
  { to: '/learn/places', th: 'จุดหมาย', en: 'Places' },
  { to: '/learn/plan', th: 'วางแผน', en: 'Plan' },
  { to: '/trips', th: 'ทริป', en: 'Trips' },
] as const

const CHANNEL_LABEL: Record<string, { th: string; en: string }> = {
  facebook: { th: 'Facebook', en: 'Facebook' },
  messenger: { th: 'Messenger', en: 'Messenger' },
  email: { th: 'อีเมล', en: 'Email' },
  phone: { th: 'โทร', en: 'Phone' },
}

export default function LearnFooter({ lang }: { lang: LearnLang }) {
  const contacts = CONTACT_CHANNELS.filter((channel) => channel.enabled && channel.href)
  const socials = enabledSocialProfiles().filter((social) => social.id !== 'facebook')

  return (
    <footer className="mt-8 rounded-3xl bg-[#31594d] px-4 py-4 text-sm text-white">
      <p className="font-bold">{BRAND_NAME}</p>
      <p className="mt-1 max-w-md leading-6 text-[#d7e4dc]">
        {lang === 'th'
          ? 'ทริปถ่ายภาพกลุ่มเล็กในออสเตรเลียและนิวซีแลนด์'
          : 'Small-group photo trips in Australia and New Zealand'}
      </p>
      <nav className="mt-4 flex flex-wrap gap-2" aria-label={lang === 'th' ? 'ทางลัด' : 'Shortcuts'}>
        {PAGES.map((item) => {
          const label = lang === 'th' ? item.th : item.en
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-label={label}
              title={label}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#f4b836] text-[#1c2a26]"
            >
              <LearnIcon icon={item.to === '/' ? NAV_ICONS['/learn'] : NAV_ICONS[item.to]} />
            </Link>
          )
        })}
      </nav>
      <nav className="mt-3 flex flex-wrap gap-2" aria-label={lang === 'th' ? 'ติดต่อ' : 'Contact'}>
        {contacts.map((channel) => {
          const Icon = channel.icon
          const label = CHANNEL_LABEL[channel.id]?.[lang] ?? channel.id
          return (
            <a
              key={channel.id}
              href={channel.href}
              aria-label={label}
              title={label}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white"
              {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <Icon className="h-5 w-5" aria-hidden />
            </a>
          )
        })}
        {socials.map((social) => {
          const Icon = social.icon
          return (
            <a
              key={social.id}
              href={social.href}
              aria-label={social.label}
              title={social.label}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#edf1eb] text-[#31594d]"
            >
              <Icon className="h-5 w-5" aria-hidden />
            </a>
          )
        })}
      </nav>
    </footer>
  )
}
