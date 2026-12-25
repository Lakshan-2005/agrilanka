
import type { ApiResponse } from '../types/api'

const BASE_URL = '/api'

export async function apiGet<T>(
  endpoint: string
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      signal: AbortSignal.timeout(15000),
    })

    if (!response.ok) {
      throw new Error(
        `API request failed: ${response.status}`
      )
    }

    const data: ApiResponse<T> = await response.json()

    if (
      data.resultStatus !== 'SUCCESSFUL' ||
      !Array.isArray(data.payloadDto)
    ) {
      throw new Error('Invalid API response')
    }

    return data

  } catch (error) {
    console.error('AgriLanka API Error:', error)

    throw error
  }
}
