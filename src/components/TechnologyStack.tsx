import {
  Code2,
  Braces,
  Zap,
  Palette,
  Sparkles,
  ChartNoAxesCombined,
  Database,
  Route,
} from 'lucide-react'

import { motion, useReducedMotion } from 'motion/react'

const technologies = [
  {
    name: 'React',
    description: 'Frontend Framework',
    icon: Code2,
    color: '#0891B2',
    background: '#ECFEFF',
  },
  {
    name: 'TypeScript',
    description: 'Type-safe Development',
    icon: Braces,
    color: '#3178C6',
    background: '#EFF6FF',
  },
  {
    name: 'Vite',
    description: 'Development & Build Tool',
    icon: Zap,
    color: '#7C3AED',
    background: '#F5F3FF',
  },
  {
    name: 'Tailwind CSS',
    description: 'Responsive Styling',
    icon: Palette,
    color: '#0891B2',
    background: '#ECFEFF',
  },
  {
    name: 'Motion',
    description: 'Interactive Animations & Effects',
    icon: Sparkles,
    color: '#9333EA',
    background: '#F3E8FF',
  },
  {
    name: 'Recharts',
    description: 'Data Visualization',
    icon: ChartNoAxesCombined,
    color: '#D97706',
    background: '#FFFBEB',
  },
  {
    name: 'REST API',
    description: 'Agricultural Data Integration',
    icon: Database,
    color: '#4C956C',
    background: '#E8F0E3',
  },
  {
    name: 'React Router',
    description: 'Application Navigation',
    icon: Route,
    color: '#DC2626',
    background: '#FEF2F2',
  },
]

export default function TechnologyStack() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">

      <div className="mb-12 text-center">

        <p className="text-xs font-semibold tracking-[0.2em] text-[#4C956C]">
          UNDER THE HOOD
        </p>

        <h2 className="mt-4 text-3xl font-bold text-[#123D2B] md:text-4xl">
          Built with Modern Technology
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-gray-500">
          A modern technology stack designed to deliver
          an interactive, responsive, efficient and
          maintainable agricultural information platform.
        </p>

      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">

        {technologies.map((technology, index) => {
          const Icon = technology.icon

          return (
            <motion.div
              key={technology.name}
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
                delay: reduceMotion ? 0 : index * 0.06,
              }}
              whileHover={
                reduceMotion ? undefined : { y: -5 }
              }
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md md:p-6"
            >

              <div
                style={{
                  backgroundColor: technology.background,
                  color: technology.color,
                }}
                className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl"
              >

                <Icon size={25} />

              </div>

              <h3 className="font-bold text-[#123D2B]">
                {technology.name}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-gray-500">
                {technology.description}
              </p>

            </motion.div>
          )
        })}

      </div>

    </section>
  )
}