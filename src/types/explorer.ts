export type DatasetKey =
  | 'crops'
  | 'categories'
  | 'subCategories'
  | 'provinces'
  | 'districts'
  | 'seasons'

export type DataValue = string | number | boolean | null

export type DataRow = Record<string, DataValue>

export interface DataColumn {
  key: string
  label: string
}

export interface Dataset {
  id: DatasetKey
  name: string
  description: string
  endpoint: string
  columns: DataColumn[]
  rows: DataRow[]
}

export type SortDirection = 'asc' | 'desc'