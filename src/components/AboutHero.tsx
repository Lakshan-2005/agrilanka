import { motion } from 'motion/react'
import { ArrowRight, Sprout, Database } from 'lucide-react'
import { Link } from 'react-router-dom'

import useTranslation from '../hooks/useTranslation'

const translations = {
  en: {
    badge: 'OUR STORY · OUR PURPOSE',
    heading: 'Empowering Agriculture',
    highlight: 'Through Intelligence',
    description:
      'Connecting Sri Lankan agriculture with modern technology, accessible information and meaningful data insights.',
    dashboard: 'Explore Dashboard',
    source: 'Official Data Source',
  },

  si: {
    badge: 'අපගේ කතාව · අපගේ අරමුණ',
    heading: 'කෘෂිකර්මය සවිබල ගැන්වීම',
    highlight: 'දත්ත සහ බුද්ධි තොරතුරු තුළින්',
    description:
      'ශ්‍රී ලංකාවේ කෘෂිකර්මය නවීන තාක්ෂණය, පහසුවෙන් ලබාගත හැකි තොරතුරු සහ අර්ථවත් දත්ත විශ්ලේෂණ සමඟ සම්බන්ධ කිරීම.',
    dashboard: 'උපකරණ පුවරුව ගවේෂණය කරන්න',
    source: 'නිල දත්ත මූලාශ්‍රය',
  },

  ta: {
    badge: 'எங்கள் கதை · எங்கள் நோக்கம்',
    heading: 'விவசாயத்தை மேம்படுத்துதல்',
    highlight: 'தரவு நுண்ணறிவின் மூலம்',
    description:
      'இலங்கையின் விவசாயத்தை நவீன தொழில்நுட்பம், எளிதில் அணுகக்கூடிய தகவல்கள் மற்றும் பயனுள்ள தரவுப் பகுப்பாய்வுடன் இணைத்தல்.',
    dashboard: 'கட்டுப்பாட்டுப் பலகையை ஆராயுங்கள்',
    source: 'அதிகாரப்பூர்வ தரவு மூலம்',
  },
}

export default function AboutHero() {
  const { language } = useTranslation()

  const text = translations[language]

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#123D2B] via-[#1D5038] to-[#286447] px-4 py-24 text-white sm:px-6 md:py-32">

      <Sprout
        size={450}
        strokeWidth={0.5}
        className="pointer-events-none absolute -bottom-24 -right-20 text-white/10"
      />

      <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-[#4C956C]/20 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mx-auto max-w-5xl text-center"
      >

        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-semibold tracking-wide text-[#D9ED92]">

          <Sprout
            size={17}
            className="shrink-0"
          />

          {text.badge}

        </div>

        <h1
          className={`font-bold ${
            language === 'en'
              ? 'text-4xl leading-tight md:text-6xl lg:text-7xl'
              : 'text-3xl leading-relaxed md:text-5xl lg:text-6xl'
          }`}
        >

          {text.heading}

          <span className="mt-2 block text-[#D9ED92]">

            {text.highlight}

          </span>

        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">

          {text.description}

        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <Link
            to="/dashboard"
            className="flex items-center justify-center gap-3 rounded-xl bg-[#D9ED92] px-7 py-4 text-sm font-semibold text-[#123D2B] transition-colors hover:bg-white sm:text-base"
          >

            {text.dashboard}

            <ArrowRight
              size={19}
              className="shrink-0"
            />

          </Link>

          <a
            href="https://apiweb.doa.gov.lk"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 rounded-xl border border-white/30 px-7 py-4 text-sm font-semibold transition-colors hover:bg-white/10 sm:text-base"
          >

            <Database
              size={19}
              className="shrink-0"
            />

            {text.source}

          </a>

        </div>

      </motion.div>

    </section>
  )
}