import { useState } from 'react'

/** ถ้ารูปปกโหลดไม่ได้ ลองรูปถัดไปของทริปเดียวกัน จนหมดแล้วเหลือพื้นสีเข้ม */
export default function CoverFallback({ sources }: { sources: string[] }) {
  const [at, setAt] = useState(0)
  if (!sources[at]) return null
  return (
    <img
      key={sources[at]}
      src={sources[at]}
      alt=""
      onError={() => setAt((n) => n + 1)}
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
      loading="lazy"
      decoding="async"
    />
  )
}
