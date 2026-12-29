import { loadDataset } from './datasetCache'
import type {
  Crop,
  CropCategory,
  CropSubCategory,
} from '../types/crop'

interface PaginatedResponse<T> {
  payloadDto: T[]
  totalPages: number
  totalElements: number
  resultStatus: string
}

const BASE_URL = '/api/crop-details'

async function fetchAllPages<T>(
  endpoint: string,
  signal?: AbortSignal
): Promise<T[]> {
  const records: T[] = []
  let page = 0
  let totalPages: number

  do {
    const response = await fetch(
      `${BASE_URL}/${endpoint}?page=${page}&size=50`,
      { signal }
    )

    if (!response.ok) {
      throw new Error(
        `Unable to retrieve data (${response.status})`
      )
    }

    const data: PaginatedResponse<T> =
      await response.json()

    if (
      data.resultStatus !== 'SUCCESSFUL' ||
      !Array.isArray(data.payloadDto)
    ) {
      throw new Error('Invalid response from the DOA API')
    }

    records.push(...data.payloadDto)
    totalPages = data.totalPages
    page++
  } while (page < totalPages)

  return records
}

export function getCropCategories(signal?: AbortSignal) {
  return loadDataset(
    'crops:crop-categories',
    () => fetchAllPages<CropCategory>('crop-categories', signal),
    signal
  )
}

export function getCropSubCategories(signal?: AbortSignal) {
  return loadDataset(
    'crops:crop-sub-categories',
    () => fetchAllPages<CropSubCategory>('crop-sub-categories', signal),
    signal
  )
}

export function getCrops(signal?: AbortSignal) {
  return loadDataset(
    'crops:crops',
    () => fetchAllPages<Crop>('crops', signal),
    signal
  )
}
interface CropDetailsResponse {
  message: string | null
  resultStatus: string
  payload: Crop
}

async function fetchCropDetails(
  cropId: string,
  signal?: AbortSignal
): Promise<Crop> {
  const response = await fetch(
    `${BASE_URL}/crops/filter?cropId=${encodeURIComponent(cropId)}`,
    { signal }
  )

  if (!response.ok) {
    throw new Error(
      `Unable to retrieve crop details (${response.status})`
    )
  }

  const data: CropDetailsResponse = await response.json()

  if (
    data.resultStatus !== 'SUCCESSFUL' ||
    !data.payload ||
    data.payload.cropId !== cropId
  ) {
    throw new Error('Crop details not found.')
  }

  return data.payload
}
export function getCropDetails(cropId: string, signal?: AbortSignal): Promise<Crop> {
  return loadDataset(
    `crop-detail:${cropId}`,
    () => fetchCropDetails(cropId, signal),
    signal
  )
}
