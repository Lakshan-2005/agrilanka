import { invalidateDatasets } from '../services/datasetCache'
import { useEffect, useState } from 'react'
import { getSeasons } from '../services/seasonService'
import type { Season } from '../types/season'

export default function useSeasons() {
  const [seasons, setSeasons] = useState<Season[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadSeasons() {
      setLoading(true)
      setError(null)

      try {
        const data = await getSeasons(controller.signal)

        if (!controller.signal.aborted) {
          setSeasons(data)
        }
      } catch (err) {
        if (controller.signal.aborted) return

        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load agriculture seasons.'
        )
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    void loadSeasons()

    return () => controller.abort()
  }, [refreshKey])

  function refresh() {
    invalidateDatasets('seasons:')
    setRefreshKey((previous) => previous + 1)
  }

  return {
    seasons,
    loading,
    error,
    refresh,
  }
}