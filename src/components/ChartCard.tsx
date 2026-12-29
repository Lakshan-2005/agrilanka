import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

import { ChartNoAxesCombined } from 'lucide-react'
import { motion } from 'motion/react'

interface ChartCardProps {
  title: string
  description: string
  children: ReactNode
  icon?: LucideIcon
  className?: string
}

export default function ChartCard({
  title,
  description,
  children,
  icon: Icon = ChartNoAxesCombined,
  className = '',
}: ChartCardProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`chart-panel min-w-0 rounded-3xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6 ${className}`}
    >

      <div className="mb-6 flex items-start gap-3">

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F0E3]">

          <Icon
            size={22}
            className="text-[#4C956C]"
          />

        </div>

        <div className="min-w-0">

          <h2 className="break-words text-lg font-bold leading-relaxed text-[#123D2B]">
            {title}
          </h2>

          <p className="mt-1 text-sm leading-relaxed text-gray-500">
            {description}
          </p>

        </div>

      </div>

      <div className="min-w-0">
        {children}
      </div>

    </motion.section>
  )
}