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
import useTranslation from '../hooks/useTranslation'

import {
  aboutTranslations,
} from '../i18n/aboutTranslations'

const missionIcons = [
  Database,
  ChartNoAxesCombined,
  Sprout,
]

const featureIcons = [
  Sprout,
  Map,
  CalendarDays,
  ChartNoAxesCombined,
  Search,
  Download,
]

const featurePaths = [
  '/crops',
  '/regions',
  '/seasons',
  '/dashboard/analytics',
  '/dashboard/data-explorer',
  '/dashboard/data-explorer',
]

export default function About() {
  const { language } = useTranslation()

  const text = aboutTranslations[language]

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
      label: text.crops,
    },
    {
      icon: Map,
      value: provinces.length,
      label: text.provinces,
    },
    {
      icon: MapPin,
      value: districts.length,
      label: text.districts,
    },
    {
      icon: CalendarDays,
      value: seasons.length,
      label: text.seasons,
    },
  ]

  const sourceDetails = [
    {
      icon: Layers,
      title: text.datasets,
      description: text.explorerDatasets,
    },
    {
      icon: Database,
      title: 'REST API',
      description: text.integration,
    },
    {
      icon: ShieldCheck,
      title: text.official,
      description: text.department,
    },
  ]

  return (
    <main className="min-h-screen bg-[#F6F8F2]">

      {/* Hero */}

      <AboutHero />

      {/* Live statistics */}

      <section className="relative z-20 mx-auto -mt-10 max-w-7xl px-4 sm:px-6">

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

          {statistics.map((statistic, index) => {
            const Icon = statistic.icon

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="min-w-0 rounded-2xl border border-gray-200 bg-white p-4 text-center shadow-lg sm:p-6"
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

                <p className="mt-2 break-words text-sm leading-relaxed text-gray-500">
                  {statistic.label}
                </p>

              </motion.div>
            )
          })}

        </div>

        {!loading && error && (
          <div
            role="alert"
            className="mt-5 flex flex-wrap items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-500"
          >

            <AlertCircle size={18} />

            {text.error}

            <button
              type="button"
              onClick={refresh}
              className="flex items-center gap-2 font-semibold text-[#4C956C]"
            >

              <RefreshCw size={15} />

              {text.retry}

            </button>

          </div>
        )}

      </section>

      {/* Project introduction */}

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2">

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

          <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">

            <p className="text-xs text-white/70">
              {text.intelligence}
            </p>

            <p className="mt-2 text-lg font-bold text-white">
              {text.slogan}
            </p>

          </div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="min-w-0"
        >

          <p className="text-xs font-semibold tracking-wider text-[#4C956C]">
            {text.about}
          </p>

          <h2 className="mt-4 text-4xl font-bold leading-tight text-[#123D2B] md:text-5xl">

            {text.heading}

          </h2>

          <p className="mt-6 leading-relaxed text-gray-500">

            {text.introduction}

          </p>

          <p className="mt-5 leading-relaxed text-gray-500">

            {text.introduction2}

          </p>

          <div className="mt-8 space-y-4">

            {text.highlights.map((item) => (

              <div
                key={item}
                className="flex items-start gap-3"
              >

                <ShieldCheck
                  size={20}
                  className="shrink-0 text-[#4C956C]"
                />

                <span className="text-sm leading-relaxed text-gray-600">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </motion.div>

      </section>

      {/* Mission */}

      <section className="border-y border-gray-200 bg-white py-20">

        <div className="mx-auto max-w-7xl px-4 sm:px-6">

          <div className="mb-12 text-center">

            <p className="text-xs font-semibold tracking-wider text-[#4C956C]">
              {text.missionTag}
            </p>

            <h2 className="mt-4 text-4xl font-bold text-[#123D2B]">
              {text.missionHeading}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-gray-500">

              {text.missionDescription}

            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {text.missions.map((mission, index) => (

              <MissionCard
                key={index}
                icon={missionIcons[index]}
                title={mission.title}
                description={mission.description}
                index={index}
              />

            ))}

          </div>

        </div>

      </section>

      {/* Platform features */}

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">

        <div className="mb-12 text-center">

          <p className="text-xs font-semibold tracking-wider text-[#4C956C]">
            {text.featureTag}
          </p>

          <h2 className="mt-4 text-4xl font-bold text-[#123D2B]">
            {text.featureHeading}
          </h2>

          <p className="mt-4 leading-relaxed text-gray-500">

            {text.featureDescription}

          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {text.features.map((feature, index) => {
            const Icon = featureIcons[index]

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex min-w-0 flex-col rounded-3xl border border-gray-200 bg-white p-7 shadow-sm"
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
                  to={featurePaths[index]}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#4C956C] hover:underline"
                >

                  {text.exploreFeature}

                  <ArrowRight
                    size={17}
                    className="shrink-0"
                  />

                </Link>

              </motion.div>
            )
          })}

        </div>

      </section>

      {/* Official API */}

      <section className="mx-auto max-w-7xl px-4 sm:px-6">

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#123D2B] to-[#286447] p-6 text-white sm:p-8 md:p-14">

          <Database
            size={300}
            strokeWidth={0.5}
            className="pointer-events-none absolute -bottom-16 -right-10 text-white/10"
          />

          <div className="relative z-10">

            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-[#D9ED92]">

              <Globe
                size={15}
                className="shrink-0"
              />

              {text.officialSource}

            </div>

            <h2 className="mt-6 max-w-3xl text-3xl font-bold md:text-5xl">

              {text.sourceHeading}

            </h2>

            <p className="mt-6 max-w-2xl leading-relaxed text-white/70">

              {text.sourceDescription}

            </p>

            <div className="mt-8 grid max-w-3xl gap-4 sm:grid-cols-3">

              {sourceDetails.map((item, index) => {
                const Icon = item.icon

                return (
                  <div
                    key={index}
                    className="min-w-0 rounded-2xl border border-white/10 bg-white/10 p-5"
                  >

                    <Icon
                      size={23}
                      className="text-[#D9ED92]"
                    />

                    <p className="mt-4 font-bold">
                      {item.title}
                    </p>

                    <p className="mt-2 text-xs leading-relaxed text-white/60">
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

              {text.documentation}

              <ExternalLink
                size={17}
                className="shrink-0"
              />

            </a>

          </div>

        </div>

      </section>

      {/* Technology stack */}

      <TechnologyStack />

      {/* Academic project disclaimer */}

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">

        <div className="rounded-3xl border border-gray-200 bg-white p-6 md:p-10">

          <div className="flex flex-wrap items-start gap-5">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E8F0E3]">

              <GraduationCap
                size={30}
                className="text-[#4C956C]"
              />

            </div>

            <div className="min-w-0 flex-1">

              <h2 className="text-2xl font-bold text-[#123D2B]">
                {text.academic}
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-gray-500">

                {text.academicDescription}

              </p>

              <p className="mt-4 text-sm leading-relaxed text-gray-500">

                {text.disclaimer}

              </p>

              <p className="mt-4 text-sm leading-relaxed text-gray-500">

                {text.recommendation}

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

          {text.ctaHeading}

        </h2>

        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-gray-500">

          {text.ctaDescription}

        </p>

        <Link
          to="/dashboard"
          className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#123D2B] px-7 py-4 font-semibold text-white transition-colors hover:bg-[#286447]"
        >

          {text.dashboard}

          <ArrowRight
            size={19}
            className="shrink-0"
          />

        </Link>

      </section>

    </main>
  )
}