import { useOutletContext } from 'react-router-dom'
import type { LearnOutletContext } from '../../components/learn/LearnLayout'
import GuidePhotoCard from '../../components/learn/GuidePhotoCard'
import LearnPolaroidBanner from '../../components/learn/LearnPolaroidBanner'
import { isAustraliaSpot, isNewZealandSpot } from '../../components/learn/LearnSpotSlider'
import LearnVideoList from '../../components/learn/LearnVideoList'
import { spotImage } from '../../components/learn/SpotCover'
import { GUIDE_PLACE_SLUG, LEARN_GUIDES } from '../../content/travelLearn'
import { claimPoster, hasUsedPhoto, markUsedPhoto, takeUnusedPhoto } from '../../lib/learnPhotos'
import type { PhotoSpotDetail } from '../../lib/photoSpotsApi'
import { usePhotoSpots } from './usePhotoSpots'

function imageOf(spot: PhotoSpotDetail): string {
  return spotImage(spot)
}

export default function LearnGuidesPage() {
  const { lang } = useOutletContext<LearnOutletContext>()
  const { spots } = usePhotoSpots()
  const used = new Set<string>()
  const cards = LEARN_GUIDES.map((guide) => {
    const preferred = spots.find((spot) => spot.slug === GUIDE_PLACE_SLUG[guide.slug])
    let chosen = preferred && imageOf(preferred) && !hasUsedPhoto(preferred, imageOf(preferred), used) ? preferred : undefined
    if (!chosen && guide.slug === 'australia-visitor-visa-thai-passport') chosen = takeUnusedPhoto(spots, used, imageOf, isAustraliaSpot)
    if (!chosen && guide.slug === 'nz-entry') chosen = takeUnusedPhoto(spots, used, imageOf, isNewZealandSpot)
    if (!chosen && guide.slug === 'city-transport') chosen = takeUnusedPhoto(spots, used, imageOf, isAustraliaSpot)
    if (chosen && !hasUsedPhoto(chosen, imageOf(chosen), used)) markUsedPhoto(chosen, imageOf(chosen), used)
    return { guide, spot: chosen }
  })
  const videoItems = spots
    .filter((spot) => spot.video_url?.trim())
    .slice(0, 2)
    .map((spot) => ({ spot, poster: claimPoster(spot, imageOf(spot), used) }))
  const bannerPhotos = Array.from({ length: 3 }, () => takeUnusedPhoto(spots, used, imageOf)).filter(
    (spot): spot is PhotoSpotDetail => Boolean(spot),
  )

  return (
    <section className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">{lang === 'th' ? 'คู่มือพื้นฐาน' : 'Basic guides'}</h1>
        <p className="mt-2 text-sm text-[#757a73]">
          {lang === 'th' ? 'เรื่องที่ควรวางก่อนจองตั๋วหรือที่พัก' : 'Settle these before you book a fare or a stay'}
        </p>
        <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {cards.map(({ guide, spot }) => (
            <li key={guide.slug}>
              <GuidePhotoCard guide={guide} lang={lang} spots={spots} spotOverride={spot ?? null} />
            </li>
          ))}
        </ul>
      </div>
      <LearnVideoList items={videoItems} lang={lang} />
      <LearnPolaroidBanner spots={bannerPhotos} lang={lang} />
    </section>
  )
}
