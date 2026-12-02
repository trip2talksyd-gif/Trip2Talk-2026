import { useEffect, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import type { LearnOutletContext } from '../../components/learn/LearnLayout'
import { LearnIcon, NAV_ICONS } from '../../components/learn/learnIcons'
import PlanBudget from '../../components/learn/plan/PlanBudget'
import PlanChecklist from '../../components/learn/plan/PlanChecklist'
import PlanDays from '../../components/learn/plan/PlanDays'
import PlanDialog from '../../components/learn/plan/PlanDialog'
import PlanPlaceStrip from '../../components/learn/plan/PlanPlaceStrip'
import TripPreviewPanel from '../../components/learn/TripPreviewPanel'
import { spotImage } from '../../components/learn/SpotCover'
import { PLAN_ITEMS } from '../../content/travelLearn'
import type { PhotoSpotDetail } from '../../lib/photoSpotsApi'
import {
  LEARN_PLAN_STORAGE_KEY,
  checklistTotal,
  checkedCount,
  emptyPlan,
  parsePlan,
  serializePlan,
  withDays,
  type LearnPlan,
} from '../../lib/learnPlan'
import { placeName, usePhotoSpots } from './usePhotoSpots'

function loadPlan(): { plan: LearnPlan; corrupt: boolean } {
  try {
    return parsePlan(localStorage.getItem(LEARN_PLAN_STORAGE_KEY))
  } catch {
    return { plan: emptyPlan(), corrupt: true }
  }
}

function directVideo(spot: PhotoSpotDetail | undefined): string {
  const video = spot?.video_url?.trim() ?? ''
  if (!video || /youtube|youtu\.be|vimeo/i.test(video)) return ''
  return video
}

export default function LearnPlanPage() {
  const { lang } = useOutletContext<LearnOutletContext>()
  const { spots, status } = usePhotoSpots()
  const initial = loadPlan()
  const [plan, setPlan] = useState<LearnPlan>(initial.plan)
  const [corrupt, setCorrupt] = useState(initial.corrupt)
  const [saveState, setSaveState] = useState<'saved' | 'error'>('saved')
  const [dialog, setDialog] = useState<'checks' | 'plan' | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem(LEARN_PLAN_STORAGE_KEY, serializePlan(plan))
      setSaveState('saved')
    } catch {
      setSaveState('error')
    }
  }, [plan])

  const place = spots.find((item) => item.slug === plan.placeSlug)
  const coverSrc = spotImage(place)
  const videoSrc = directVideo(place)
  const externalVideo = place?.video_url?.trim() && !videoSrc ? place.video_url.trim() : ''
  const builtInIds = PLAN_ITEMS.map((item) => item.id)
  const done = checkedCount(plan, builtInIds)
  const total = checklistTotal(plan, builtInIds)
  const missingSavedPlace = status === 'ready' && plan.placeSlug && !place

  function clearMarks() {
    setPlan((prev) => ({
      ...prev,
      checks: {},
      customChecks: prev.customChecks.map((item) => ({ ...item, done: false })),
    }))
    setDialog(null)
  }

  function clearPlan() {
    setPlan(emptyPlan())
    setCorrupt(false)
    setDialog(null)
  }

  return (
    <section className="pb-4">
      <h1 className="flex items-center gap-2 text-3xl font-bold">
        <LearnIcon icon={NAV_ICONS['/learn/plan']} />
        {lang === 'th' ? 'วางแผนเที่ยวเอง' : 'Plan the trip yourself'}
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-[#656e66]">
        {lang === 'th'
          ? 'แผ่นนี้ช่วยจัดแผนส่วนตัวก่อนเดินทาง เก็บในเบราว์เซอร์เครื่องนี้เท่านั้น และไม่ส่งข้อมูลไปเซิร์ฟเวอร์'
          : 'This sheet is your own plan before you travel. It stays in this browser only and is not sent to a server.'}
      </p>
      <p className="mt-2 text-sm font-semibold" role="status">
        {saveState === 'saved'
          ? lang === 'th'
            ? 'บันทึกในเครื่องนี้แล้ว'
            : 'Saved on this device'
          : lang === 'th'
            ? 'เบราว์เซอร์นี้บันทึกแผนไม่ได้ ข้อมูลจะหายเมื่อปิดหน้า'
            : 'This browser could not save the plan. It will clear when you leave.'}
      </p>
      {corrupt ? (
        <p className="mt-2 text-sm leading-6 text-[#775e3e]">
          {lang === 'th'
            ? 'แผนเดิมในเครื่องนี้อ่านไม่ได้ จึงเริ่มแผ่นใหม่'
            : 'The saved plan on this device could not be read, so a new sheet was started.'}
        </p>
      ) : null}

      <TripPreviewPanel lang={lang} />

      {place && coverSrc ? (
        <figure className="mt-4 overflow-hidden rounded-2xl bg-[#e7e4dc]">
          <img
            src={coverSrc}
            alt={`${placeName(place.title_en, place.title_th)}, ${placeName(place.location_en, place.location_th)}`}
            className="aspect-[16/9] w-full object-cover"
            decoding="async"
          />
        </figure>
      ) : null}

      <PlanPlaceStrip
        spots={spots}
        status={status}
        lang={lang}
        selectedSlug={plan.placeSlug}
        coverSrc={coverSrc}
        onSelect={(placeSlug) => setPlan((prev) => ({ ...prev, placeSlug }))}
      />

      <label className="mt-4 block text-sm font-bold" htmlFor="plan-place">
        {lang === 'th' ? 'จุดหมายที่เลือก' : 'Chosen place'}
      </label>
      <select
        id="plan-place"
        value={place ? plan.placeSlug : ''}
        onChange={(event) => {
          const placeSlug = event.target.value
          setPlan((prev) => ({ ...prev, placeSlug }))
        }}
        className="mt-1 min-h-11 w-full rounded-2xl border border-[#e1ded5] bg-white px-3 text-base"
      >
        <option value="">{lang === 'th' ? 'ยังไม่เลือก' : 'Not chosen yet'}</option>
        {spots.map((item) => (
          <option key={item.id} value={item.slug}>
            {placeName(item.title_en, item.title_th)}
          </option>
        ))}
      </select>
      {missingSavedPlace ? (
        <p className="mt-2 text-sm leading-6 text-[#775e3e]">
          {lang === 'th'
            ? 'จุดหมายที่บันทึกไว้ไม่อยู่ในคลังตอนนี้'
            : 'The saved place is not in the library right now.'}
        </p>
      ) : null}
      {place ? (
        <Link
          to={`/learn/places/${place.slug}`}
          className="mt-2 inline-flex min-h-11 items-center font-semibold text-[#31594d] underline"
        >
          {lang === 'th'
            ? `เปิดหน้า${placeName(place.title_en, place.title_th)}`
            : `Open ${placeName(place.title_en, place.title_th)}`}
        </Link>
      ) : null}

      {place && videoSrc ? (
        <div className="mt-4">
          <p className="mb-2 text-sm font-bold">
            {lang === 'th'
              ? `วิดีโอจากคลัง: ${placeName(place.title_en, place.title_th)}`
              : `Library video: ${placeName(place.title_en, place.title_th)}`}
          </p>
          <video
            key={videoSrc}
            className="aspect-video w-full rounded-2xl bg-black object-contain"
            controls
            playsInline
            preload="none"
            aria-label={placeName(place.title_en, place.title_th)}
          >
            <source src={videoSrc} />
          </video>
        </div>
      ) : null}
      {place && externalVideo ? (
        <a
          href={externalVideo}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex min-h-11 items-center font-semibold text-[#31594d] underline"
        >
          {lang === 'th' ? 'เปิดวิดีโอของจุดหมายนี้' : 'Open this place’s video'}
        </a>
      ) : null}

      <PlanDays
        lang={lang}
        days={plan.days}
        activities={plan.activities}
        onDays={(days) => setPlan((prev) => withDays(prev, days))}
        onActivities={(activities) => setPlan((prev) => ({ ...prev, activities }))}
      />
      <PlanChecklist
        lang={lang}
        checks={plan.checks}
        customChecks={plan.customChecks}
        done={done}
        total={total}
        onChecks={(checks) => setPlan((prev) => ({ ...prev, checks }))}
        onCustom={(customChecks) => setPlan((prev) => ({ ...prev, customChecks }))}
        onClearRequest={() => setDialog('checks')}
      />
      <PlanBudget
        lang={lang}
        currency={plan.currency}
        budget={plan.budget}
        onCurrency={(currency) => setPlan((prev) => ({ ...prev, currency }))}
        onBudget={(budget) => setPlan((prev) => ({ ...prev, budget }))}
      />

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setDialog('plan')}
          className="inline-flex min-h-11 items-center rounded-2xl bg-[#edf1eb] px-4 font-bold text-[#31594d]"
        >
          {lang === 'th' ? 'ล้างแผนนี้' : 'Clear this plan'}
        </button>
        <Link to="/learn/guides" className="inline-flex min-h-11 items-center rounded-2xl bg-[#edf1eb] px-4 font-bold text-[#31594d]">
          {lang === 'th' ? 'เปิดคู่มือ' : 'Open the guides'}
        </Link>
      </div>

      <PlanDialog
        open={dialog === 'checks'}
        title={lang === 'th' ? 'ล้างเครื่องหมายทั้งหมด' : 'Clear all marks'}
        body={
          lang === 'th'
            ? 'เครื่องหมายที่ติ๊กไว้จะถูกยกเลิก รายการส่วนตัวยังอยู่'
            : 'Ticked marks will be cleared. Personal items stay in the list.'
        }
        confirmLabel={lang === 'th' ? 'ล้างเครื่องหมาย' : 'Clear marks'}
        cancelLabel={lang === 'th' ? 'ยกเลิก' : 'Cancel'}
        onConfirm={clearMarks}
        onCancel={() => setDialog(null)}
      />
      <PlanDialog
        open={dialog === 'plan'}
        title={lang === 'th' ? 'ล้างแผนนี้' : 'Clear this plan'}
        body={
          lang === 'th'
            ? 'จุดหมาย จำนวนวัน กิจกรรม เช็กลิสต์ส่วนตัว และงบในเครื่องนี้จะถูกลบ'
            : 'The place, days, activities, personal checklist, and budget on this device will be deleted.'
        }
        confirmLabel={lang === 'th' ? 'ล้างแผน' : 'Clear plan'}
        cancelLabel={lang === 'th' ? 'ยกเลิก' : 'Cancel'}
        onConfirm={clearPlan}
        onCancel={() => setDialog(null)}
      />
    </section>
  )
}
