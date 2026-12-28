import { motion, useReducedMotion } from 'motion/react'
import { Link, useLocation } from 'react-router-dom'

import {
  Sprout,
  Home,
  ArrowLeft,
  LayoutDashboard,
} from 'lucide-react'

import useTranslation from '../hooks/useTranslation'

const translations = {
  en: {
    badge: 'LOST IN THE FIELDS',
    heading: "This page hasn't grown yet.",
    description:
      "The page you are looking for may have been moved, removed or does not exist. Let's get you back on the right path.",
    dashboard: 'Back to Dashboard',
    home: 'Back to Home',
    crops: 'Explore Crops',
    footer: 'AGRILANKA · AGRICULTURAL INTELLIGENCE',
  },

  si: {
    badge: 'මඟ වැරදී ඇත',
    heading: 'මෙම පිටුව තවමත් වර්ධනය වී නැත.',
    description:
      'ඔබ සොයන පිටුව වෙනත් ස්ථානයකට ගෙන ගොස් තිබිය හැකිය, ඉවත් කර තිබිය හැකිය, නැතහොත් නොපවතිනු ඇත. නිවැරදි පිටුව වෙත නැවත පිවිසෙන්න.',
    dashboard: 'උපකරණ පුවරුව වෙත',
    home: 'මුල් පිටුව වෙත',
    crops: 'බෝග ගවේෂණය කරන්න',
    footer: 'AGRILANKA · කෘෂිකාර්මික බුද්ධි තොරතුරු',
  },

  ta: {
    badge: 'வழி தவறிவிட்டது',
    heading: 'இந்தப் பக்கம் இன்னும் வளரவில்லை.',
    description:
      'நீங்கள் தேடும் பக்கம் நகர்த்தப்பட்டிருக்கலாம், நீக்கப்பட்டிருக்கலாம் அல்லது இல்லாமல் இருக்கலாம். சரியான பக்கத்திற்குத் திரும்புங்கள்.',
    dashboard: 'கட்டுப்பாட்டுப் பலகைக்குத் திரும்பவும்',
    home: 'முகப்புக்குத் திரும்பவும்',
    crops: 'பயிர்களை ஆராயுங்கள்',
    footer: 'AGRILANKA · விவசாய நுண்ணறிவு',
  },
}

export default function NotFound() {
  const location = useLocation()

  const reduceMotion = useReducedMotion()

  const { language } = useTranslation()

  const text = translations[language]

  const isDashboard =
    location.pathname.startsWith('/dashboard')

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#F6F8F2] px-4 py-16 sm:px-6">

      <motion.div
        initial={{
          opacity: reduceMotion ? 1 : 0,
          y: reduceMotion ? 0 : 25,
        }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reduceMotion ? 0 : 0.6,
        }}
        className="max-w-xl text-center"
      >

        <div className="relative mx-auto mb-8 flex h-40 w-40 items-center justify-center rounded-full bg-[#E8F0E3]">

          <motion.div
            animate={{
              y: reduceMotion ? 0 : [0, -10, 0],
            }}
            transition={{
              duration: reduceMotion ? 0 : 3,
              repeat: reduceMotion ? 0 : Infinity,
              ease: 'easeInOut',
            }}
          >

            <Sprout
              size={85}
              strokeWidth={1.3}
              className="text-[#4C956C]"
            />

          </motion.div>

        </div>

        <p className="text-8xl font-black text-[#123D2B] md:text-9xl">
          404
        </p>

        <p className="mt-5 text-xs font-semibold tracking-wider text-[#4C956C]">

          {text.badge}

        </p>

        <h1 className="mt-4 text-3xl font-bold leading-relaxed text-[#123D2B] md:text-4xl">

          {text.heading}

        </h1>

        <p className="mx-auto mt-5 max-w-md leading-relaxed text-gray-500">

          {text.description}

        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">

          <Link
            to={isDashboard ? '/dashboard' : '/'}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123D2B] px-6 py-3 font-semibold text-white transition hover:bg-[#286447]"
          >

            {isDashboard
              ? <LayoutDashboard size={19} className="shrink-0" />
              : <Home size={19} className="shrink-0" />}

            {isDashboard
              ? text.dashboard
              : text.home}

          </Link>

          <Link
            to={isDashboard ? '/dashboard/crops' : '/crops'}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#4C956C]/30 px-6 py-3 font-semibold text-[#123D2B] transition hover:bg-[#E8F0E3]"
          >

            <ArrowLeft
              size={19}
              className="shrink-0"
            />

            {text.crops}

          </Link>

        </div>

        <p className="mt-12 text-xs leading-relaxed tracking-wide text-gray-400">

          {text.footer}

        </p>

      </motion.div>

    </main>
  )
}