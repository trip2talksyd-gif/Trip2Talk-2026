export const LEARN_PLAN_STORAGE_KEY = 'trip2talk-learn-plan-v1'

export const BUDGET_CATEGORIES = [
  'travel',
  'stay',
  'food',
  'city',
  'insurance',
  'internet',
  'activities',
] as const

export const PLAN_CURRENCIES = ['THB', 'AUD', 'NZD', 'USD'] as const

export type BudgetCategory = (typeof BUDGET_CATEGORIES)[number]
export type PlanCurrency = (typeof PLAN_CURRENCIES)[number]

export type PlanActivity = {
  id: string
  time: string
  title: string
  note: string
}

export type PlanCustomCheck = {
  id: string
  label: string
  done: boolean
}

export type LearnPlan = {
  placeSlug: string
  days: number
  activities: PlanActivity[][]
  checks: Record<string, boolean>
  customChecks: PlanCustomCheck[]
  currency: PlanCurrency
  budget: Record<BudgetCategory, string>
}

const MAX_DAYS = 30
const MAX_ACTIVITIES = 30
const MAX_CUSTOM = 30

export function emptyBudget(): Record<BudgetCategory, string> {
  return {
    travel: '',
    stay: '',
    food: '',
    city: '',
    insurance: '',
    internet: '',
    activities: '',
  }
}

export function emptyPlan(): LearnPlan {
  return {
    placeSlug: '',
    days: 1,
    activities: [[]],
    checks: {},
    customChecks: [],
    currency: 'THB',
    budget: emptyBudget(),
  }
}

export function planId(): string {
  const cryptoId = globalThis.crypto?.randomUUID?.()
  if (cryptoId) return cryptoId
  return `plan-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`
}

export function clampDays(value: unknown): number {
  const parsed = typeof value === 'number' ? value : Number(String(value ?? '').trim())
  if (!Number.isFinite(parsed)) return 1
  return Math.min(MAX_DAYS, Math.max(1, Math.trunc(parsed)))
}

export function sanitizeMoneyInput(value: string): string {
  if (value.includes('-')) return ''
  const cleaned = value.replace(/[^\d.]/g, '')
  const dot = cleaned.indexOf('.')
  if (dot === -1) return cleaned.slice(0, 9)
  const whole = cleaned.slice(0, dot).slice(0, 9)
  const decimals = cleaned.slice(dot + 1).replace(/\./g, '').slice(0, 2)
  return `${whole}.${decimals}`
}

export function moneyAmount(value: string): number {
  if (!value || value === '.') return 0
  const amount = Number(sanitizeMoneyInput(value))
  if (!Number.isFinite(amount) || amount < 0) return 0
  return Math.round(amount * 100) / 100
}

export function budgetTotal(budget: Record<BudgetCategory, string>): number {
  const total = BUDGET_CATEGORIES.reduce((sum, key) => sum + moneyAmount(budget[key] ?? ''), 0)
  return Math.round(total * 100) / 100
}

export function formatPlanTotal(amount: number, currency: PlanCurrency, lang: 'th' | 'en'): string {
  return new Intl.NumberFormat(lang === 'th' ? 'th-TH' : 'en-AU', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(amount)
}

function text(value: unknown, max: number): string {
  if (typeof value !== 'string') return ''
  return value.slice(0, max)
}

function activity(value: unknown): PlanActivity | null {
  if (!value || typeof value !== 'object') return null
  const row = value as Partial<PlanActivity>
  const title = text(row.title, 160)
  const time = text(row.time, 16)
  const note = text(row.note, 500)
  const id = text(row.id, 80)
  if (!id && !title && !time && !note) return null
  return {
    id: id || planId(),
    time,
    title,
    note,
  }
}

function dayList(value: unknown): PlanActivity[] {
  if (!Array.isArray(value)) return []
  const rows: PlanActivity[] = []
  for (const item of value) {
    const row = activity(item)
    if (row) rows.push(row)
    if (rows.length >= MAX_ACTIVITIES) break
  }
  return rows
}

export function parsePlan(raw: string | null): { plan: LearnPlan; corrupt: boolean } {
  if (!raw) return { plan: emptyPlan(), corrupt: false }
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return { plan: emptyPlan(), corrupt: true }
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { plan: emptyPlan(), corrupt: true }
  }
  const record = parsed as Record<string, unknown>
  const days = clampDays(record.days)
  const storedDays = Array.isArray(record.activities) ? record.activities.slice(0, MAX_DAYS).map(dayList) : []
  while (storedDays.length < days) storedDays.push([])
  const legacyNote = text(record.notes, 500)
  if (legacyNote && storedDays[0]?.every((item) => item.note !== legacyNote)) {
    storedDays[0] = [{ id: 'legacy-note', time: '', title: '', note: legacyNote }, ...storedDays[0]].slice(0, MAX_ACTIVITIES)
  }

  const checks: Record<string, boolean> = {}
  if (record.checks && typeof record.checks === 'object' && !Array.isArray(record.checks)) {
    for (const [key, value] of Object.entries(record.checks)) {
      if (typeof value === 'boolean') checks[key.slice(0, 80)] = value
    }
  }

  const customChecks: PlanCustomCheck[] = []
  if (Array.isArray(record.customChecks)) {
    for (const item of record.customChecks) {
      if (!item || typeof item !== 'object') continue
      const row = item as Partial<PlanCustomCheck>
      const label = text(row.label, 160)
      customChecks.push({
        id: text(row.id, 80) || planId(),
        label,
        done: row.done === true,
      })
      if (customChecks.length >= MAX_CUSTOM) break
    }
  }

  const currency = PLAN_CURRENCIES.includes(record.currency as PlanCurrency)
    ? (record.currency as PlanCurrency)
    : 'THB'
  const budget = emptyBudget()
  if (record.budget && typeof record.budget === 'object' && !Array.isArray(record.budget)) {
    const source = record.budget as Record<string, unknown>
    for (const key of BUDGET_CATEGORIES) {
      budget[key] = sanitizeMoneyInput(typeof source[key] === 'string' || typeof source[key] === 'number' ? String(source[key]) : '')
    }
  }

  return {
    corrupt: false,
    plan: {
      placeSlug: text(record.placeSlug, 160),
      days,
      activities: storedDays,
      checks,
      customChecks,
      currency,
      budget,
    },
  }
}

export function serializePlan(plan: LearnPlan): string {
  const days = clampDays(plan.days)
  return JSON.stringify({
    version: 2,
    placeSlug: plan.placeSlug,
    days,
    activities: plan.activities.slice(0, MAX_DAYS).map((day) => day.slice(0, MAX_ACTIVITIES)),
    checks: plan.checks,
    customChecks: plan.customChecks.slice(0, MAX_CUSTOM),
    currency: plan.currency,
    budget: plan.budget,
  })
}

export function withDays(plan: LearnPlan, days: number): LearnPlan {
  const nextDays = clampDays(days)
  const activities = plan.activities.slice(0, MAX_DAYS).map((day) => day.slice())
  while (activities.length < nextDays) activities.push([])
  return { ...plan, days: nextDays, activities }
}

export function checkedCount(plan: LearnPlan, builtInIds: string[]): number {
  const builtIn = builtInIds.filter((id) => plan.checks[id]).length
  const custom = plan.customChecks.filter((item) => item.done).length
  return builtIn + custom
}

export function checklistTotal(plan: LearnPlan, builtInIds: string[]): number {
  return builtInIds.length + plan.customChecks.length
}
