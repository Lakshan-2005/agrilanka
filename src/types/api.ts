
export interface Province {
  id: number
  name: string
  code: string
}

export interface District {
  id: number
  name: string
  code: string
  provinceDTO: Province
}

export interface SortInfo {
  empty: boolean
  sorted: boolean
  unsorted: boolean
}

export interface ApiResponse<T> {
  message: string | null
  resultStatus: string
  httpStatus: string
  httpCode: string
  payloadDto: T[]
  totalPages: number
  totalElements: number
  last: boolean
  size: number
  number: number
  sort: SortInfo
  numberOfElements: number
}
