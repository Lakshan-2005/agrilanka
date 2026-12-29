import { invalidateDatasets } from '../services/datasetCache'

import { useState, useEffect } from 'react'

import {
  getProvinces,
  getDistricts,
} from '../services/geographyService'

import type {
  Province,
  District,
} from '../types/api'

export function useGeography() {
  const [provinces, setProvinces] = useState<Province[]>([])
  const [districts, setDistricts] = useState<District[]>([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [requestVersion, setRequestVersion] = useState(0)

  useEffect(() => {
    let active = true

    async function loadGeography() {
      setLoading(true)
      setError(null)

      try {
        const [provinceData, districtData] = await Promise.all([
          getProvinces(),
          getDistricts(),
        ])

        if (active) {
          setProvinces(provinceData)
          setDistricts(districtData)
        }

      } catch (error) {
        if (active) {
          setError(
            'Unable to load geographical information. Please try again.'
          )

          console.error('Geography Error:', error)
        }

      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    void loadGeography()

    return () => {
      active = false
    }

  }, [requestVersion])

  function refresh() {
    invalidateDatasets('geography:')
    setRequestVersion((previous) => previous + 1)
  }

  return {
    provinces,
    districts,
    loading,
    error,
    refresh,
  }
}
