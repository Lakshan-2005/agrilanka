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
import useSettings from '../hooks/useSettings'
import { homeTranslations } from '../i18n/homeTranslations'

export default function Home() {
  const { language } = useTranslation()
  const text = homeTranslations[language]

  const prefersReducedMotion = useReducedMotion()
  const { settings } = useSettings()
  const reduceMotion = prefersReducedMotion || !settings.animations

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
    <main className="home-page min-h-screen bg-[#F6F8F2]">
      <section className="home-hero">
        <div className="home-hero-grid mx-auto max-w-[1440px]">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65 }}
            className="home-hero-copy min-w-0"
          >
            <div className="hero-eyebrow">
              <Leaf size={16} aria-hidden="true" />
              <span>{text.tagline}</span>
            </div>

            <h1 className="home-heading">
              {text.heading1}
              <span>{text.heading2} {text.heading3}</span>
            </h1>

            <p className="home-description">{text.description}</p>

            <div className="hero-actions">
              <Link to="/dashboard" className="hero-primary group">
                {text.explorePlatform}
                <ArrowRight size={20} className="shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/about" className="hero-secondary">
                {text.learnMore}
                <ArrowUpRight size={18} className="shrink-0" />
              </Link>
            </div>

            <div className="hero-attribution">
              <div className="hero-source-icon"><Database size={21} /></div>
              <div className="min-w-0">
                <p className="font-semibold">{text.officialData}</p>
                <p className="mt-1 text-sm">{text.department}, {text.country}</p>
              </div>
            </div>

            <a href="#platform-features" className="hero-scroll">
              <ChevronDown size={17} />
              <span>{text.scroll}</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: reduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.1 }}
            className="hero-visual"
            onMouseMove={handleMouseMove}
            onMouseLeave={resetMouse}
          >
            <motion.div
              className="hero-photo"
              style={{ x: reduceMotion ? 0 : backgroundX, y: reduceMotion ? 0 : backgroundY }}
            >
              <img src="/images/agriculture-hero.webp" alt="" fetchPriority="high" className="h-full w-full object-cover" />
            </motion.div>

            <div className="hero-photo-shade" aria-hidden="true" />

            <div className="hero-explore">
              <div className="hero-explore-heading">
                <Globe size={17} className="shrink-0" />
                <span>{text.exploreAgriNova}</span>
              </div>

              <div className="hero-module-grid">
                {modules.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.25 + index * 0.09 }}
                      className="min-w-0"
                    >
                      <Link to={item.path} className="hero-module group">
                        <div className="hero-module-icon"><Icon size={24} /></div>
                        <div className="min-w-0 flex-1">
                          <h2>{item.title}</h2>
                          <p>{item.description}</p>
                        </div>
                        <ArrowUpRight size={19} className="hero-module-arrow shrink-0" />
                      </Link>
                    </motion.div>
                  )
                })}
              </div>

              <div className="hero-connecting">
                <Leaf size={15} className="shrink-0" />
                <span>{text.connecting}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div id="platform-features" className="scroll-mt-24">
        <Features />
      </div>
    </main>
  )
}
