import type { LucideIcon } from 'lucide-react'

interface CropInfoCardProps {
  title: string
  value?: string | number | null
  icon: LucideIcon
}

export default function CropInfoCard({
  title,
  value,
  icon: Icon,
}: CropInfoCardProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:shadow-md">

      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F0E3]">

        <Icon
          size={22}
          className="text-[#4C956C]"
        />

      </div>

      <p className="text-sm text-gray-500">
        {title}
      </p>

      <p className="mt-2 text-lg font-semibold text-[#123D2B]">
        {value === undefined ||
        value === null ||
        value === ''
          ? 'Not available'
          : value}
      </p>

    </div>
  )
}