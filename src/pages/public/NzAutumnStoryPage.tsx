import { useEffect, useState, useRef } from 'react'
import { supabase } from '../../lib/supabase'
import { FACEBOOK_MESSENGER_URL } from '../../data/contactChannels'
import {
  isNzAutumnRow,
  storyOffer,
  type StoryOffer,
  type StoryTourRow,
} from '../../lib/nzAutumnStory'

type Chapter = {
  id: string
  photo?: string
  video?: string
  objectPosition?: string
  label: string
  title: string
  lines: string[]
  solid?: boolean
  seats?: boolean
  cta?: boolean
}

function numOrNull(v: unknown): number | null {
  if (v == null || v === '') return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}

export default function NzAutumnStoryPage() {
  const [offer, setOffer] = useState<StoryOffer | null>(null)

  useEffect(() => {
    // Dev-only fixture: when ?preview=1, use hardcoded sample offer (no DB read)
    if (import.meta.env.DEV && new URLSearchParams(window.location.search).get('preview') === '1') {
      setOffer(
        storyOffer({
          trip_code: 'NZ-6D5N-APR',
          name_th: 'นิวซีแลนด์เกาะใต้ ฤดูใบไม้ร่วง 6 วัน 5 คืน',
          departure_date: '2027-04-05',
          price_aud: 2350,
          deposit_aud: 100,
          max_seats: 6,
          booked_seats: 1,
        }),
      )
      return
    }

    // Production path: read from DB
    let cancelled = false
    supabase
      .from('tours')
      .select('trip_code,name_en,name_th,departure_date,price_aud,deposit_aud,max_seats,booked_seats,status')
      .then(({ data, error: err }) => {
        if (cancelled) return
        if (err) return
        const row = ((data ?? []) as StoryTourRow[]).find(isNzAutumnRow)
        if (!row) {
          setOffer(
            storyOffer({
              name_th: 'NZ in Autumn',
              price_aud: null,
              deposit_aud: null,
              booked_seats: null,
              departure_date: null,
            }),
          )
          return
        }
        setOffer(
          storyOffer({
            ...row,
            price_aud: numOrNull(row.price_aud),
            deposit_aud: numOrNull(row.deposit_aud),
            max_seats: numOrNull(row.max_seats),
            booked_seats: numOrNull(row.booked_seats),
          }),
        )
      })
    return () => {
      cancelled = true
    }
  }, [])

  const o = offer
  const hasData = o && !o.priceMissing

  const chapters: Chapter[] = [
    {
      id: 'hero',
      photo: '/trips/nz-autumn/tekapo-church-autumn.jpg',
      objectPosition: 'center 40%',
      label: '01 / 05',
      title: 'NZ in Autumn',
      lines: [`5–10 เมษายน 2027 · ${o?.countdownLabel ?? 'กำลังโหลด'}`],
    },
    {
      id: 'route',
      photo: '/trips/nz-autumn/lindis-pass.jpg',
      objectPosition: 'center 45%',
      label: '02 / 05 · ROUTE',
      title: 'เส้นทาง',
      lines: ['Queenstown · Arrowtown · Te Anau · Milford Sound · Moeraki · Aoraki/Mt Cook · Tekapo · Pukaki · Lindis Pass · Glenorchy'],
    },
    {
      id: 'tekapo',
      photo: '/trips/nz-autumn/tekapo-church.jpg',
      objectPosition: 'center 50%',
      label: '03 / 05 · TEKAPO',
      title: 'Lake Tekapo',
      lines: ['ทะเลสาบสีฟ้าและโบสถ์หิน', 'จุดพักเล็กๆ ที่เงียบสงบ'],
    },
    {
      id: 'mtcook',
      photo: '/trips/nz-autumn/mt-cook-ridge.jpg',
      objectPosition: 'center 45%',
      label: '04 / 05 · MT COOK',
      title: 'Aoraki / Mt Cook',
      lines: ['ยอดเขาที่สูงที่สุด', 'ดูจากถนนหรือเดินเข้าไป'],
    },
    {
      id: 'included',
      solid: true,
      label: '05 / 05 · INCLUDED',
      title: 'รวมในทริป',
      lines: [
        'รถพร้อมคนขับ · ที่พัก · ช่างภาพ',
        'ไม่รวมตั๋ว · อาหาร · ประกัน',
      ],
    },
    ...(hasData
      ? [
          {
            id: 'price',
            solid: true,
            seats: true,
            label: 'PRICE',
            title: o.priceLabel,
            lines: [o.depositLabel, o.countdownLabel].filter(Boolean),
          } as Chapter,
        ]
      : []),
    {
      id: 'cta',
      solid: true,
      cta: true,
      label: 'CONTACT',
      title: 'สนใจ',
      lines: ['ทักอินบ็อกซ์เพจ Trip2Talk ได้เลย'],
    },
  ]

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        body { 
          font-family: 'Kanit', sans-serif; 
          overflow-x: hidden;
          margin: 0;
          padding: 0;
        }
        .story-scroll {
          scroll-snap-type: y mandatory;
          scroll-behavior: smooth;
          overflow-y: scroll;
          overflow-x: hidden;
          height: 100svh;
          width: 100vw;
        }
        .story-chapter {
          scroll-snap-align: start;
          scroll-snap-stop: always;
          overflow: hidden;
        }
        @media (prefers-reduced-motion: no-preference) {
          .ken-burns-hero {
            animation: kenBurnsHero 14s ease-out forwards;
          }
        }
        @keyframes kenBurnsHero {
          from { transform: scale(1); }
          to { transform: scale(1.08); }
        }
      `}</style>

      <div className="story-scroll">
        {chapters.map((ch, idx) => (
          <StoryChapter key={ch.id} chapter={ch} offer={o} index={idx} />
        ))}
      </div>

      <DotsNav chapters={chapters} />
    </>
  )
}

function StoryChapter({
  chapter,
  offer,
  index,
}: {
  chapter: Chapter
  offer: StoryOffer | null
  index: number
}) {
  const ref = useRef<HTMLElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !inView) {
          setInView(true)
          if (imgRef.current && chapter.id === 'hero') {
            imgRef.current.classList.add('ken-burns-hero')
          }
        }
      },
      { threshold: 0.5 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [inView, chapter.id])

  const bgColor = '#25211e'
  const cream = '#f6efe0'
  const gold = '#d9b46c'

  return (
    <section
      id={chapter.id}
      ref={ref}
      className="story-chapter relative flex w-full items-end"
      style={{
        backgroundColor: bgColor,
        minHeight: chapter.solid && chapter.id === 'included' ? 'auto' : '100svh',
        height: chapter.solid && chapter.id === 'included' ? 'auto' : '100svh',
      }}
    >
      {chapter.photo && (
        <img
          ref={imgRef}
          src={chapter.photo}
          alt=""
          loading={index === 0 ? 'eager' : 'lazy'}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: chapter.objectPosition ?? 'center' }}
        />
      )}

      {chapter.photo && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(to top, ${bgColor} 0%, rgba(37, 33, 30, 0.6) 35%, transparent 65%)`,
          }}
        />
      )}

      {chapter.solid && (
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${bgColor} 0%, #2a2623 100%)`,
          }}
        />
      )}

      <div
        className="relative z-10 w-full"
        style={{
          paddingLeft: chapter.solid && chapter.id === 'included' ? '24px' : 'max(1.25rem, env(safe-area-inset-left))',
          paddingRight: chapter.solid && chapter.id === 'included' ? '24px' : 'max(1.25rem, env(safe-area-inset-right))',
          paddingTop: chapter.solid && chapter.id === 'included' ? '12vh' : '1rem',
          paddingBottom: chapter.solid && chapter.id === 'included' ? '12vh' : chapter.solid ? 'max(3rem, env(safe-area-inset-bottom))' : 'max(4rem, env(safe-area-inset-bottom))',
        }}
      >
        <p
          className="mb-2 text-xs font-medium tracking-[0.15em] sm:text-[13px]"
          style={{ color: gold }}
        >
          {chapter.label}
        </p>

        <h1
          className="mb-3 font-bold leading-[1.3] tracking-tight"
          style={{
            fontSize: chapter.id === 'price' ? 'clamp(36px, 5vw, 80px)' : 'clamp(30px, 4.6vw, 64px)',
            color: cream,
            fontFamily: 'Kanit',
            fontWeight: 700,
            maxWidth: '20ch',
          }}
        >
          {chapter.title}
        </h1>

        {chapter.lines.filter(Boolean).map((line, i) => (
          <p
            key={i}
            className="text-[17px] leading-relaxed sm:text-[19px]"
            style={{ color: cream, marginTop: i > 0 ? '0.4rem' : 0, maxWidth: '40ch' }}
          >
            {line}
          </p>
        ))}

        {chapter.seats && offer?.seats && !offer.seatsMissing && (
          <div className="mt-5 flex gap-2" aria-label="ที่นั่ง">
            {offer.seats.map((free, i) => (
              <span
                key={i}
                className="inline-block h-5 w-5 rounded-full"
                style={{ backgroundColor: free ? gold : '#666' }}
                title={free ? 'ว่าง' : 'จองแล้ว'}
              />
            ))}
          </div>
        )}

        {chapter.cta && (
          <a
            href={FACEBOOK_MESSENGER_URL}
            className="mt-6 inline-block rounded-full px-7 py-3.5 text-base font-semibold transition-transform hover:scale-105"
            style={{ backgroundColor: gold, color: bgColor }}
          >
            ทักอินบ็อกซ์เพจ Trip2Talk
          </a>
        )}

        {chapter.solid && (
          <>
            <div
              className="absolute left-5 right-5 top-0 h-px sm:left-8 sm:right-8"
              style={{ backgroundColor: gold, opacity: 0.15 }}
            />
            <div
              className="absolute bottom-0 left-5 right-5 h-px sm:left-8 sm:right-8"
              style={{ backgroundColor: gold, opacity: 0.15 }}
            />
          </>
        )}
      </div>
    </section>
  )
}

function DotsNav({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const els = chapters.map((ch) => document.getElementById(ch.id)).filter(Boolean)
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = els.findIndex((el) => el === entry.target)
            if (idx !== -1) setActive(idx)
          }
        })
      },
      { threshold: 0.5 },
    )
    els.forEach((el) => el && obs.observe(el))
    return () => obs.disconnect()
  }, [chapters])

  return (
    <nav
      className="fixed top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-2.5 md:flex"
      aria-label="Chapters"
      style={{ right: '28px', paddingRight: 'env(safe-area-inset-right)' }}
    >
      {chapters.map((ch, i) => (
        <a
          key={ch.id}
          href={`#${ch.id}`}
          className="block h-2 w-2 rounded-full transition-all"
          style={{
            backgroundColor: i === active ? '#d9b46c' : 'rgba(246, 239, 224, 0.25)',
            transform: i === active ? 'scale(1.4)' : 'scale(1)',
          }}
          title={ch.title}
        />
      ))}
    </nav>
  )
}
