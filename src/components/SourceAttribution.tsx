import useTranslation from '../hooks/useTranslation'

export default function SourceAttribution() {
  const { language } = useTranslation()
  const text = {
    en: 'Data source: Department of Agriculture, Sri Lanka',
    si: 'දත්ත මූලාශ්‍රය: ශ්‍රී ලංකා කෘෂිකර්ම දෙපාර්තමේන්තුව',
    ta: 'தரவு மூலம்: இலங்கை விவசாயத் திணைக்களம்',
  }[language]

  return (
    <a href="https://doa.gov.lk/" target="_blank" rel="noopener noreferrer" className="source-attribution">
      {text}
    </a>
  )
}
