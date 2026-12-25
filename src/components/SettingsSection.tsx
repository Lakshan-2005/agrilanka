import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

interface SettingsSectionProps {
  title: string
  description: string
  icon: LucideIcon
  children: ReactNode
}

export default function SettingsSection({
  title,
  description,
  icon: Icon,
  children,
}: SettingsSectionProps) {
  return (
    <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">

      <div className="mb-7 flex items-center gap-4">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F0E3]">

          <Icon
            size={24}
            className="text-[#4C956C]"
          />

        </div>

        <div>

          <h2 className="text-xl font-bold text-[#123D2B]">
            {title}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {description}
          </p>

        </div>

      </div>

      {children}

    </section>
  )
}