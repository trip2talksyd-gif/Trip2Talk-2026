import type { PhotoSpotDetail } from './photoSpotsApi'

export function photoIdentityKeys(spot: PhotoSpotDetail, imageUrl: string): string[] {
  const keys = [`id:${spot.id}`]
  const photoId = spot.photo_id?.trim()
  if (photoId) keys.push(`photo:${photoId}`)
  const src = imageUrl.trim().split('?')[0]
  if (src) keys.push(`url:${src}`)
  return keys
}

export function hasUsedPhoto(spot: PhotoSpotDetail, imageUrl: string, used: Set<string>): boolean {
  return photoIdentityKeys(spot, imageUrl).some((key) => used.has(key))
}

export function markUsedPhoto(spot: PhotoSpotDetail, imageUrl: string, used: Set<string>): void {
  photoIdentityKeys(spot, imageUrl).forEach((key) => used.add(key))
}

export function takeUnusedPhoto(
  spots: PhotoSpotDetail[],
  used: Set<string>,
  imageOf: (spot: PhotoSpotDetail) => string,
  predicate: (spot: PhotoSpotDetail) => boolean = () => true,
): PhotoSpotDetail | undefined {
  const spot = spots.find((item) => {
    const image = imageOf(item)
    return predicate(item) && image && !hasUsedPhoto(item, image, used)
  })
  if (!spot) return undefined
  markUsedPhoto(spot, imageOf(spot), used)
  return spot
}

export function claimPoster(spot: PhotoSpotDetail, imageUrl: string, used: Set<string>): string {
  if (!imageUrl || hasUsedPhoto(spot, imageUrl, used)) return ''
  markUsedPhoto(spot, imageUrl, used)
  return imageUrl
}
export function isEmbedVideo(url: string): boolean {
  return /youtube|youtu\.be|vimeo/i.test(url)
}
