import type { LearnLang } from '../../../content/travelLearn'
import { planId, type PlanActivity } from '../../../lib/learnPlan'

const MAX_ACTIVITIES = 30

export default function PlanDays({
  lang,
  days,
  activities,
  onDays,
  onActivities,
}: {
  lang: LearnLang
  days: number
  activities: PlanActivity[][]
  onDays: (days: number) => void
  onActivities: (activities: PlanActivity[][]) => void
}) {
  function updateDay(index: number, next: PlanActivity[]) {
    const copy = activities.map((day) => day.slice())
    copy[index] = next
    onActivities(copy)
  }

  return (
    <div className="mt-6">
      <label className="block text-sm font-bold" htmlFor="plan-days">
        {lang === 'th' ? 'จำนวนวัน' : 'Number of days'}
      </label>
      <div className="mt-2 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onDays(days - 1)}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-2xl bg-[#edf1eb] text-lg font-bold text-[#31594d]"
          aria-label={lang === 'th' ? 'ลดจำนวนวัน' : 'Fewer days'}
        >
          −
        </button>
        <input
          id="plan-days"
          inputMode="numeric"
          value={String(days)}
          onChange={(event) => {
            const digits = event.target.value.replace(/\D/g, '').slice(0, 2)
            if (!digits) return
            onDays(Number(digits))
          }}
          className="min-h-11 w-20 rounded-2xl border border-[#e1ded5] bg-white px-3 text-center text-base"
        />
        <button
          type="button"
          onClick={() => onDays(days + 1)}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-2xl bg-[#edf1eb] text-lg font-bold text-[#31594d]"
          aria-label={lang === 'th' ? 'เพิ่มจำนวนวัน' : 'More days'}
        >
          +
        </button>
        <span className="text-sm text-[#656e66]">{lang === 'th' ? '1 ถึง 30 วัน' : '1 to 30 days'}</span>
      </div>

      <div className="mt-4 space-y-4">
        {Array.from({ length: days }, (_, index) => {
          const day = activities[index] ?? []
          const dayNumber = index + 1
          return (
            <fieldset key={dayNumber} className="rounded-3xl bg-white p-3">
              <legend className="px-1 text-sm font-bold">
                {lang === 'th' ? `วันที่ ${dayNumber}` : `Day ${dayNumber}`}
              </legend>
              {day.length === 0 ? (
                <p className="px-1 text-sm leading-6 text-[#656e66]">
                  {lang === 'th'
                    ? 'ยังไม่มีกิจกรรม ช่องว่างด้านล่างเป็นของคุณ ไม่ใช่ตารางที่จัดไว้ให้'
                    : 'No activities yet. The empty fields are yours, not a schedule made for you.'}
                </p>
              ) : null}
              <ul className="mt-2 space-y-3">
                {day.map((item, itemIndex) => (
                  <li key={item.id} className="grid gap-2 rounded-2xl bg-[#faf9f5] p-3">
                    <label className="text-sm font-bold" htmlFor={`time-${item.id}`}>
                      {lang === 'th' ? 'เวลา' : 'Time'}
                    </label>
                    <input
                      id={`time-${item.id}`}
                      value={item.time}
                      placeholder={lang === 'th' ? 'เช่น 09:00' : 'Example: 09:00'}
                      onChange={(event) => {
                        const time = event.target.value.slice(0, 16)
                        updateDay(index, day.map((row) => (row.id === item.id ? { ...row, time } : row)))
                      }}
                      className="min-h-11 rounded-2xl border border-[#e1ded5] bg-white px-3 text-base"
                    />
                    <label className="text-sm font-bold" htmlFor={`title-${item.id}`}>
                      {lang === 'th' ? 'กิจกรรมหรือสถานที่' : 'Activity or place'}
                    </label>
                    <input
                      id={`title-${item.id}`}
                      value={item.title}
                      placeholder={lang === 'th' ? 'เช่น เดินไปจุดชมวิว' : 'Example: walk to a lookout'}
                      onChange={(event) => {
                        const title = event.target.value.slice(0, 160)
                        updateDay(index, day.map((row) => (row.id === item.id ? { ...row, title } : row)))
                      }}
                      className="min-h-11 rounded-2xl border border-[#e1ded5] bg-white px-3 text-base"
                    />
                    <label className="text-sm font-bold" htmlFor={`note-${item.id}`}>
                      {lang === 'th' ? 'บันทึกสั้น ๆ' : 'Short note'}
                    </label>
                    <input
                      id={`note-${item.id}`}
                      value={item.note}
                      placeholder={lang === 'th' ? 'เช่น จุดนัดหรือสิ่งที่ต้องพก' : 'Example: a meeting point or what to bring'}
                      onChange={(event) => {
                        const note = event.target.value.slice(0, 500)
                        updateDay(index, day.map((row) => (row.id === item.id ? { ...row, note } : row)))
                      }}
                      className="min-h-11 rounded-2xl border border-[#e1ded5] bg-white px-3 text-base"
                    />
                    <button
                      type="button"
                      onClick={() => updateDay(index, day.filter((row) => row.id !== item.id))}
                      className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-[#edf1eb] px-3 text-sm font-bold text-[#31594d]"
                    >
                      {lang === 'th'
                        ? `ลบกิจกรรม วันที่ ${dayNumber} รายการ ${itemIndex + 1}`
                        : `Delete day ${dayNumber} activity ${itemIndex + 1}`}
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                disabled={day.length >= MAX_ACTIVITIES}
                onClick={() =>
                  updateDay(index, [...day, { id: planId(), time: '', title: '', note: '' }])
                }
                className="mt-3 inline-flex min-h-11 items-center rounded-2xl bg-[#f4b836] px-4 font-bold text-[#1c2a26] disabled:opacity-50"
              >
                {lang === 'th' ? `เพิ่มกิจกรรมของวันที่ ${dayNumber}` : `Add an activity on day ${dayNumber}`}
              </button>
            </fieldset>
          )
        })}
      </div>
    </div>
  )
}
