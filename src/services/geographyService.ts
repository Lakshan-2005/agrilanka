import { loadDataset } from './datasetCache'

import { apiGet } from './apiClient'
import type { Province, District } from '../types/api'

async function fetchProvinces(): Promise<Province[]> {
  const response = await apiGet<Province>(
    '/admin-divisions/provinces'
  )

  return response.payloadDto.map((province) => ({
    ...province,
    name: province.name.trim(),
  }))
}

async function fetchDistricts(): Promise<District[]> {
  const firstPage = await apiGet<District>(
    '/admin-divisions/districts?page=0&size=50'
  )

  const districts = [...firstPage.payloadDto]

  for (let page = 1; page < firstPage.totalPages; page++) {
    const response = await apiGet<District>(
      `/admin-divisions/districts?page=${page}&size=50`
    )

    districts.push(...response.payloadDto)
  }

  if (
    districts.length !== firstPage.totalElements ||
    new Set(districts.map((district) => district.id)).size !== districts.length
  ) {
    throw new Error('Incomplete or duplicate district records')
  }

  return districts.map((district) => ({
    ...district,
    name: district.name.trim(),
    provinceDTO: {
      ...district.provinceDTO,
      name: district.provinceDTO.name.trim(),
    },
  }))
}

export function getProvinces(): Promise<Province[]> {
  return loadDataset('geography:provinces', fetchProvinces)
}

export function getDistricts(): Promise<District[]> {
  return loadDataset('geography:districts', fetchDistricts)
}
