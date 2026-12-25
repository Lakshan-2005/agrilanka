import {
  Database,
  Sprout,
  Map,
  MapPin,
  CalendarDays,
  ChartNoAxesCombined,
  Globe,
  ShieldCheck,
  Search,
  Download,
  Layers,
  ExternalLink,
  ArrowRight,
  AlertCircle,
  GraduationCap,
  RefreshCw,
} from 'lucide-react'

import { motion } from 'motion/react'
import { Link } from 'react-router-dom'

import AboutHero from '../components/AboutHero'
import MissionCard from '../components/MissionCard'
import TechnologyStack from '../components/TechnologyStack'

import useAnalytics from '../hooks/useAnalytics'

const missions = [
  {
    icon: Database,
    title: 'Accessible Data',
    description:
      'Make agricultural information easier to discover and understand through a centralized digital platform connected to official data sources.',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'Data Intelligence',
    description:
      'Transform structured agricultural records into meaningful charts, statistics and interactive visualizations.',
  },
  {
    icon: Sprout,
    title: 'Digital Agriculture',
    description:
      'Demonstrate how modern software engineering and digital technology can support agricultural information management.',
  },
]

const features = [
  {
    icon: Sprout,
    title: 'Crop Intelligence',
    description:
      'Explore crop classifications, scientific names, cultivation conditions and harvesting information.',
    path: '/crops',
  },
  {
    icon: Map,
    title: 'Regional Information',
    description:
      'Browse Sri Lanka’s agricultural administrative provinces and districts.',
    path: '/regions',
  },
  {
    icon: CalendarDays,
    title: 'Seasonal Planning',
    description:
      'Explore Maha and Yala agricultural seasons through an interactive calendar.',
    path: '/seasons',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'Advanced Analytics',
    description:
      'Understand agricultural datasets through interactive charts and statistical summaries.',
    path: '/dashboard/analytics',
  },
  {
    icon: Search,
    title: 'Data Explorer',
    description:
      'Search, sort and browse structured agricultural datasets from a centralized workspace.',
    path: '/dashboard/data-explorer',
  },
  {
    icon: Download,
    title: 'Data Export',
    description:
      'Download selected agricultural dataset records in CSV and JSON formats.',
    path: '/dashboard/data-explorer',
  },
]

