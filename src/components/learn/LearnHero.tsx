import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { LearnLang } from '../../content/travelLearn'
import { publicStorageObjectUrl } from '../../lib/storageImage'

/** ภาพจริงของพี่แสน เรียงตามเวลาของวัน ปรับ position ถ้าอยากขยับจุดเด่นของภาพ */
const LIGHT = [
  {
    minutes: 10 * 60,
    src: publicStorageObjectUrl('trip-photos', 'Photos/New Zealand/Cover/470182542_10234872686868355_880215646511301034_n.jpg'),
    position: '18% 50%',
    th: 'เกาะใต้ นิวซีแลนด์',
    en: 'South Island, New Zealand',
  },
  {
    minutes: 18 * 60 + 30,
    src: publicStorageObjectUrl('trip-photos', 'Photos/Uluru/547924359_10238390218044436_667958779867691823_n.jpg'),
    position: '58% 50%',
    th: 'Field of Light, Uluru',
    en: 'Field of Light, Uluru',
  },
  {
    minutes: 21 * 60 + 30,
    src: '/home/cradle-aurora-boatshed.jpg',
    position: '58% 50%',
    th: 'Cradle Mountain, Tasmania',
    en: 'Cradle Mountain, Tasmania',
  },
  {
    minutes: 23 * 60 + 30,
    src: '/home/uluru-milky-way.jpg',
    position: '50% 50%',
    th: 'Uluru, Northern Territory',
    en: 'Uluru, Northern Territory',
  },
] as const

const MAX = (LIGHT.length - 1) * 100
const ease = (x: number) => x * x * (3 - 2 * x)

function clock(value: number): string {
  const v = value / 100
  const from = Math.min(LIGHT.length - 2, Math.floor(v))
  const total = Math.round((LIGHT[from].minutes + (LIGHT[from + 1].minutes - LIGHT[from].minutes) * (v - from)) / 10) * 10
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

function layerOpacity(index: number, value: number): number {
  const v = value / 100
  const from = Math.min(LIGHT.length - 2, Math.floor(v))
  if (index <= from) return 1
  if (index > from + 1) return 0
  return Math.max(0, Math.min(1, (v - from - 0.25) / 0.5))
}

export default function LearnHero({ lang }: { lang: LearnLang }) {
  const [value, setValue] = useState(0)
  const [loadAll, setLoadAll] = useState(false)
  const frame = useRef(0)
  const stop = () => cancelAnimationFrame(frame.current)

  // เล่นเองหนึ่งรอบ แล้วให้ลากต่อ (ไม่เล่นเมื่อเครื่องตั้งลดการเคลื่อนไหว)
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = performance.now() + 2200
    const steps = LIGHT.length - 1
    const tick = (now: number) => {
      const s = Math.max(0, (now - start) / 2600)
      const i = Math.min(steps - 1, Math.floor(s))
      setValue(s >= steps ? MAX : (i + ease(Math.min(1, (s - i) * 1.5))) * 100)
      if (s < steps) frame.current = requestAnimationFrame(tick)
    }
    const timer = window.setTimeout(() => {
      setLoadAll(true)
      if (!calm) frame.current = requestAnimationFrame(tick)
    }, 600)
    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(frame.current)
    }
  }, [])

  const current = LIGHT[Math.round(value / 100)]
  const place = lang === 'th' ? current.th : current.en

  return (
    <section className="relative flex min-h-[calc(100dvh-60px-env(safe-area-inset-top))] flex-col justify-end overflow-hidden bg-[#181614] text-white">
      {LIGHT.map((item, index) =>
        index === 0 || loadAll ? (
          <img
            key={item.src}
            src={item.src}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: item.position, opacity: layerOpacity(index, value) }}
            decoding="async"
            fetchPriority={index === 0 ? 'high' : 'low'}
          />
        ) : null,
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#120e0a]/90 via-[#120e0a]/45 via-35% to-transparent to-75%" />
      <div className="learn-rise relative z-10 mx-auto w-full max-w-5xl px-6 pb-28 pt-24 lg:pb-12">
        <h1 className="text-[2.375rem] leading-[1.35] md:text-6xl md:leading-[1.25]">
          {lang === 'th' ? (
            <>
              วางแผนเที่ยวเอง
              <br />
              แล้วให้ที่บ้านดู
            </>
          ) : (
            <>
              Plan the trip,
              <br />
              then show it at home
            </>
          )}
        </h1>
        <div className="mt-4 max-w-md">
          <p className="flex items-baseline justify-between gap-4 text-[1.0625rem]">
            <span>{place}</span>
            <span className="text-[1.375rem] font-medium tabular-nums">{clock(value)}</span>
          </p>
          <input
            type="range"
            min={0}
            max={MAX}
            value={value}
            onPointerDown={stop}
            onKeyDown={stop}
            onChange={(event) => {
              stop()
              setLoadAll(true)
              setValue(Number(event.target.value))
            }}
            aria-label={lang === 'th' ? 'เลื่อนดูแสงตามเวลา' : 'Slide through the light of the day'}
            aria-valuetext={`${clock(value)} ${place}`}
            className="learn-hair"
          />
        </div>
        <div className="mt-1 flex max-w-md flex-wrap gap-x-6 gap-y-1">
          <Link
            to="/learn/plan"
            className="inline-flex min-h-[54px] flex-1 items-center justify-center whitespace-nowrap rounded-full bg-[#F7C52E] px-7 text-[1.1875rem] font-semibold text-[#181614] transition-transform active:scale-[0.97]"
          >
            {lang === 'th' ? 'เริ่มวางแผน' : 'Start planning'}
          </Link>
          <Link to="/learn/preview" className="inline-flex min-h-[54px] items-center text-[1.0625rem] font-medium underline underline-offset-4">
            {lang === 'th' ? 'ลองเลื่อนดูทริป' : 'Picture a trip'}
          </Link>
        </div>
      </div>
    </section>
  )
}
