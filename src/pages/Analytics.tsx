import { useMemo, useState } from 'react'

import {
  Sprout,
  Layers,
  MapPin,
  CalendarDays,
  ChartPie,
  ChartColumn,
  ChartNoAxesCombined,
  Database,
  RefreshCw,
  LoaderCircle,
  AlertCircle,
  Activity,
  Download,
} from 'lucide-react'

import { motion } from 'motion/react'

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'

import useAnalytics from '../hooks/useAnalytics'
import useTranslation from '../hooks/useTranslation'

import AnalyticsStatCard from '../components/AnalyticsStatCard'
import ChartCard from '../components/ChartCard'

import {
  CHART_COLORS,
  getCropCategoryDistribution,
  getCropTypeDistribution,
  getProvinceDistribution,
  getSeasonDistribution,
  getSeasonStatusDistribution,
  getAnnualSeasonDistribution,
  getCropDataCompleteness,
} from '../utils/analyticsUtils'

import {
  analyticsTranslations,
} from '../i18n/analyticsTranslations'

import {
  seasonTranslations,
  localizeSeasonType,
  localizeSeasonStatus,
} from '../i18n/seasonTranslations'

import { localizeAnalyticsLabel } from '../i18n/analyticsLabels'

const tooltipStyle = {
  borderRadius: '12px',
  border: '1px solid #E5E7EB',
  backgroundColor: '#FFFFFF',
  fontSize: '13px',
  color: '#123D2B',
}

