import {
  ArrowRight,
  ArrowUpRight,
  Leaf,
  Sprout,
  MapPin,
  Database,
  CalendarDays,
  ChevronDown,
  Globe,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react'

import type { MouseEvent } from 'react'

import Features from '../components/Features'
import useTranslation from '../hooks/useTranslation'
import { homeTranslations } from '../i18n/homeTranslations'

export default function Home() {
  const { language } = useTranslation()
  const text = homeTranslations[language]

  const reduceMotion = useReducedMotion()

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const smoothX = useSpring(mouseX, {
    stiffness: 60,
    damping: 25,
  })

  const smoothY = useSpring(mouseY, {
    stiffness: 60,
    damping: 25,
  })

  const backgroundX = useTransform(
    smoothX,
    [-0.5, 0.5],
    [-25, 25]
  )

  const backgroundY = useTransform(
    smoothY,
    [-0.5, 0.5],
    [-20, 20]
  )

  function handleMouseMove(
    event: MouseEvent<HTMLElement>
  ) {
    if (reduceMotion) return

    const rect =
      event.currentTarget.getBoundingClientRect()

    mouseX.set(
      (event.clientX - rect.left) / rect.width - 0.5
    )

    mouseY.set(
      (event.clientY - rect.top) / rect.height - 0.5
    )
  }

  function resetMouse() {
    mouseX.set(0)
    mouseY.set(0)
  }

  const modules = [
    {
      title: text.cropTitle,
      description: text.cropDescription,
      icon: Sprout,
      path: '/crops',
    },
    {
      title: text.regionTitle,
      description: text.regionDescription,
      icon: MapPin,
      path: '/regions',
    },
    {
      title: text.seasonTitle,
      description: text.seasonDescription,
      icon: CalendarDays,
      path: '/seasons',
    },
  ]

  return (
    <main className="min-h-screen bg-[#F6F8F2]">

      <section
        onMouseMove={handleMouseMove}
        onMouseLeave={resetMouse}
        className="relative isolate flex min-h-[88vh] items-center overflow-hidden bg-[#123D2B]"
      >

        {/* Interactive background */}

        <motion.div
          style={{
            x: reduceMotion ? 0 : backgroundX,
            y: reduceMotion ? 0 : backgroundY,
          }}
          className="absolute -inset-8 -z-30"
        >

          <img
            src="/images/agriculture-hero.webp"
            alt=""
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />

        </motion.div>

        <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#08291C]/95 via-[#123D2B]/75 to-[#123D2B]/25" />

        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#08291C]/90 via-transparent to-black/10" />

        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />

        <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full border border-white/10" />

        {/* Hero content */}

        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.3fr_0.7fr] lg:px-10 lg:py-28">

          <div className="min-w-0">

            <motion.div
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 20,
              }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-md"
            >

              <span className="relative flex h-2 w-2 shrink-0">

                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D9ED92] opacity-60 motion-reduce:animate-none" />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D9ED92]" />

              </span>

              <span className="text-xs font-semibold text-[#D9ED92]">
                {text.tagline}
              </span>

            </motion.div>

            <motion.h1
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 30,
              }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.15,
              }}
              className={`break-words font-bold text-white ${
                language === 'en'
                  ? 'text-5xl leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl'
                  : 'text-4xl leading-[1.4] sm:text-5xl lg:text-6xl'
              }`}
            >

              {text.heading1}

              <span className="mt-2 block text-[#D9ED92]">
                {text.heading2}
              </span>

              <span className="block text-[#D9ED92]">
                {text.heading3}
              </span>

            </motion.h1>

            <motion.p
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 20,
              }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.3,
              }}
              className="mt-7 max-w-xl text-base leading-relaxed text-white/75 md:text-lg"
            >

              {text.description}

            </motion.p>

            {/* Action buttons */}

            <motion.div
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 20,
              }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.45,
              }}
              className="mt-9 flex flex-wrap gap-4"
            >

              <Link
                to="/dashboard"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#D9ED92] px-7 py-4 font-bold text-[#123D2B] shadow-lg transition hover:bg-white"
              >

                {text.explorePlatform}

                <ArrowRight
                  size={20}
                  className="shrink-0 transition-transform group-hover:translate-x-1"
                />

              </Link>

              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white/15"
              >

                {text.learnMore}

                <ArrowUpRight
                  size={18}
                  className="shrink-0"
                />

              </Link>

            </motion.div>

            {/* Data source */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.6,
              }}
              className="mt-10 flex items-center gap-3"
            >

              <div className="shrink-0 rounded-xl border border-white/15 bg-white/10 p-3">

                <Database
                  size={20}
                  className="text-[#D9ED92]"
                />

              </div>

              <div>

                <p className="text-sm font-semibold text-white">
                  {text.officialData}
                </p>

                <p className="mt-1 text-xs text-white/60">
                  {text.department}, {text.country}
                </p>

              </div>

            </motion.div>

          </div>

          {/* Interactive navigation cards */}

          <motion.div
            initial={{
              opacity: 0,
              x: reduceMotion ? 0 : 40,
            }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.5,
            }}
            className="relative min-w-0 space-y-4"
          >

            <div className="mb-6 flex items-center gap-2">

              <Globe
                size={17}
                className="shrink-0 text-[#D9ED92]"
              />

              <span className="text-xs font-semibold text-white/70">
                {text.exploreAgriLanka}
              </span>

            </div>

            {modules.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.path}
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 20,
                  }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.6 + index * 0.15,
                  }}
                  whileHover={
                    reduceMotion ? undefined : { y: -5 }
                  }
                >

                  <Link
                    to={item.path}
                    className="group flex items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-5 shadow-xl backdrop-blur-xl transition hover:border-[#D9ED92]/60 hover:bg-white/20"
                  >

                    <div className="shrink-0 rounded-xl bg-[#D9ED92]/15 p-4">

                      <Icon
                        size={27}
                        className="text-[#D9ED92]"
                      />

                    </div>

                    <div className="min-w-0 flex-1">

                      <h2 className="break-words font-semibold leading-relaxed text-white">
                        {item.title}
                      </h2>

                      <p className="mt-1 text-xs leading-relaxed text-white/65">
                        {item.description}
                      </p>

                    </div>

                    <ArrowUpRight
                      size={19}
                      className="shrink-0 text-white/60 transition group-hover:text-[#D9ED92]"
                    />

                  </Link>

                </motion.div>
              )
            })}

            <div className="flex items-center gap-2 px-2 pt-4">

              <Leaf
                size={15}
                className="shrink-0 text-[#D9ED92]"
              />

              <span className="text-xs text-white/60">
                {text.connecting}
              </span>

            </div>

          </motion.div>

        </div>

        {/* Scroll indicator */}

        <a
          href="#platform-features"
          aria-label={text.featureBadge}
          className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 md:flex"
        >

          <span className="text-[9px]">
            {text.scroll}
          </span>

          <motion.div
            animate={
              reduceMotion
                ? { y: 0 }
                : { y: [0, 6, 0] }
            }
            transition={{
              duration: 1.8,
              repeat: Infinity,
            }}
          >

            <ChevronDown size={22} />

          </motion.div>

        </a>

      </section>

      <div
        id="platform-features"
        className="scroll-mt-24"
      >

        <Features />

      </div>

    </main>
  )
}