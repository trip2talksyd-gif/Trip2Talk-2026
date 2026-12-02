import { useEffect, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { fetchPhotoSpotByKey } from '../../lib/photoSpotsApi'

/** Old spot URLs open the same place page inside /learn. */
export default function LearnSpotAlias() {
  const { id, slug } = useParams()
  const key = slug ?? id ?? ''
  const [to, setTo] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    fetchPhotoSpotByKey(key)
      .then((row) => {
        if (!cancelled) setTo(row ? `/learn/places/${row.slug}` : '/learn/places')
      })
      .catch(() => {
        if (!cancelled) setTo('/learn/places')
      })
    return () => {
      cancelled = true
    }
  }, [key])

  if (!to) return null
  return <Navigate to={to} replace />
}
