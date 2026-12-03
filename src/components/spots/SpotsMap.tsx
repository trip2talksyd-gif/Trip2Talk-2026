import { useEffect, useState, type ComponentType } from 'react'
import type { PhotoSpotDetail } from '../../lib/photoSpotsApi'

type Props = {
  spots: PhotoSpotDetail[]
  selectedId: string | null
  onSelect: (spot: PhotoSpotDetail) => void
  className?: string
}

export default function SpotsMap(props: Props) {
  const [MapCanvas, setMapCanvas] = useState<ComponentType<Props> | null>(null)

  useEffect(() => {
    let active = true
    // Leaflet reads `window` while its module loads, so prerender must not import it.
    void import('./SpotsMapCanvas').then((mod) => {
      if (active) setMapCanvas(() => mod.default)
    })
    return () => {
      active = false
    }
  }, [])

  if (!MapCanvas) {
    return (
      <div className={props.className}>
        <div className="h-full w-full rounded-[22px] bg-teal-soft" data-map-placeholder="" />
      </div>
    )
  }

  return <MapCanvas {...props} />
}
