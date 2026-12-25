import { useGeography } from './useGeography'
import useCrops from './useCrops'
import useSeasons from './useSeasons'

export default function useAnalytics() {
  const geography = useGeography()
  const cropData = useCrops()
  const seasonData = useSeasons()

  const loading =
    geography.loading ||
    cropData.loading ||
    seasonData.loading

  const error =
    geography.error ||
    cropData.error ||
    seasonData.error

  function refresh() {
    geography.refresh()
    cropData.refresh()
    seasonData.refresh()
  }

  return {
    provinces: geography.provinces,
    districts: geography.districts,

    crops: cropData.crops,
    categories: cropData.categories,
    subCategories: cropData.subCategories,

    seasons: seasonData.seasons,

    loading,
    error,
    refresh,
  }
}