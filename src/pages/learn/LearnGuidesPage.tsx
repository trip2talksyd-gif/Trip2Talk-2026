import { useOutletContext } from 'react-router-dom'
import type { LearnOutletContext } from '../../components/learn/LearnLayout'
import LearnGuideList from '../../components/learn/LearnGuideList'
import LearnMorePlaces from '../../components/learn/LearnMorePlaces'
import LearnVideoList from '../../components/learn/LearnVideoList'
import { spotImage } from '../../components/learn/SpotCover'
import { GUIDE_PLACE_SLUG, LEARN_GUIDES } from '../../content/travelLearn'
import { usePhotoSpots } from './usePhotoSpots'

export default function LearnGuidesPage() {
  const { lang } = useOutletContext<LearnOutletContext>()
  const { spots } = usePhotoSpots()
  const cover = GUIDE_PLACE_SLUG[LEARN_GUIDES[0].slug]
  const videoItems = spots
    .filter((spot) => spot.video_url?.trim())
    .slice(0, 2)
    .map((spot) => ({ spot, poster: spotImage(spot) }))
  const more = spots.filter((spot) => spotImage(spot) && spot.slug !== cover && !videoItems.some((item) => item.spot.id === spot.id))

  return (
    <div className="space-y-12">
      <section>
        <h1 className="text-4xl leading-snug">{lang === 'th' ? 'คู่มือ' : 'Guides'}</h1>
        <p className="mb-6 mt-1 text-[1.0625rem] text-[#57524B]">
          {lang === 'th' ? 'เรื่องที่ควรวางก่อนจองตั๋วหรือที่พัก' : 'Settle these before you book a fare or a stay'}
        </p>
        <LearnGuideList lang={lang} spots={spots} />
      </section>
      <LearnVideoList items={videoItems} lang={lang} />
      <LearnMorePlaces spots={more} lang={lang} />
    </div>
  )
}
