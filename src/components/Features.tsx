import {
  Sprout,
  MapPin,
  CalendarDays,
  ChartNoAxesCombined,
  ArrowRight,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import {
  motion,
  useReducedMotion,
} from 'motion/react'

import useTranslation from '../hooks/useTranslation'

import {
  homeTranslations,
} from '../i18n/homeTranslations'

export default function Features() {
  const reduceMotion = useReducedMotion()

  const { language } = useTranslation()

  const text = homeTranslations[language]

  const features = [
    {
      title: text.cropTitle,
      description: text.cropFeature,
      icon: Sprout,
      path: '/crops',
    },
    {
      title: text.regionTitle,
      description: text.regionFeature,
      icon: MapPin,
      path: '/regions',
    },
    {
      title: text.seasonTitle,
      description: text.seasonFeature,
      icon: CalendarDays,
      path: '/seasons',
    },
    {
      title: text.analyticsTitle,
      description: text.analyticsFeature,
      icon: ChartNoAxesCombined,
      path: '/dashboard/analytics',
    },
  ]

  return (
    <section className="platform-features bg-white px-6 py-20 sm:py-24">

      <div className="mx-auto max-w-7xl">

        {/* Section heading */}

        <div className="mb-12 max-w-3xl">

          <p className="text-xs font-bold text-[#4C956C]">
            {text.featureBadge}
          </p>

          <h2 className="mt-4 text-4xl font-bold leading-relaxed text-[#123D2B] md:text-5xl">
            {text.featureHeading}
          </h2>

          <p className="mt-5 max-w-xl leading-relaxed text-gray-500">
            {text.featureDescription}
          </p>

        </div>

        {/* Feature cards */}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.div
                key={feature.path}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : index * 0.15,
                }}
                className="h-full"
              >

                <Link
                  to={feature.path}
                  className="feature-card group flex h-full flex-col rounded-3xl border border-green-900/10 bg-[#F6F8F2] p-7 transition-all duration-300 hover:border-[#4C956C] hover:shadow-xl"
                >

                  <div className="mb-6 w-fit rounded-2xl bg-[#D9ED92]/40 p-4 text-[#123D2B] transition-colors group-hover:bg-[#123D2B] group-hover:text-white">

                    <Icon size={28} />

                  </div>

                  <h3 className="break-words text-xl font-bold leading-relaxed text-[#123D2B]">
                    {feature.title}
                  </h3>

                  <p className="mb-8 mt-3 flex-1 text-sm leading-relaxed text-gray-500">
                    {feature.description}
                  </p>

                  <div className="flex items-center gap-2 text-sm font-semibold text-[#4C956C]">

                    {text.exploreFeature}

                    <ArrowRight
                      size={16}
                      className="shrink-0 transition-transform group-hover:translate-x-1"
                    />

                  </div>

                </Link>

              </motion.div>
            )
          })}

        </div>

      </div>

    </section>
  )
}