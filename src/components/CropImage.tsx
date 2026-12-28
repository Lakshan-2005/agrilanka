import { useState } from 'react'
import { Sprout } from 'lucide-react'

import useTranslation from '../hooks/useTranslation'
import { cropTranslations } from '../i18n/cropTranslations'

interface CropImageProps {
  src?: string
  alt: string
  className?: string
}

export default function CropImage({
  src,
  alt,
  className = '',
}: CropImageProps) {
  const [failedSrc, setFailedSrc] =
    useState<string | null>(null)

  const { language } = useTranslation()

  const text = cropTranslations[language]

  return (
    <div
      className={`relative overflow-hidden bg-[#E8F0E3] ${className}`}
    >

      {src && failedSrc !== src ? (

        <img
          src={src}
          alt={alt}
          onError={() => setFailedSrc(src)}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />

      ) : (

        <div className="flex h-full min-h-48 flex-col items-center justify-center gap-4 px-4 text-center">

          <Sprout
            size={90}
            strokeWidth={1}
            className="text-[#4C956C]"
          />

          <span className="text-sm leading-relaxed text-[#4C956C]">

            {text.imageUnavailable}

          </span>

        </div>

      )}

    </div>
  )
}