export default function Analytics() {
  const { language } = useTranslation()

  const text = analyticsTranslations[language]
  const seasonText = seasonTranslations[language]

  const {
    crops,
    categories,
    subCategories,
    provinces,
    districts,
    seasons,
    loading,
    error,
    refresh,
  } = useAnalytics()

  const [yearRange, setYearRange] =
    useState('all')

  const cropCategories = useMemo(
    () =>
      getCropCategoryDistribution(
        crops,
        categories
      ),
    [crops, categories]
  )

  const cropTypes = useMemo(
    () => getCropTypeDistribution(crops),
    [crops]
  )

  const provinceData = useMemo(
    () =>
      getProvinceDistribution(
        provinces,
        districts
      ),
    [provinces, districts]
  )

  const seasonData = useMemo(
    () => getSeasonDistribution(seasons),
    [seasons]
  )

  const seasonStatuses = useMemo(
    () => getSeasonStatusDistribution(seasons),
    [seasons]
  )

  const annualSeasons = useMemo(
    () => getAnnualSeasonDistribution(seasons),
    [seasons]
  )

  const completeness = useMemo(
    () => getCropDataCompleteness(crops),
    [crops]
  )

  const localizedSeasonData = seasonData.map(
    (item) => ({
      ...item,
      name: item.name === 'Other' ? localizeAnalyticsLabel(item.name, language) : localizeSeasonType(
        item.name,
        language
      ),
    })
  )

  const localizedSeasonStatuses =
    seasonStatuses.map((item) => ({
      ...item,
      name: localizeSeasonStatus(
        item.name,
        language
      ),
    }))

  const currentYear = new Date().getFullYear()

  const filteredAnnualSeasons =
    annualSeasons.filter((item) => {
      const year = Number(item.year)

      if (yearRange === 'historical') {
        return year < currentYear
      }

      if (yearRange === 'future') {
        return year >= currentYear
      }

      return true
    })

  const coverageData = [
    {
      name: text.crops,
      value: crops.length,
    },
    {
      name: text.seasons,
      value: seasons.length,
    },
    {
      name: text.districts,
      value: districts.length,
    },
    {
      name: text.provinces,
      value: provinces.length,
    },
    {
      name: text.subcategories,
      value: subCategories.length,
    },
    {
      name: text.categories,
      value: categories.length,
    },
  ]

  const stats = [
    {
      title: text.totalCrops,
      value: crops.length,
      description: text.cropsDescription,
      icon: Sprout,
    },
    {
      title: text.cropCategories,
      value: categories.length,
      description: text.categoriesDescription,
      icon: Layers,
    },
    {
      title: text.districts,
      value: districts.length,
      description: text.districtsDescription,
      icon: MapPin,
    },
    {
      title: text.agriculturalSeasons,
      value: seasons.length,
      description: text.seasonsDescription,
      icon: CalendarDays,
    },
  ]

  function downloadReport() {
    const report = {
      generatedAt: new Date().toISOString(),

      source: 'Department of Agriculture, Sri Lanka',

      summary: {
        crops: crops.length,
        categories: categories.length,
        subCategories: subCategories.length,
        provinces: provinces.length,
        districts: districts.length,
        seasons: seasons.length,
      },

      cropCategories,
      cropTypes,
      provinceData,
      seasonData,
      seasonStatuses,
      annualSeasons,
      completeness,
    }

    const blob = new Blob(
      [JSON.stringify(report, null, 2)],
      { type: 'application/json' }
    )

    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')

    link.href = url
    link.download = 'agrinova-analytics.json'

    document.body.appendChild(link)
    link.click()
    link.remove()

    setTimeout(
      () => URL.revokeObjectURL(url),
      1000
    )
  }

  return (
    <main className="min-h-screen bg-[#F6F8F2]">

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">

        {/* Page header */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-5"
        >

          <div className="min-w-0">

            <p className="mb-3 text-xs font-semibold tracking-wider text-[#4C956C]">
              {text.tagline}
            </p>

            <h1 className="text-4xl font-bold text-[#123D2B] md:text-5xl">
              {text.heading}
            </h1>

            <p className="mt-3 max-w-2xl leading-relaxed text-gray-500">
              {text.description}
            </p>

          </div>

          <div className="flex flex-wrap gap-3">

            <button
              type="button"
              onClick={refresh}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-medium hover:bg-gray-50 disabled:opacity-50"
            >

              <RefreshCw
                size={17}
                className={loading ? 'animate-spin' : ''}
              />

              {text.refresh}

            </button>

            <button
              type="button"
              onClick={downloadReport}
              disabled={loading || Boolean(error)}
              className="flex items-center gap-2 rounded-xl bg-[#123D2B] px-5 py-3 text-sm font-medium text-white hover:bg-[#286447] disabled:opacity-50"
            >

              <Download size={17} />

              {text.exportReport}

            </button>

          </div>

        </motion.div>

        {/* Loading state */}

        {loading && (
          <div
            role="status"
            className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center"
          >

            <LoaderCircle
              size={44}
              className="animate-spin text-[#4C956C]"
            />

            <p className="text-gray-500">
              {text.loading}
            </p>

          </div>
        )}

        {/* Error state */}

        {!loading && error && (
          <div
            role="alert"
            className="rounded-3xl border border-red-100 bg-white p-12 text-center"
          >

            <AlertCircle
              size={48}
              className="mx-auto text-red-500"
            />

            <h2 className="mt-4 text-xl font-bold">
              {text.error}
            </h2>

            <p className="mt-3 text-gray-500">
              {text.errorDescription}
            </p>

            <button
              type="button"
              onClick={refresh}
              className="mt-6 rounded-xl bg-[#123D2B] px-6 py-3 text-white"
            >
              {text.retry}
            </button>

          </div>
        )}

        {!loading && !error && (
          <>

            {/* Statistics */}

            <section className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

              {stats.map((stat, index) => (
                <AnalyticsStatCard
                  key={index}
                  {...stat}
                  index={index}
                />
              ))}

            </section>

            {/* Analytics banner */}

            <section className="page-banner relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-[#123D2B] to-[#286447] p-8 text-white">

              <ChartNoAxesCombined
                size={220}
                strokeWidth={0.7}
                className="pointer-events-none absolute -bottom-10 right-0 text-white/10"
              />

              <div className="relative z-10">

                <p className="text-xs font-semibold tracking-widest text-[#D9ED92]">
                  {text.overview}
                </p>

                <h2 className="mt-4 text-3xl font-bold">
                  {text.overviewHeading}
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70">
                  {text.overviewDescription}
                </p>

                <div className="mt-7 flex flex-wrap gap-8">

                  <div>

                    <p className="text-3xl font-bold text-[#D9ED92]">
                      {provinces.length}
                    </p>

                    <p className="mt-1 text-xs text-white/70">
                      {text.provinces}
                    </p>

                  </div>

                  <div>

                    <p className="text-3xl font-bold text-[#D9ED92]">
                      {subCategories.length}
                    </p>

                    <p className="mt-1 text-xs text-white/70">
                      {text.cropSubcategories}
                    </p>

                  </div>

                  <div>

                    <p className="text-3xl font-bold text-[#D9ED92]">
                      {
                        seasonStatuses.find(
                          (item) =>
                            item.name === 'Active'
                        )?.value || 0
                      }
                    </p>

                    <p className="mt-1 text-xs text-white/70">
                      {text.activeSeasons}
                    </p>

                  </div>

                </div>

              </div>

            </section>

            {/* Crop analytics */}

            <div className="grid gap-6 xl:grid-cols-2">

              <ChartCard
                title={text.categoryDistribution}
                description={text.categoryDistributionDescription}
                icon={ChartColumn}
              >

                <ResponsiveContainer
                  width="100%"
                  height={340}
                >

                  <BarChart
                    data={cropCategories.map((item) => ({ ...item, name: localizeAnalyticsLabel(item.name, language) }))}
                    layout="vertical"
                    margin={{
                      top: 10,
                      right: 20,
                      bottom: 10,
                      left: 15,
                    }}
                  >

                    <CartesianGrid
                      strokeDasharray="3 3"
                      horizontal={false}
                      stroke="#E5E7EB"
                    />

                    <XAxis
                      type="number"
                      allowDecimals={false}
                      tick={{ fontSize: 11 }}
                    />

                    <YAxis
                      type="category"
                      dataKey="name"
                      width={115}
                      tick={{ fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <Tooltip
                      contentStyle={tooltipStyle}
                    />

                    <Bar
                      dataKey="value"
                      name={text.crops}
                      radius={[0, 6, 6, 0]}
                    >

                      {cropCategories.map(
                        (item, index) => (
                          <Cell
                            key={localizeAnalyticsLabel(item.name, language)}
                            fill={
                              CHART_COLORS[
                                index % CHART_COLORS.length
                              ]
                            }
                          />
                        )
                      )}

                    </Bar>

                  </BarChart>

                </ResponsiveContainer>

              </ChartCard>

              {/* Crop type distribution */}

              <ChartCard
                title={text.typeDistribution}
                description={text.typeDistributionDescription}
                icon={ChartPie}
              >

                <ResponsiveContainer
                  width="100%"
                  height={340}
                >

                  <PieChart>

                    <Pie
                      data={cropTypes.map((item) => ({ ...item, name: localizeAnalyticsLabel(item.name, language) }))}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={65}
                      outerRadius={105}
                      paddingAngle={3}
                    >

                      {cropTypes.map(
                        (item, index) => (
                          <Cell
                            key={localizeAnalyticsLabel(item.name, language)}
                            fill={
                              CHART_COLORS[
                                index % CHART_COLORS.length
                              ]
                            }
                          />
                        )
                      )}

                    </Pie>

                    <Tooltip
                      contentStyle={tooltipStyle}
                    />

                    <Legend
                      iconType="circle"
                      wrapperStyle={{
                        fontSize: '12px',
                      }}
                    />

                  </PieChart>

                </ResponsiveContainer>

              </ChartCard>

              {/* Regional distribution */}

              <ChartCard
                title={text.regionalDistribution}
                description={text.regionalDistributionDescription}
                icon={MapPin}
              >

                <ResponsiveContainer
                  width="100%"
                  height={340}
                >

                  <BarChart
                    data={provinceData}
                    layout="vertical"
                    margin={{ right: 20 }}
                  >

                    <CartesianGrid
                      strokeDasharray="3 3"
                      horizontal={false}
                      stroke="#E5E7EB"
                    />

                    <XAxis
                      type="number"
                      allowDecimals={false}
                      tick={{ fontSize: 11 }}
                    />

                    <YAxis
                      type="category"
                      dataKey="name"
                      width={115}
                      tick={{ fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <Tooltip
                      contentStyle={tooltipStyle}
                    />

                    <Bar
                      dataKey="value"
                      name={text.districts}
                      fill="#4C956C"
                      radius={[0, 6, 6, 0]}
                    />

                  </BarChart>

                </ResponsiveContainer>

              </ChartCard>

              {/* Agricultural season distribution */}

              <ChartCard
                title={text.seasonDistribution}
                description={text.seasonDistributionDescription}
                icon={CalendarDays}
              >

                <ResponsiveContainer
                  width="100%"
                  height={340}
                >

                  <PieChart>

                    <Pie
                      data={localizedSeasonData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={65}
                      outerRadius={105}
                      paddingAngle={3}
                    >

                      {seasonData.map((item) => (
                        <Cell
                          key={localizeAnalyticsLabel(item.name, language)}
                          fill={
                            item.name === 'Maha'
                              ? '#4C956C'
                              : item.name === 'Yala'
                                ? '#E7B75B'
                                : '#94A3B8'
                          }
                        />
                      ))}

                    </Pie>

                    <Tooltip
                      contentStyle={tooltipStyle}
                    />

                    <Legend
                      iconType="circle"
                      wrapperStyle={{
                        fontSize: '12px',
                      }}
                    />

                  </PieChart>

                </ResponsiveContainer>

              </ChartCard>

            </div>

            {/* Annual season analytics */}

            <div className="mt-6">

              <ChartCard
                title={text.annualRecords}
                description={text.annualRecordsDescription}
                icon={ChartNoAxesCombined}
              >

                <div className="mb-6 flex justify-end">

                  <select
                    aria-label={text.yearRange}
                    value={yearRange}
                    onChange={(event) =>
                      setYearRange(event.target.value)
                    }
                    className="max-w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#4C956C]"
                  >

                    <option value="all">
                      {text.allYears}
                    </option>

                    <option value="historical">
                      {text.previousYears}
                    </option>

                    <option value="future">
                      {text.futureYears}
                    </option>

                  </select>

                </div>

                <ResponsiveContainer
                  width="100%"
                  height={340}
                >

                  <BarChart
                    data={filteredAnnualSeasons}
                  >

                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#E5E7EB"
                    />

                    <XAxis
                      dataKey="year"
                      tick={{ fontSize: 11 }}
                      minTickGap={18}
                    />

                    <YAxis
                      allowDecimals={false}
                      tick={{ fontSize: 11 }}
                    />

                    <Tooltip
                      contentStyle={tooltipStyle}
                    />

                    <Legend
                      iconType="circle"
                      wrapperStyle={{
                        fontSize: '12px',
                      }}
                    />

                    <Bar
                      dataKey="Maha"
                      name={seasonText.maha}
                      fill="#4C956C"
                      radius={[4, 4, 0, 0]}
                    />

                    <Bar
                      dataKey="Yala"
                      name={seasonText.yala}
                      fill="#E7B75B"
                      radius={[4, 4, 0, 0]}
                    />

                  </BarChart>

                </ResponsiveContainer>

              </ChartCard>

            </div>

            {/* Additional analytics */}

            <div className="mt-6 grid gap-6 xl:grid-cols-2">

              <ChartCard
                title={text.coverage}
                description={text.coverageDescription}
                icon={Database}
              >

                <ResponsiveContainer
                  width="100%"
                  height={320}
                >

                  <BarChart
                    data={coverageData}
                    layout="vertical"
                    margin={{ right: 20 }}
                  >

                    <CartesianGrid
                      strokeDasharray="3 3"
                      horizontal={false}
                      stroke="#E5E7EB"
                    />

                    <XAxis
                      type="number"
                      allowDecimals={false}
                      tick={{ fontSize: 11 }}
                    />

                    <YAxis
                      type="category"
                      dataKey="name"
                      width={language === 'en' ? 100 : 135}
                      tick={{ fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <Tooltip
                      contentStyle={tooltipStyle}
                    />

                    <Bar
                      dataKey="value"
                      name={text.records}
                      radius={[0, 6, 6, 0]}
                    >

                      {coverageData.map(
                        (item, index) => (
                          <Cell
                            key={localizeAnalyticsLabel(item.name, language)}
                            fill={
                              CHART_COLORS[
                                index % CHART_COLORS.length
                              ]
                            }
                          />
                        )
                      )}

                    </Bar>

                  </BarChart>

                </ResponsiveContainer>

              </ChartCard>

              {/* Season status overview */}

              <ChartCard
                title={text.statusOverview}
                description={text.statusDescription}
                icon={Activity}
              >

                <ResponsiveContainer
                  width="100%"
                  height={320}
                >

                  <PieChart>

                    <Pie
                      data={localizedSeasonStatuses}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={65}
                      outerRadius={105}
                      paddingAngle={3}
                    >

                      {seasonStatuses.map((item) => (
                        <Cell
                          key={localizeAnalyticsLabel(item.name, language)}
                          fill={
                            item.name === 'Active'
                              ? '#4C956C'
                              : item.name === 'Upcoming'
                                ? '#E7B75B'
                                : '#94A3B8'
                          }
                        />
                      ))}

                    </Pie>

                    <Tooltip
                      contentStyle={tooltipStyle}
                    />

                    <Legend
                      iconType="circle"
                      wrapperStyle={{
                        fontSize: '12px',
                      }}
                    />

                  </PieChart>

                </ResponsiveContainer>

              </ChartCard>

            </div>

            {/* Crop data completeness */}

            <div className="mt-6">

              <ChartCard
                title={text.completeness}
                description={text.completenessDescription}
                icon={Database}
              >

                <div className="space-y-6">

                  {completeness.map((item) => (
                    <div key={localizeAnalyticsLabel(item.name, language)}>

                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">

                        <span className="text-sm font-medium text-[#123D2B]">
                          {localizeAnalyticsLabel(item.name, language)}
                        </span>

                        <span className="text-xs text-gray-500">

                          {item.available} / {crops.length}

                          {' â€” '}

                          {item.percentage}%

                        </span>

                      </div>

                      <div
                        role="progressbar"
                        aria-label={localizeAnalyticsLabel(item.name, language)}
                        aria-valuenow={item.percentage}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="h-3 overflow-hidden rounded-full bg-gray-100"
                      >

                        <motion.div
                          initial={{ width: 0 }}
                          animate={{
                            width: `${item.percentage}%`,
                          }}
                          transition={{ duration: 0.8 }}
                          className="h-full rounded-full bg-gradient-to-r from-[#4C956C] to-[#83B692]"
                        />

                      </div>

                    </div>
                  ))}

                </div>

              </ChartCard>

            </div>

            {/* Official source information */}

            <section className="mt-8 rounded-2xl bg-[#E8F0E3] p-6">

              <div className="flex items-center gap-3">

                <Database
                  size={22}
                  className="shrink-0 text-[#4C956C]"
                />

                <h3 className="font-bold text-[#123D2B]">
                  {text.source}
                </h3>

              </div>

              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {text.sourceDescription}
              </p>

              <a
                href="https://apiweb.doa.gov.lk"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-semibold text-[#4C956C] underline"
              >
                {text.visitPortal}
              </a>

            </section>

          </>
        )}

      </div>

    </main>
  )
}
