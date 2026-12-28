import type {
  Crop,
  CropCategory,
} from '../types/crop'

import type {
  Province,
  District,
} from '../types/api'

import type { Season } from '../types/season'
import type { Language } from '../types/settings'

import {
  getSeasonType,
  getSeasonStatus,
} from './seasonUtils'

import {
  localizeAnalyticsLabel,
} from '../i18n/analyticsLabels'

export const CHART_COLORS = [
  '#123D2B',
  '#4C956C',
  '#83B692',
  '#E7B75B',
  '#A4C639',
  '#76B5C5',
  '#B79AC8',
  '#D9896A',
  '#94A3B8',
]

export function getCropCategoryDistribution(
  crops: Crop[],
  categories: CropCategory[],
  language: Language = 'en'
) {
  const result = categories.map((category) => ({
    name: category.description,

    value: crops.filter(
      (crop) =>
        crop.cropSubCategoryDTO?.cropCategoryDTO?.id ===
        category.id
    ).length,
  }))

  const knownIds = new Set(
    categories.map((category) => category.id)
  )

  const uncategorized = crops.filter((crop) => {
    const id =
      crop.cropSubCategoryDTO?.cropCategoryDTO?.id

    return id === undefined || !knownIds.has(id)
  }).length

  if (uncategorized > 0) {
    result.push({
      name: localizeAnalyticsLabel(
        'Uncategorized',
        language
      ),
      value: uncategorized,
    })
  }

  return result.sort((a, b) => b.value - a.value)
}

export function getCropTypeDistribution(
  crops: Crop[],
  language: Language = 'en'
) {
  const counts = new Map<string, number>()

  crops.forEach((crop) => {
    const type =
      crop.cropType ||
      localizeAnalyticsLabel('Unknown', language)

    counts.set(
      type,
      (counts.get(type) ?? 0) + 1
    )
  })

  return Array.from(counts.entries())
    .map(([name, value]) => ({
      name,
      value,
    }))
    .sort((a, b) => b.value - a.value)
}

export function getProvinceDistribution(
  provinces: Province[],
  districts: District[]
) {
  return provinces
    .map((province) => ({
      name: province.name,

      value: districts.filter(
        (district) =>
          district.provinceDTO?.id === province.id
      ).length,
    }))
    .sort((a, b) => b.value - a.value)
}

export function getSeasonDistribution(
  seasons: Season[]
) {
  return [
    {
      name: 'Maha',
      value: seasons.filter(
        (season) =>
          getSeasonType(season) === 'Maha'
      ).length,
    },
    {
      name: 'Yala',
      value: seasons.filter(
        (season) =>
          getSeasonType(season) === 'Yala'
      ).length,
    },
    {
      name: 'Other',
      value: seasons.filter(
        (season) =>
          getSeasonType(season) === 'Other'
      ).length,
    },
  ].filter((item) => item.value > 0)
}

export function getSeasonStatusDistribution(
  seasons: Season[]
) {
  return [
    {
      name: 'Completed',
      value: seasons.filter(
        (season) =>
          getSeasonStatus(season) === 'Completed'
      ).length,
    },
    {
      name: 'Active',
      value: seasons.filter(
        (season) =>
          getSeasonStatus(season) === 'Active'
      ).length,
    },
    {
      name: 'Upcoming',
      value: seasons.filter(
        (season) =>
          getSeasonStatus(season) === 'Upcoming'
      ).length,
    },
  ]
}

export function getAnnualSeasonDistribution(
  seasons: Season[]
) {
  const years = [
    ...new Set(
      seasons.map((season) => season.year)
    ),
  ].sort((a, b) => a - b)

  return years.map((year) => ({
    year: String(year),

    Maha: seasons.filter(
      (season) =>
        season.year === year &&
        getSeasonType(season) === 'Maha'
    ).length,

    Yala: seasons.filter(
      (season) =>
        season.year === year &&
        getSeasonType(season) === 'Yala'
    ).length,
  }))
}

export function getCropDataCompleteness(
  crops: Crop[],
  language: Language = 'en'
) {
  const fields: {
    name: string
    key: keyof Crop
  }[] = [
    {
      name: 'Scientific Name',
      key: 'scientificName',
    },
    {
      name: 'Temperature',
      key: 'optimumTemperature',
    },
    {
      name: 'Rainfall',
      key: 'annualRainfall',
    },
    {
      name: 'Altitude',
      key: 'altitude',
    },
    {
      name: 'Soil Type',
      key: 'soilTypeDTO',
    },
    {
      name: 'Harvesting',
      key: 'harvesting',
    },
    {
      name: 'Soil pH',
      key: 'soilPhRange',
    },
    {
      name: 'Cultivation Areas',
      key: 'suitableCultivationAreas',
    },
  ]

  return fields.map((field) => {
    const available = crops.filter((crop) => {
      const value = crop[field.key]

      if (field.key === 'soilTypeDTO') {
        return Boolean(
          crop.soilTypeDTO?.description?.trim()
        )
      }

      return (
        value !== undefined &&
        value !== null &&
        (
          typeof value !== 'string' ||
          value.trim() !== ''
        )
      )
    }).length

    return {
      name: localizeAnalyticsLabel(
        field.name,
        language
      ),

      available,

      missing: crops.length - available,

      percentage: crops.length
        ? Math.round(
            (available / crops.length) * 100
          )
        : 0,
    }
  })
}