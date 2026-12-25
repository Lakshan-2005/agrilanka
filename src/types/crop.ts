export interface CropCategory {
  id: number
  categoryId: string
  description: string
}

export interface CropSubCategory {
  id: number
  description: string
  subCategoryId: string
  cropCategoryDTO: CropCategory
}

export interface CropPest {
  id: number
  pestName: string
  scientificName?: string
}

export interface SoilType {
  id: number
  soilTypeCode: string
  description: string
}

export interface Crop {
  id: number
  cropId: string
  description: string
  cropType?: string
  scientificName?: string
  presignedUrl?: string
  optimumTemperature?: string
  annualRainfall?: string
  altitude?: string
  suitableCultivationAreas?: string
  soilCharacteristics?: string
  soilPhRange?: string
  nurseryEstablishmentPeriod?: string
  harvesting?: string
  family?: string
  isMultiPick?: boolean
  microGreenAvailable?: boolean
  isPlantationCrop?: boolean
  cropSubCategoryDTO?: CropSubCategory
  cropPestDTOList?: CropPest[]
  soilTypeDTO?: SoilType
}