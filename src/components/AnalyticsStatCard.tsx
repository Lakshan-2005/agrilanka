import type { LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'

import useTranslation from '../hooks/useTranslation'

interface AnalyticsStatCardProps {
  title: string
  value: number | string
  description: string
  icon: LucideIcon
  index?: number
}

export default function AnalyticsStatCard({
  title,
  value,
  description,
  icon: Icon,
  index = 0,
}: AnalyticsStatCardProps) {
  const { language } = useTranslation()

  const apiLabel = {
    en: 'API Data',
    si: 'API දත්ත',
    ta: 'API தரவு',
  }[language]

  return (
    <motion.article
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.08,
      }}
      className="metric-card group min-w-0 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
    >

      <div className="mb-5 flex items-center justify-between gap-3">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F0E3] transition-colors group-hover:bg-[#D9ED92]">

          <Icon
            size={24}
            className="text-[#4C956C]"
          />

        </div>

        <span className="flex items-center gap-1.5 rounded-full bg-[#F0F7ED] px-3 py-1 text-xs font-medium text-[#4C956C]">

          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4C956C]" />

          {apiLabel}

        </span>

      </div>

      <p className="text-sm font-medium leading-relaxed text-gray-500">
        {title}
      </p>

      <h3 className="mt-2 text-4xl font-bold tracking-tight text-[#123D2B]">
        {value}
      </h3>

      <p className="mt-3 text-xs leading-relaxed text-gray-500">
        {description}
      </p>

    </motion.article>
  )
}