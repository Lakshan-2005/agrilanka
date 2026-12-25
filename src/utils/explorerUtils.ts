import type {
  Crop,
  CropCategory,
  CropSubCategory,
} from '../types/crop'

import type {
  Province,
  District,
} from '../types/api'

import type { Season } from '../types/season'

import type { Dataset } from '../types/explorer'

import {
  getSeasonType,
  getSeasonStatus,
} from './seasonUtils'

interface ExplorerData {
  crops: Crop[]
  categories: CropCategory[]
  subCategories: CropSubCategory[]
  provinces: Province[]
  districts: District[]
  seasons: Season[]
}

export function createDatasets({
  crops,
  categories,
  subCategories,
  provinces,
  districts,
  seasons,
}: ExplorerData): Dataset[] {
  return [
    {
      id: 'crops',
      name: 'Crops',
      description: 'Agricultural crop records',
      endpoint: '/crop-details/crops',

      columns: [
        { key: 'code', label: 'Crop Code' },
        { key: 'name', label: 'Crop Name' },
        { key: 'scientificName', label: 'Scientific Name' },
        { key: 'category', label: 'Category' },
        { key: 'type', label: 'Crop Type' },
        { key: 'temperature', label: 'Temperature' },
        { key: 'rainfall', label: 'Rainfall' },
      ],

      rows: crops.map((crop) => ({
        id: crop.id,
        code: crop.cropId,
        name: crop.description,
        scientificName: crop.scientificName ?? null,

        category:
          crop.cropSubCategoryDTO
            ?.cropCategoryDTO
            ?.description ?? null,

        type: crop.cropType ?? null,
        temperature: crop.optimumTemperature ?? null,
        rainfall: crop.annualRainfall ?? null,
      })),
    },

    {
      id: 'categories',
      name: 'Categories',
      description: 'Agricultural crop classifications',
      endpoint: '/crop-details/crop-categories',

      columns: [
        { key: 'id', label: 'ID' },
        { key: 'code', label: 'Category Code' },
        { key: 'name', label: 'Category Name' },
      ],

      rows: categories.map((category) => ({
        id: category.id,
        code: category.categoryId,
        name: category.description,
      })),
    },

    {
      id: 'subCategories',
      name: 'Subcategories',
      description: 'Detailed crop classifications',
      endpoint: '/crop-details/crop-sub-categories',

      columns: [
        { key: 'id', label: 'ID' },
        { key: 'code', label: 'Subcategory Code' },
        { key: 'name', label: 'Subcategory Name' },
        { key: 'category', label: 'Parent Category' },
      ],

      rows: subCategories.map((item) => ({
        id: item.id,
        code: item.subCategoryId,
        name: item.description,
        category:
          item.cropCategoryDTO?.description ?? null,
      })),
    },

    {
      id: 'provinces',
      name: 'Provinces',
      description: 'Sri Lankan administrative provinces',
      endpoint: '/admin-divisions/provinces',

      columns: [
        { key: 'id', label: 'ID' },
        { key: 'code', label: 'Province Code' },
        { key: 'name', label: 'Province Name' },
      ],

      rows: provinces.map((province) => ({
        id: province.id,
        code: province.code,
        name: province.name,
      })),
    },

    {
      id: 'districts',
      name: 'Districts',
      description: 'Sri Lankan administrative districts',
      endpoint: '/admin-divisions/districts',

      columns: [
        { key: 'id', label: 'ID' },
        { key: 'code', label: 'District Code' },
        { key: 'name', label: 'District Name' },
        { key: 'province', label: 'Province' },
      ],

      rows: districts.map((district) => ({
        id: district.id,
        code: district.code,
        name: district.name,
        province: district.provinceDTO?.name ?? null,
      })),
    },

    {
      id: 'seasons',
      name: 'Seasons',
      description: 'Agricultural cultivation periods',
      endpoint: '/geo-data/agriculture-seasons/all-seasons',

      columns: [
        { key: 'code', label: 'Season Code' },
        { key: 'name', label: 'Season Name' },
        { key: 'year', label: 'Year' },
        { key: 'type', label: 'Season Type' },
        { key: 'startDate', label: 'Start Date' },
        { key: 'endDate', label: 'End Date' },
        { key: 'status', label: 'Status' },
      ],

      rows: seasons.map((season) => ({
        id: season.id,
        code: season.code,
        name: season.seasonName,
        year: season.year,
        type: getSeasonType(season),
        startDate: season.startDate.slice(0, 10),
        endDate: season.endDate.slice(0, 10),
        status: getSeasonStatus(season),
      })),
    },
  ]
}