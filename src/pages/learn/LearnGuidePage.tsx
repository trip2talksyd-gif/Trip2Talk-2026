import { Link, Navigate, useOutletContext, useParams } from 'react-router-dom'
import type { LearnOutletContext } from '../../components/learn/LearnLayout'
import { GUIDE_ICONS, LearnIcon } from '../../components/learn/learnIcons'
import { GUIDE_GALLERY, GUIDE_PLACE_SLUG, LEARN_GUIDES, learnText } from '../../content/travelLearn'
import { LearnReviewNotes } from '../../components/learn/LearnNote'
import LearnSources from '../../components/learn/LearnSources'
import { NzCaseCards } from '../../components/learn/NzEntryVisuals'
import LearnPolaroidBanner from '../../components/learn/LearnPolaroidBanner'
import LearnVideoList from '../../components/learn/LearnVideoList'
import { isAustraliaSpot, isNewZealandSpot, LearnSpotSlider } from '../../components/learn/LearnSpotSlider'
import { spotImage } from '../../components/learn/SpotCover'
import { claimPoster, hasUsedPhoto, markUsedPhoto, takeUnusedPhoto } from '../../lib/learnPhotos'
import type { PhotoSpotDetail } from '../../lib/photoSpotsApi'
import { usePhotoSpots } from './usePhotoSpots'

function imageOf(spot: PhotoSpotDetail): string {
  return spotImage(spot)
}

export default function LearnGuidePage() {
  const { lang } = useOutletContext<LearnOutletContext>()
  const { slug } = useParams()
  const { spots } = usePhotoSpots()
  const guide = LEARN_GUIDES.find((item) => item.slug === slug)
  if (!guide) return <Navigate to="/learn/guides" replace />
  const slugs = GUIDE_GALLERY[guide.slug] ?? (GUIDE_PLACE_SLUG[guide.slug] ? [GUIDE_PLACE_SLUG[guide.slug]] : [])
  const used = new Set<string>()
  const gallery = slugs
    .map((item) => spots.find((spot) => spot.slug === item))
    .filter((spot): spot is PhotoSpotDetail => {
      if (!spot || !imageOf(spot)) return false
      if (guide.slug === 'australia-visitor-visa-thai-passport' && !isAustraliaSpot(spot)) return false
      if (guide.slug === 'nz-entry' && !isNewZealandSpot(spot)) return false
      if (hasUsedPhoto(spot, imageOf(spot), used)) return false
      markUsedPhoto(spot, imageOf(spot), used)
      return true
    })
  const rankedVideos = [
    ...spots.filter((spot) => spot.video_url?.trim() && gallery.some((item) => item.id === spot.id)),
    ...spots.filter((spot) => {
      if (!spot.video_url?.trim()) return false
      if (guide.slug === 'australia-visitor-visa-thai-passport') return isAustraliaSpot(spot)
      if (guide.slug === 'nz-entry') return isNewZealandSpot(spot)
      return true
    }),
  ].filter((spot, index, list) => list.findIndex((item) => item.id === spot.id) === index)
  const videoItems = rankedVideos.slice(0, 2).map((spot) => ({ spot, poster: claimPoster(spot, imageOf(spot), used) }))
  const bannerPhotos = Array.from({ length: 3 }, () => takeUnusedPhoto(spots, used, imageOf)).filter(
    (spot): spot is PhotoSpotDetail => Boolean(spot),
  )

  return (
    <article>
      <Link to="/learn/guides" className="text-sm font-semibold text-[#31594d]">
        {lang === 'th' ? 'กลับไปคู่มือทั้งหมด' : 'All guides'}
      </Link>
      <p className="mt-4 flex items-center gap-2 text-xs font-bold text-[#507064]">
        <LearnIcon icon={GUIDE_ICONS[guide.slug]} />
        {guide.order}
      </p>
      <h1 className="mt-1 text-3xl font-bold">{learnText(guide.title, lang)}</h1>
      <p className="mt-2 text-[#656e66]">{learnText(guide.summary, lang)}</p>
      <div className="mt-4">
        <LearnSpotSlider spots={gallery} lang={lang} />
      </div>
      {guide.slug === 'nz-entry' ? (
        <p className="mt-4 text-sm leading-6">
          <Link to="/learn/guides/australia-visitor-visa-thai-passport" className="font-semibold text-[#31594d] underline">
            {lang === 'th' ? 'วีซ่าท่องเที่ยวออสเตรเลียเป็นอีกคู่มือ' : 'The Australian visitor visa is a different guide'}
          </Link>
        </p>
      ) : null}
      {guide.slug === 'australia-visitor-visa-thai-passport' ? (
        <p className="mt-4 text-sm leading-6">
          <Link to="/learn/guides/nz-entry" className="font-semibold text-[#31594d] underline">
            {lang === 'th' ? 'การเข้านิวซีแลนด์เป็นอีกคู่มือ' : 'Entering New Zealand is a different guide'}
          </Link>
        </p>
      ) : null}
      {guide.slug === 'nz-entry' ? (
        <>
          <section className="mt-4 rounded-2xl bg-white p-4">
            <h2 className="text-lg font-bold">{learnText(guide.steps[0].title, lang)}</h2>
            <p className="mt-2 text-sm leading-6 text-[#3d4a43]">{learnText(guide.steps[0].body, lang)}</p>
          </section>
          <NzCaseCards cases={guide.steps.slice(1, 5)} lang={lang} />
          <section className="mt-4 rounded-2xl bg-[#f2eee5] p-4">
            <h2 className="text-lg font-bold">{learnText(guide.steps[5].title, lang)}</h2>
            <p className="mt-2 text-sm leading-6 text-[#3d4a43]">{learnText(guide.steps[5].body, lang)}</p>
          </section>
        </>
      ) : (
        <ol className="mt-6 space-y-4">
          {guide.steps.map((step, index) => (
            <li key={step.title.th} className="rounded-2xl bg-white p-4">
              <h2 className="text-lg font-bold">
                {index + 1}. {learnText(step.title, lang)}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#3d4a43]">{learnText(step.body, lang)}</p>
            </li>
          ))}
        </ol>
      )}
      <LearnSources ids={guide.sourceIds} lang={lang} />
      <div className="mt-6">
        <LearnReviewNotes lang={lang} />
      </div>
      <div className="mt-8 space-y-8">
        <LearnVideoList items={videoItems} lang={lang} />
        <LearnPolaroidBanner spots={bannerPhotos} lang={lang} />
      </div>
    </article>
  )
}
