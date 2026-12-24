import { BedDouble, Bus, CalendarRange, Check, IdCard, Phone, UserRound, Wallet, type LucideIcon } from 'lucide-react'
import type { LearnLang } from '../../../content/travelLearn'
import { PLAN_ITEMS, learnText } from '../../../content/travelLearn'
import { planId, type PlanCustomCheck } from '../../../lib/learnPlan'

const ITEM_ICONS: Record<string, LucideIcon> = {
  days: CalendarRange,
  'budget-groups': Wallet,
  stay: BedDouble,
  transport: Bus,
  documents: IdCard,
  emergency: Phone,
}

const MAX_CUSTOM = 30

export default function PlanChecklist({
  lang,
  checks,
  customChecks,
  done,
  total,
  onChecks,
  onCustom,
  onClearRequest,
}: {
  lang: LearnLang
  checks: Record<string, boolean>
  customChecks: PlanCustomCheck[]
  done: number
  total: number
  onChecks: (checks: Record<string, boolean>) => void
  onCustom: (items: PlanCustomCheck[]) => void
  onClearRequest: () => void
}) {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0

  return (
    <fieldset className="mt-6 space-y-3">
      <legend className="text-sm font-bold">{lang === 'th' ? 'เช็กลิสต์เตรียมตัว' : 'Prep checklist'}</legend>
      <p className="text-sm font-semibold text-[#181614]">
        {lang === 'th' ? `${done} จาก ${total} ข้อ` : `${done} of ${total}`}
      </p>
      <div className="h-1.5 overflow-hidden rounded-full bg-[#E4E1DC]" aria-hidden>
        <div className="h-full rounded-full bg-[#181614] transition-[width] duration-300" style={{ width: `${pct}%` }} />
      </div>
      {PLAN_ITEMS.map((item) => (
        <CheckRow
          key={item.id}
          icon={ITEM_ICONS[item.id] ?? Check}
          checked={Boolean(checks[item.id])}
          label={learnText(item.label, lang)}
          onChange={(checked) => onChecks({ ...checks, [item.id]: checked })}
        />
      ))}
      <ul className="space-y-3">
        {customChecks.map((item, index) => (
          <li key={item.id} className="rounded-2xl bg-[#F7F6F4] px-3 py-3">
            <div className="flex items-start gap-3">
              <CheckBox
                checked={item.done}
                label={lang === 'th' ? `ทำแล้ว รายการส่วนตัว ${index + 1}` : `Done, personal item ${index + 1}`}
                onChange={(checked) =>
                  onCustom(customChecks.map((row) => (row.id === item.id ? { ...row, done: checked } : row)))
                }
              />
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#F2F0ED] text-[#181614]">
                <UserRound className="h-4 w-4" aria-hidden />
              </span>
              <label className="block min-w-0 flex-1 text-sm font-bold" htmlFor={`custom-${item.id}`}>
                {lang === 'th' ? 'รายการส่วนตัว' : 'Personal item'}
                <input
                  id={`custom-${item.id}`}
                  value={item.label}
                  placeholder={lang === 'th' ? 'เช่น เตรียมปลั๊กไฟ' : 'Example: pack a plug adapter'}
                  onChange={(event) => {
                    const label = event.target.value.slice(0, 160)
                    onCustom(customChecks.map((row) => (row.id === item.id ? { ...row, label } : row)))
                  }}
                  className="mt-1 min-h-11 w-full rounded-2xl border border-[#E4E1DC] bg-[#ffffff] px-3 text-base font-normal"
                />
              </label>
            </div>
            <button
              type="button"
              onClick={() => onCustom(customChecks.filter((row) => row.id !== item.id))}
              className="mt-2 inline-flex min-h-11 items-center rounded-full bg-[#F2F0ED] px-3 text-sm font-bold text-[#181614]"
            >
              {lang === 'th' ? `ลบรายการส่วนตัว ${index + 1}` : `Delete personal item ${index + 1}`}
            </button>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={customChecks.length >= MAX_CUSTOM}
          onClick={() => onCustom([...customChecks, { id: planId(), label: '', done: false }])}
          className="inline-flex min-h-11 items-center rounded-full bg-[#F7C52E] px-4 font-bold text-[#181614] disabled:opacity-50"
        >
          {lang === 'th' ? 'เพิ่มรายการส่วนตัว' : 'Add a personal item'}
        </button>
        <button
          type="button"
          onClick={onClearRequest}
          className="inline-flex min-h-11 items-center rounded-full bg-[#F2F0ED] px-4 font-bold text-[#181614]"
        >
          {lang === 'th' ? 'ล้างเครื่องหมายทั้งหมด' : 'Clear all marks'}
        </button>
      </div>
    </fieldset>
  )
}

function CheckRow({
  icon: Icon,
  checked,
  label,
  onChange,
}: {
  icon: LucideIcon
  checked: boolean
  label: string
  onChange: (checked: boolean) => void
}) {
  return (
    <label
      className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl bg-[#F7F6F4] px-3 py-3 text-sm leading-6 transition active:scale-[0.99] ${
        checked ? 'shadow-[inset_3px_0_0_#181614]' : ''
      }`}
    >
      <CheckBox checked={checked} label={label} onChange={onChange} />
      <span
        className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition duration-200 ${
          checked ? 'scale-105 bg-[#181614] text-white' : 'bg-[#F2F0ED] text-[#181614]'
        }`}
      >
        <Icon className="h-4 w-4" aria-hidden />
      </span>
      <span className={checked ? 'text-[#181614]' : ''}>{label}</span>
    </label>
  )
}

function CheckBox({
  checked,
  label,
  onChange,
}: {
  checked: boolean
  label: string
  onChange: (checked: boolean) => void
}) {
  return (
    <span className="relative mt-0.5 grid h-7 w-7 shrink-0 place-items-center">
      <input
        type="checkbox"
        className="peer absolute inset-0 cursor-pointer opacity-0"
        checked={checked}
        aria-label={label}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="pointer-events-none grid h-7 w-7 place-items-center rounded-full border-2 border-[#181614] bg-white text-transparent transition duration-200 peer-checked:scale-105 peer-checked:bg-[#181614] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#181614] peer-focus-visible:ring-offset-2">
        <Check className="h-4 w-4" strokeWidth={3} />
      </span>
    </span>
  )
}
