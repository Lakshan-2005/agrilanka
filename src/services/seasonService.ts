import type { Season } from '../types/season'

const BASE_URL = '/api/geo-data/agriculture-seasons'

interface SeasonResponse {
  message: string | null
  resultStatus: string
  payloadDto: Season[]
}

export async function getSeasons(
  signal?: AbortSignal
): Promise<Season[]> {
  const response = await fetch(
    `${BASE_URL}/all-seasons`,
    { signal }
  )

  if (!response.ok) {
    throw new Error(
      `Unable to retrieve seasons (${response.status})`
    )
  }

  const data: SeasonResponse = await response.json()

  if (
    data.resultStatus !== 'SUCCESSFUL' ||
    !Array.isArray(data.payloadDto)
  ) {
    throw new Error('Invalid season data received.')
  }

  return data.payloadDto
}