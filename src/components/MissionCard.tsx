import type { LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'

interface MissionCardProps {
  icon: LucideIcon
  title: string
  description: string
  index: number
}

export default function MissionCard({
  icon: Icon,
  title,
  description,
  index,
}: MissionCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12 }}
      whileHover={{ y: -5 }}
      className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-lg"
    >

      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F0E3]">

        <Icon
          size={28}
          className="text-[#4C956C]"
        />

      </div>

      <h3 className="text-xl font-bold text-[#123D2B]">
        {title}
      </h3>

      <p className="mt-4 text-sm leading-relaxed text-gray-500">
        {description}
      </p>

    </motion.article>
  )
}