export default function About() {
  const {
    crops,
    provinces,
    districts,
    seasons,
    loading,
    error,
    refresh,
  } = useAnalytics()

  const statistics = [
    {
      icon: Sprout,
      value: crops.length,
      label: 'Agricultural Crops',
    },
    {
      icon: Map,
      value: provinces.length,
      label: 'Provinces',
    },
    {
      icon: MapPin,
      value: districts.length,
      label: 'Districts',
    },
    {
      icon: CalendarDays,
      value: seasons.length,
      label: 'Season Records',
    },
  ]

  return (
    <main className="min-h-screen bg-[#F6F8F2]">

      {/* Hero */}

      <AboutHero />

      {/* Live statistics */}

      <section className="relative z-20 mx-auto -mt-10 max-w-7xl px-6">

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

          {statistics.map((statistic, index) => {
            const Icon = statistic.icon

            return (
              <motion.div
                key={statistic.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-lg"
              >

                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F0E3]">

                  <Icon
                    size={24}
                    className="text-[#4C956C]"
                  />

                </div>

                <p className="text-3xl font-bold text-[#123D2B] md:text-4xl">

                  {loading
                    ? '...'
                    : error
                      ? '—'
                      : statistic.value}

                </p>

                <p className="mt-2 text-sm text-gray-500">
                  {statistic.label}
                </p>

              </motion.div>
            )
          })}

        </div>

        {error && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-500">

            <AlertCircle size={18} />

            Live statistics are temporarily unavailable.

            <button
              onClick={refresh}
              className="flex items-center gap-2 font-semibold text-[#4C956C]"
            >

              <RefreshCw size={15} />

              Retry

            </button>

          </div>
        )}

      </section>

      {/* Project introduction */}

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#123D2B] to-[#4C956C] p-10"
        >

          <div className="absolute h-72 w-72 rounded-full border border-white/10" />

          <div className="absolute h-56 w-56 rounded-full border border-white/20" />

          <div className="absolute h-40 w-40 rounded-full bg-white/10" />

          <Sprout
            size={130}
            strokeWidth={1}
            className="relative z-10 text-[#D9ED92]"
          />

          <div className="absolute bottom-6 left-6 rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">

            <p className="text-xs text-white/70">
              AGRICULTURAL INTELLIGENCE
            </p>

            <p className="mt-2 text-lg font-bold text-white">
              Data. Technology. Agriculture.
            </p>

          </div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >

          <p className="text-xs font-semibold tracking-[0.2em] text-[#4C956C]">
            ABOUT AGRILANKA
          </p>

          <h2 className="mt-4 text-4xl font-bold leading-tight text-[#123D2B] md:text-5xl">

            A smarter agricultural future

          </h2>

          <p className="mt-6 leading-relaxed text-gray-500">

            AgriLanka is an agricultural information
            system developed to make official
            Sri Lankan agricultural data easier
            to access, explore and understand.

          </p>

          <p className="mt-5 leading-relaxed text-gray-500">

            The platform combines agricultural crop
            information, administrative regions,
            cultivation seasons and data analytics
            into a single interactive web application.

          </p>

          <div className="mt-8 space-y-4">

            {[
              'Connected to official agricultural API endpoints',
              'Interactive and responsive user interface',
              'Structured agricultural data visualization',
              'Transparent handling of missing information',
            ].map((item) => (

              <div
                key={item}
                className="flex items-start gap-3"
              >

                <ShieldCheck
                  size={20}
                  className="shrink-0 text-[#4C956C]"
                />

                <span className="text-sm text-gray-600">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </motion.div>

      </section>

      {/* Mission */}

      <section className="border-y border-gray-200 bg-white py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-12 text-center">

            <p className="text-xs font-semibold tracking-[0.2em] text-[#4C956C]">
              WHAT DRIVES US
            </p>

            <h2 className="mt-4 text-4xl font-bold text-[#123D2B]">
              Our Mission
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-500">

              Bringing agricultural information and
              digital innovation together.

            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {missions.map((mission, index) => (

              <MissionCard
                key={mission.title}
                icon={mission.icon}
                title={mission.title}
                description={mission.description}
                index={index}
              />

            ))}

          </div>

        </div>

      </section>

      {/* Platform features */}

      <section className="mx-auto max-w-7xl px-6 py-24">

        <div className="mb-12 text-center">

          <p className="text-xs font-semibold tracking-[0.2em] text-[#4C956C]">
            EXPLORE THE PLATFORM
          </p>

          <h2 className="mt-4 text-4xl font-bold text-[#123D2B]">
            Powerful Agricultural Features
          </h2>

          <p className="mt-4 text-gray-500">

            Everything you need to explore our
            available agricultural datasets.

          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex flex-col rounded-3xl border border-gray-200 bg-white p-7 shadow-sm"
              >

                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F0E3]">

                  <Icon
                    size={24}
                    className="text-[#4C956C]"
                  />

                </div>

                <h3 className="text-xl font-bold text-[#123D2B]">
                  {feature.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-500">
                  {feature.description}
                </p>

                <Link
                  to={feature.path}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#4C956C] hover:underline"
                >

                  Explore Feature

                  <ArrowRight size={17} />

                </Link>

              </motion.div>
            )
          })}

        </div>

      </section>

      {/* Official API */}

      <section className="mx-auto max-w-7xl px-6">

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#123D2B] to-[#286447] p-8 text-white md:p-14">

          <Database
            size={300}
            strokeWidth={0.5}
            className="pointer-events-none absolute -bottom-16 -right-10 text-white/10"
          />

          <div className="relative z-10">

            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-[#D9ED92]">

              <Globe size={15} />

              OFFICIAL DATA SOURCE

            </div>

            <h2 className="mt-6 max-w-3xl text-3xl font-bold md:text-5xl">

              Powered by Official Agricultural Data

            </h2>

            <p className="mt-6 max-w-2xl leading-relaxed text-white/70">

              AgriLanka retrieves agricultural
              information through the CROPIX API
              provided by the Department of
              Agriculture, Sri Lanka.

            </p>

            <div className="mt-8 grid max-w-3xl gap-4 sm:grid-cols-3">

              {[
                {
                  icon: Layers,
                  title: '6 Datasets',
                  description: 'Explorer datasets',
                },
                {
                  icon: Database,
                  title: 'REST API',
                  description: 'Data integration',
                },
                {
                  icon: ShieldCheck,
                  title: 'Official Source',
                  description: 'Department of Agriculture',
                },
              ].map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-white/10 p-5"
                  >

                    <Icon
                      size={23}
                      className="text-[#D9ED92]"
                    />

                    <p className="mt-4 font-bold">
                      {item.title}
                    </p>

                    <p className="mt-2 text-xs text-white/60">
                      {item.description}
                    </p>

                  </div>
                )
              })}

            </div>

            <a
              href="https://apiweb.doa.gov.lk"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#D9ED92] px-6 py-4 text-sm font-semibold text-[#123D2B] hover:bg-white"
            >

              Explore API Documentation

              <ExternalLink size={17} />

            </a>

          </div>

        </div>

      </section>

      {/* Technology stack */}

      <TechnologyStack />

      {/* Academic project disclaimer */}

      <section className="mx-auto max-w-7xl px-6 pb-20">

        <div className="rounded-3xl border border-gray-200 bg-white p-8 md:p-10">

          <div className="flex flex-wrap items-start gap-5">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E8F0E3]">

              <GraduationCap
                size={30}
                className="text-[#4C956C]"
              />

            </div>

            <div className="min-w-0 flex-1">

              <h2 className="text-2xl font-bold text-[#123D2B]">
                Academic Project
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-gray-500">

                AgriLanka was developed as an academic
                Agricultural Information System project
                to demonstrate frontend development,
                REST API integration, responsive design,
                data visualization and software
                engineering principles.

              </p>

              <p className="mt-4 text-sm leading-relaxed text-gray-500">

                This platform is not an official
                government service. Information is
                presented as supplied by the source API.
                Missing or incomplete data is identified
                where possible.

              </p>

              <p className="mt-4 text-sm leading-relaxed text-gray-500">

                Agricultural decisions should be verified
                with qualified agricultural professionals
                and current official recommendations.

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Final CTA */}

      <section className="bg-[#E8F0E3] px-6 py-20 text-center">

        <Sprout
          size={42}
          className="mx-auto mb-6 text-[#4C956C]"
        />

        <h2 className="text-3xl font-bold text-[#123D2B] md:text-4xl">

          Start Exploring Agricultural Intelligence

        </h2>

        <p className="mx-auto mt-4 max-w-xl text-gray-500">

          Discover agricultural information through
          our interactive dashboard and data tools.

        </p>

        <Link
          to="/dashboard"
          className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#123D2B] px-7 py-4 font-semibold text-white transition-colors hover:bg-[#286447]"
        >

          Open Dashboard

          <ArrowRight size={19} />

        </Link>

      </section>

    </main>
  )
}