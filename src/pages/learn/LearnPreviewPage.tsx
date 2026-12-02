import { useOutletContext } from 'react-router-dom'
import type { LearnOutletContext } from '../../components/learn/LearnLayout'
import TripPreviewPanel from '../../components/learn/TripPreviewPanel'

export default function LearnPreviewPage() {
  const { lang } = useOutletContext<LearnOutletContext>()

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-3xl font-bold leading-tight">
        {lang === 'th' ? 'ลองเลื่อนดูทริป' : 'Slide to picture a trip'}
      </h1>
      <TripPreviewPanel lang={lang} />
    </div>
  )
}
