import {
  BedDouble,
  BookOpen,
  Bus,
  IdCard,
  Camera,
  ClipboardList,
  House,
  MapPin,
  Plane,
  ShieldCheck,
  Wallet,
  type LucideIcon,
} from 'lucide-react'

export const GUIDE_ICONS: Record<string, LucideIcon> = {
  'budget-time': Wallet,
  'city-transport': Bus,
  'where-to-stay': BedDouble,
  'prep-checklist': ShieldCheck,
  'nz-entry': IdCard,
  'australia-visitor-visa-thai-passport': Plane,
}

export const NAV_ICONS: Record<string, LucideIcon> = {
  '/learn': House,
  '/learn/guides': BookOpen,
  '/learn/places': MapPin,
  '/learn/plan': ClipboardList,
  '/trips': Camera,
}

export function LearnIcon({
  icon: Icon,
  className = '',
}: {
  icon: LucideIcon
  className?: string
}) {
  return <Icon aria-hidden className={`h-5 w-5 shrink-0 stroke-[1.75] ${className}`} />
}
