import type { Language } from '../types/settings'

const labels: Record<
  Language,
  Record<string, string>
> = {
  en: {
    'Scientific Name': 'Scientific Name',
    Temperature: 'Temperature',
    Rainfall: 'Rainfall',
    Altitude: 'Altitude',
    'Soil Type': 'Soil Type',
    Harvesting: 'Harvesting',
    'Soil pH': 'Soil pH',
    'Cultivation Areas': 'Cultivation Areas',
    Uncategorized: 'Uncategorized',
    Unknown: 'Unknown',
    Other: 'Other',
  },

  si: {
    'Scientific Name': 'විද්‍යාත්මක නාමය',
    Temperature: 'උෂ්ණත්වය',
    Rainfall: 'වර්ෂාපතනය',
    Altitude: 'මුහුදු මට්ටමේ සිට උස',
    'Soil Type': 'පස් වර්ගය',
    Harvesting: 'අස්වනු නෙළීම',
    'Soil pH': 'පසෙහි pH අගය',
    'Cultivation Areas': 'වගා ප්‍රදේශ',
    Uncategorized: 'වර්ගීකරණය නොකළ',
    Unknown: 'නොදන්නා',
    Other: 'වෙනත්',
  },

  ta: {
    'Scientific Name': 'அறிவியல் பெயர்',
    Temperature: 'வெப்பநிலை',
    Rainfall: 'மழைவீழ்ச்சி',
    Altitude: 'கடல் மட்டத்திலிருந்து உயரம்',
    'Soil Type': 'மண் வகை',
    Harvesting: 'அறுவடை',
    'Soil pH': 'மண்ணின் pH மதிப்பு',
    'Cultivation Areas': 'பயிரிடும் பகுதிகள்',
    Uncategorized: 'வகைப்படுத்தப்படாதவை',
    Unknown: 'தெரியாதவை',
    Other: 'ஏனையவை',
  },
}

export function localizeAnalyticsLabel(
  label: string,
  language: Language
): string {
  return labels[language][label] ?? label
}