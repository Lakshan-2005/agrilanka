import { invalidateDatasets } from '../services/datasetCache'
import { useEffect, useState } from 'react'

import {
  getCrops,
  getCropCategories,
  getCropSubCategories,
} from '../services/cropService'

import type {
  Crop,
  CropCategory,
  CropSubCategory,
} from '../types/crop'

export default function useCrops() {
  const [crops, setCrops] = useState<Crop[]>([])

  const [categories, setCategories] =
    useState<CropCategory[]>([])

  const [subCategories, setSubCategories] =
    useState<CropSubCategory[]>([])

  const [loading, setLoading] = useState(true)

  const [error, setError] = useState<string | null>(null)

  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadData() {
      setLoading(true)
      setError(null)

      try {
        const [cropData, categoryData, subCategoryData] =
          await Promise.all([
            getCrops(controller.signal),
            getCropCategories(controller.signal),
            getCropSubCategories(controller.signal),
          ])

        if (controller.signal.aborted) return

        setCrops(cropData)
        setCategories(categoryData)
        setSubCategories(subCategoryData)
      } catch (err) {
        if (controller.signal.aborted) return

        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load agricultural data.'
        )
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    void loadData()

    return () => controller.abort()
  }, [refreshKey])

  function refresh() {
    invalidateDatasets('crops:')
    setRefreshKey((previous) => previous + 1)
  }

  return {
    crops,
    categories,
    subCategories,
    loading,
    error,
    refresh,
  }
}