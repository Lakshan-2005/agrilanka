import { invalidateDatasets } from '../services/datasetCache'
import { useEffect, useState } from 'react'
import { getCropDetails } from '../services/cropService'
import type { Crop } from '../types/crop'

export default function useCropDetails(cropId: string) {
  const [crop, setCrop] = useState<Crop | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadCrop() {
      setLoading(true)
      setError(null)
      setCrop(null)

      try {
        if (!cropId) {
          throw new Error('Crop ID is missing.')
        }

        const data = await getCropDetails(
          cropId,
          controller.signal
        )

        if (!controller.signal.aborted) {
          setCrop(data)
        }
      } catch (err) {
        if (controller.signal.aborted) return

        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load crop details.'
        )
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    void loadCrop()

    return () => controller.abort()
  }, [cropId, refreshKey])

  function refresh() {
    invalidateDatasets(`crop-detail:${cropId}`)
    setRefreshKey((previous) => previous + 1)
  }

  return {
    crop,
    loading,
    error,
    refresh,
  }
}