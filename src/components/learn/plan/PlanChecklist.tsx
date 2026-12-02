import type { LearnLang } from '../../../content/travelLearn'
import { PLAN_ITEMS, learnText } from '../../../content/travelLearn'
import { planId, type PlanCustomCheck } from '../../../lib/learnPlan'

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
  return (
    <fieldset className="mt-6 space-y-3">
      <legend className="text-sm font-bold">{lang === 'th' ? 'เช็กลิสต์เตรียมตัว' : 'Prep checklist'}</legend>
      <p className="text-sm font-semibold text-[#31594d]">
        {lang === 'th' ? `${done} จาก ${total} ข้อ` : `${done} of ${total}`}
      </p>
      {PLAN_ITEMS.map((item) => (
        <label key={item.id} className="flex min-h-11 items-start gap-3 rounded-2xl bg-white px-3 py-3 text-sm leading-6">
          <input
            type="checkbox"
            className="mt-1 h-5 w-5"
            checked={Boolean(checks[item.id])}
            onChange={(event) => onChecks({ ...checks, [item.id]: event.target.checked })}
          />
          <span>{learnText(item.label, lang)}</span>
        </label>
      ))}
      <ul className="space-y-3">
        {customChecks.map((item, index) => (
          <li key={item.id} className="rounded-2xl bg-white px-3 py-3">
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                className="mt-3 h-5 w-5"
                checked={item.done}
                aria-label={lang === 'th' ? `ทำแล้ว รายการส่วนตัว ${index + 1}` : `Done, personal item ${index + 1}`}
                onChange={(event) =>
                  onCustom(customChecks.map((row) => (row.id === item.id ? { ...row, done: event.target.checked } : row)))
                }
              />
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
                  className="mt-1 min-h-11 w-full rounded-2xl border border-[#e1ded5] bg-[#faf9f5] px-3 text-base font-normal"
                />
              </label>
            </div>
            <button
              type="button"
              onClick={() => onCustom(customChecks.filter((row) => row.id !== item.id))}
              className="mt-2 inline-flex min-h-11 items-center rounded-2xl bg-[#edf1eb] px-3 text-sm font-bold text-[#31594d]"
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
          className="inline-flex min-h-11 items-center rounded-2xl bg-[#f4b836] px-4 font-bold text-[#1c2a26] disabled:opacity-50"
        >
          {lang === 'th' ? 'เพิ่มรายการส่วนตัว' : 'Add a personal item'}
        </button>
        <button
          type="button"
          onClick={onClearRequest}
          className="inline-flex min-h-11 items-center rounded-2xl bg-[#edf1eb] px-4 font-bold text-[#31594d]"
        >
          {lang === 'th' ? 'ล้างเครื่องหมายทั้งหมด' : 'Clear all marks'}
        </button>
      </div>
    </fieldset>
  )
}
