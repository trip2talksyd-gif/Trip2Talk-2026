import { useEffect, useState, type ComponentType } from 'react'

type Props = {
  latitude: number | null
  longitude: number | null
  onChange: (lat: number, lng: number) => void
  className?: string
}

export default function SpotLocationPicker(props: Props) {
  const [MapCanvas, setMapCanvas] = useState<ComponentType<Props> | null>(null)

  useEffect(() => {
    let active = true
    // Leaflet reads `window` while its module loads, so prerender must not import it.
    void import('./SpotLocationPickerCanvas').then((mod) => {
      if (active) setMapCanvas(() => mod.default)
    })
    return () => {
      active = false
    }
  }, [])

  if (!MapCanvas) {
    return <div className={`h-56 rounded-xl bg-teal-900/40 ${props.className ?? ''}`} />
  }

  return <MapCanvas {...props} />
}
