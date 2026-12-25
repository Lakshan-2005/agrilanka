
import {
  Sprout,
  MapPin,
  CalendarDays,
  ChartNoAxesCombined,
  ArrowRight,
} from 'lucide-react'

import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'

const features = [
  {
    title: 'Crop Intelligence',
    description:
      'Explore agricultural crops and cultivation information.',
    icon: Sprout,
    path: '/crops',
  },
  {
    title: 'Regional Insights',
    description:
      'Discover agriculture across different regions of Sri Lanka.',
    icon: MapPin,
    path: '/regions',
  },
  {
    title: 'Seasonal Planning',
    description:
      'Explore agricultural seasons and cultivation periods.',
    icon: CalendarDays,
    path: '/seasons',
  },
  {
    title: 'Data Analytics',
    description:
      'Understand agricultural data through interactive visualizations.',
    icon: ChartNoAxesCombined,
    path: '/dashboard',
  },
]

export default function Features() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="bg-white px-6 py-24">

      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-14 text-center">

          <p className="text-xs font-bold tracking-[0.25em] text-[#4C956C]">
            EXPLORE OUR PLATFORM
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#123D2B] md:text-5xl">
            Agriculture meets intelligence.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-gray-500">
            Discover the tools designed for a smarter
            agricultural future.
          </p>

        </div>

        {/* Feature cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.div
                key={feature.title}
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
                  className="group flex h-full flex-col rounded-3xl border border-green-900/10 bg-[#F6F8F2] p-7 transition-all duration-300 hover:border-[#4C956C] hover:shadow-xl"
                >

                  {/* Feature icon */}
                  <div className="mb-6 w-fit rounded-2xl bg-[#D9ED92]/40 p-4 text-[#123D2B] transition-colors group-hover:bg-[#123D2B] group-hover:text-white">
                    <Icon size={28} />
                  </div>

                  {/* Feature title */}
                  <h3 className="text-xl font-bold text-[#123D2B]">
                    {feature.title}
                  </h3>

                  {/* Feature description */}
                  <p className="mb-8 mt-3 flex-1 text-sm leading-relaxed text-gray-500">
                    {feature.description}
                  </p>

                  {/* Navigation link */}
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#4C956C]">

                    Explore feature

                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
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
