import { Sprout } from 'lucide-react'

import {
  motion,
  useReducedMotion,
} from 'motion/react'

import useTranslation from '../hooks/useTranslation'

const translations = {
  en: {
    loading: 'Preparing your workspace...',
    tagline: 'AGRICULTURAL INTELLIGENCE',
  },

  si: {
    loading: 'ඔබගේ වැඩබිම සූදානම් කරමින්...',
    tagline: 'කෘෂිකාර්මික බුද්ධි තොරතුරු',
  },

  ta: {
    loading: 'உங்கள் பணியிடம் தயாராகிறது...',
    tagline: 'விவசாய நுண்ணறிவு',
  },
}

export default function PageLoader() {
  const reduceMotion = useReducedMotion()

  const { language } = useTranslation()

  const text = translations[language]

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="flex min-h-[70vh] items-center justify-center bg-[#F6F8F2] px-6"
    >

      <div className="text-center">

        <div className="relative mx-auto flex h-24 w-24 items-center justify-center">

          <motion.div
            animate={{
              rotate: reduceMotion ? 0 : 360,
            }}
            transition={{
              duration: reduceMotion ? 0 : 1.5,
              repeat: reduceMotion ? 0 : Infinity,
              ease: 'linear',
            }}
            className="absolute inset-0 rounded-full border-2 border-[#4C956C]/20 border-t-[#4C956C]"
          />

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#123D2B]">

            <Sprout
              size={35}
              className="text-[#D9ED92]"
            />

          </div>

        </div>

        <h2
          lang="en"
          className="mt-6 text-xl font-bold text-[#123D2B]"
        >

          AgriLanka

        </h2>

        <p className="mt-2 text-sm leading-relaxed text-gray-500">

          {text.loading}

        </p>

        <div className="mx-auto mt-6 h-1 w-40 overflow-hidden rounded-full bg-[#4C956C]/20">

          <motion.div
            animate={{
              x: reduceMotion ? 48 : [-64, 160],
            }}
            transition={{
              duration: reduceMotion ? 0 : 1.4,
              repeat: reduceMotion ? 0 : Infinity,
              ease: 'linear',
            }}
            className="h-full w-16 rounded-full bg-[#4C956C]"
          />

        </div>

        <p className="mt-6 text-[10px] font-semibold leading-relaxed tracking-wide text-[#4C956C]">

          {text.tagline}

        </p>

      </div>

    </div>
  )
}