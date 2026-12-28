export type CropField =
  | 'optimumTemperature'
  | 'annualRainfall'
  | 'altitude'
  | 'soilType'
  | 'nurseryEstablishmentPeriod'
  | 'harvesting'
  | 'suitableCultivationAreas'
  | 'soilCharacteristics'
  | 'soilPhRange'
  | 'pestsAndDiseases'

export interface ResolvedCropValue {
  value: string | number | null
  source: 'official' | 'supplementary' | 'unavailable'
  sourceName?: string
  sourceUrl?: string
}

export function resolveCropValue(
  _cropId: string,
  _field: CropField,
  officialValue?: string | number | null
): ResolvedCropValue {
  void _cropId
  void _field

  if (
    officialValue !== undefined &&
    officialValue !== null &&
    String(officialValue).trim() !== ''
  ) {
    return {
      value: officialValue,
      source: 'official',
      sourceName: 'Department of Agriculture, Sri Lanka',
      sourceUrl: 'https://apiweb.doa.gov.lk',
    }
  }

  return {
    value: null,
    source: 'unavailable',
  }
}

export function getDataCompleteness(
  values: ResolvedCropValue[]
): number {
  if (values.length === 0) {
    return 0
  }

  const availableFields = values.filter(
    (item) => item.source === 'official'
  ).length

  return Math.round(
    (availableFields / values.length) * 100
  )
}