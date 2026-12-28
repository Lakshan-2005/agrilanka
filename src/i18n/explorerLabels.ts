import type { Language } from '../types/settings'
import type { DatasetKey } from '../types/explorer'

const datasetLabels: Record<
  Language,
  Record<DatasetKey, { name: string; description: string }>
> = {
  en: {
    crops: {
      name: 'Crops',
      description: 'Agricultural crop records',
    },
    categories: {
      name: 'Categories',
      description: 'Agricultural crop classifications',
    },
    subCategories: {
      name: 'Subcategories',
      description: 'Detailed crop classifications',
    },
    provinces: {
      name: 'Provinces',
      description: 'Sri Lankan administrative provinces',
    },
    districts: {
      name: 'Districts',
      description: 'Sri Lankan administrative districts',
    },
    seasons: {
      name: 'Seasons',
      description: 'Agricultural cultivation periods',
    },
  },

  si: {
    crops: {
      name: 'බෝග',
      description: 'කෘෂිකාර්මික බෝග වාර්තා',
    },
    categories: {
      name: 'බෝග කාණ්ඩ',
      description: 'කෘෂිකාර්මික බෝග වර්ගීකරණය',
    },
    subCategories: {
      name: 'බෝග උපකාණ්ඩ',
      description: 'සවිස්තරාත්මක බෝග වර්ගීකරණය',
    },
    provinces: {
      name: 'පළාත්',
      description: 'ශ්‍රී ලංකාවේ පරිපාලන පළාත්',
    },
    districts: {
      name: 'දිස්ත්‍රික්ක',
      description: 'ශ්‍රී ලංකාවේ පරිපාලන දිස්ත්‍රික්ක',
    },
    seasons: {
      name: 'වගා කන්න',
      description: 'කෘෂිකාර්මික වගා කාලසීමා',
    },
  },

  ta: {
    crops: {
      name: 'பயிர்கள்',
      description: 'விவசாயப் பயிர்ப் பதிவுகள்',
    },
    categories: {
      name: 'பயிர் வகைகள்',
      description: 'விவசாயப் பயிர் வகைப்பாடுகள்',
    },
    subCategories: {
      name: 'பயிர் துணை வகைகள்',
      description: 'விரிவான பயிர் வகைப்பாடுகள்',
    },
    provinces: {
      name: 'மாகாணங்கள்',
      description: 'இலங்கையின் நிர்வாக மாகாணங்கள்',
    },
    districts: {
      name: 'மாவட்டங்கள்',
      description: 'இலங்கையின் நிர்வாக மாவட்டங்கள்',
    },
    seasons: {
      name: 'விவசாயப் பருவங்கள்',
      description: 'விவசாயப் பயிரிடும் காலங்கள்',
    },
  },
}

const columnLabels: Record<
  Language,
  Record<string, string>
> = {
  en: {},

  si: {
    ID: 'හැඳුනුම් අංකය',
    'Crop Code': 'බෝග කේතය',
    'Crop Name': 'බෝග නාමය',
    'Scientific Name': 'විද්‍යාත්මක නාමය',
    Category: 'කාණ්ඩය',
    'Crop Type': 'බෝග වර්ගය',
    Temperature: 'උෂ්ණත්වය',
    Rainfall: 'වර්ෂාපතනය',

    'Category Code': 'කාණ්ඩ කේතය',
    'Category Name': 'කාණ්ඩ නාමය',
    'Subcategory Code': 'උපකාණ්ඩ කේතය',
    'Subcategory Name': 'උපකාණ්ඩ නාමය',
    'Parent Category': 'ප්‍රධාන කාණ්ඩය',

    'Province Code': 'පළාත් කේතය',
    'Province Name': 'පළාත් නාමය',
    Province: 'පළාත',

    'District Code': 'දිස්ත්‍රික් කේතය',
    'District Name': 'දිස්ත්‍රික් නාමය',

    'Season Code': 'වගා කන්න කේතය',
    'Season Name': 'වගා කන්න නාමය',
    Year: 'වර්ෂය',
    'Season Type': 'වගා කන්න වර්ගය',
    'Start Date': 'ආරම්භක දිනය',
    'End Date': 'අවසන් දිනය',
    Status: 'තත්ත්වය',
  },

  ta: {
    ID: 'அடையாள எண்',
    'Crop Code': 'பயிர்க் குறியீடு',
    'Crop Name': 'பயிரின் பெயர்',
    'Scientific Name': 'அறிவியல் பெயர்',
    Category: 'வகை',
    'Crop Type': 'பயிர் வகை',
    Temperature: 'வெப்பநிலை',
    Rainfall: 'மழைவீழ்ச்சி',

    'Category Code': 'வகைக் குறியீடு',
    'Category Name': 'வகையின் பெயர்',
    'Subcategory Code': 'துணை வகைக் குறியீடு',
    'Subcategory Name': 'துணை வகையின் பெயர்',
    'Parent Category': 'முதன்மை வகை',

    'Province Code': 'மாகாணக் குறியீடு',
    'Province Name': 'மாகாணத்தின் பெயர்',
    Province: 'மாகாணம்',

    'District Code': 'மாவட்டக் குறியீடு',
    'District Name': 'மாவட்டத்தின் பெயர்',

    'Season Code': 'பருவக் குறியீடு',
    'Season Name': 'பருவத்தின் பெயர்',
    Year: 'ஆண்டு',
    'Season Type': 'பருவ வகை',
    'Start Date': 'தொடக்கத் தேதி',
    'End Date': 'முடிவுத் தேதி',
    Status: 'நிலை',
  },
}

export function getDatasetLabels(
  id: DatasetKey,
  language: Language
) {
  return datasetLabels[language][id]
}

export function localizeColumnLabel(
  label: string,
  language: Language
): string {
  return columnLabels[language][label] ?? label
}

export function getAvailableRecordsLabel(
  language: Language
): string {
  return {
    en: 'Available records',
    si: 'ලබාගත හැකි වාර්තා',
    ta: 'கிடைக்கும் பதிவுகள்',
  }[language]
}