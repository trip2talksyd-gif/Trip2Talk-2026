import type { LearnLang } from '../../../content/travelLearn'
import {
  BUDGET_CATEGORIES,
  PLAN_CURRENCIES,
  budgetTotal,
  formatPlanTotal,
  sanitizeMoneyInput,
  type BudgetCategory,
  type PlanCurrency,
} from '../../../lib/learnPlan'

export const BUDGET_LABELS: Record<BudgetCategory, { th: string; en: string }> = {
  travel: { th: 'เดินทาง', en: 'Travel' },
  stay: { th: 'ที่พัก', en: 'Stay' },
  food: { th: 'อาหาร', en: 'Food' },
  city: { th: 'เดินทางในเมือง', en: 'Getting around' },
  insurance: { th: 'ประกัน', en: 'Insurance' },
  internet: { th: 'อินเทอร์เน็ต', en: 'Internet' },
  activities: { th: 'กิจกรรม', en: 'Activities' },
}

export default function PlanBudget({
  lang,
  currency,
  budget,
  onCurrency,
  onBudget,
}: {
  lang: LearnLang
  currency: PlanCurrency
  budget: Record<BudgetCategory, string>
  onCurrency: (currency: PlanCurrency) => void
  onBudget: (budget: Record<BudgetCategory, string>) => void
}) {
  const total = budgetTotal(budget)
  return (
    <fieldset className="mt-6">
      <legend className="text-sm font-bold">{lang === 'th' ? 'งบที่กรอกเอง' : 'Your own budget'}</legend>
      <p className="mt-2 text-sm leading-6 text-[#57524B]">
        {lang === 'th'
          ? 'ผลรวมคำนวณจากตัวเลขที่คุณกรอกเอง ไม่ใช่ใบเสนอราคาจาก Trip2Talk และไม่ใช่ราคาอ้างอิง'
          : 'The total is calculated from numbers you type. It is not a Trip2Talk quote and not a reference price.'}
      </p>
      <label className="mt-3 block text-sm font-bold" htmlFor="plan-currency">
        {lang === 'th' ? 'สกุลเงิน' : 'Currency'}
      </label>
      <select
        id="plan-currency"
        value={currency}
        onChange={(event) => onCurrency(event.target.value as PlanCurrency)}
        className="mt-1 min-h-11 w-full rounded-2xl border border-[#E4E1DC] bg-white px-3 text-base"
      >
        {PLAN_CURRENCIES.map((code) => (
          <option key={code} value={code}>
            {code}
          </option>
        ))}
      </select>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {BUDGET_CATEGORIES.map((key) => (
          <label key={key} className="block text-sm font-bold" htmlFor={`budget-${key}`}>
            {BUDGET_LABELS[key][lang]}
            <input
              id={`budget-${key}`}
              inputMode="decimal"
              value={budget[key]}
              onChange={(event) => onBudget({ ...budget, [key]: sanitizeMoneyInput(event.target.value) })}
              className="mt-1 min-h-11 w-full rounded-2xl border border-[#E4E1DC] bg-white px-3 text-base font-normal"
            />
          </label>
        ))}
      </div>
      <p className="mt-4 rounded-full bg-[#181614] px-4 py-3 text-lg font-bold text-white">
        {lang === 'th' ? 'รวมงบที่กรอก' : 'Total you entered'} {formatPlanTotal(total, currency, lang)}
      </p>
    </fieldset>
  )
}
