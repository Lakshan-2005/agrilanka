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

const tooltipStyle = {
  borderRadius: '12px',
  border: '1px solid #E5E7EB',
  backgroundColor: '#FFFFFF',
  fontSize: '13px',
}

export default function Analytics() {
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
      name: 'Crops',
      value: crops.length,
    },
    {
      name: 'Seasons',
      value: seasons.length,
    },
    {
      name: 'Districts',
      value: districts.length,
    },
    {
      name: 'Provinces',
      value: provinces.length,
    },
    {
      name: 'Subcategories',
      value: subCategories.length,
    },
    {
      name: 'Categories',
      value: categories.length,
    },
  ]

  const stats = [
    {
      title: 'Total Crops',
      value: crops.length,
      description: 'Registered agricultural crops',
      icon: Sprout,
    },
    {
      title: 'Crop Categories',
      value: categories.length,
      description: 'Agricultural crop classifications',
      icon: Layers,
    },
    {
      title: 'Districts',
      value: districts.length,
      description: 'Administrative district coverage',
      icon: MapPin,
    },
    {
      title: 'Agricultural Seasons',
      value: seasons.length,
      description: 'Historical and scheduled seasons',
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
    link.download = 'agrilanka-analytics.json'

    document.body.appendChild(link)
    link.click()
    link.remove()

    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <main className="min-h-screen bg-[#F6F8F2]">

      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* Page header */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-5"
        >

          <div>

            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#4C956C]">
              AGRICULTURAL DATA ANALYTICS
            </p>

            <h1 className="text-4xl font-bold text-[#123D2B] md:text-5xl">
              Advanced Analytics
            </h1>

            <p className="mt-3 text-gray-500">
              Discover insights from Sri Lanka's
              agricultural data ecosystem.
            </p>

          </div>

          <div className="flex flex-wrap gap-3">

            <button
              onClick={refresh}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-medium hover:bg-gray-50 disabled:opacity-50"
            >

              <RefreshCw
                size={17}
                className={loading ? 'animate-spin' : ''}
              />

              Refresh

            </button>

            <button
              onClick={downloadReport}
              disabled={loading || Boolean(error)}
              className="flex items-center gap-2 rounded-xl bg-[#123D2B] px-5 py-3 text-sm font-medium text-white hover:bg-[#286447] disabled:opacity-50"
            >

              <Download size={17} />

              Export Report

            </button>

          </div>

        </motion.div>

        {/* Loading state */}

        {loading && (
          <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">

            <LoaderCircle
              size={44}
              className="animate-spin text-[#4C956C]"
            />

            <p className="text-gray-500">
              Preparing agricultural analytics...
            </p>

          </div>
        )}

        {/* Error state */}

        {!loading && error && (
          <div className="rounded-3xl border border-red-100 bg-white p-12 text-center">

            <AlertCircle
              size={48}
              className="mx-auto text-red-500"
            />

            <h2 className="mt-4 text-xl font-bold">
              Unable to load analytics
            </h2>

            <p className="mt-3 text-gray-500">
              {error}
            </p>

            <button
              onClick={refresh}
              className="mt-6 rounded-xl bg-[#123D2B] px-6 py-3 text-white"
            >
              Try Again
            </button>

          </div>
        )}

        {!loading && !error && (
          <>

            {/* Statistics */}

            <section className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

              {stats.map((stat, index) => (
                <AnalyticsStatCard
                  key={stat.title}
                  {...stat}
                  index={index}
                />
              ))}

            </section>

            {/* Analytics banner */}

            <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-[#123D2B] to-[#286447] p-8 text-white">

              <ChartNoAxesCombined
                size={220}
                strokeWidth={0.7}
                className="pointer-events-none absolute -bottom-10 right-0 text-white/10"
              />

              <div className="relative z-10">

                <p className="text-xs font-semibold tracking-widest text-[#D9ED92]">
                  AGRICULTURAL DATA OVERVIEW
                </p>

                <h2 className="mt-4 text-3xl font-bold">
                  Data-driven agricultural insights
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70">
                  Explore crop classifications,
                  geographical coverage and agricultural
                  season records from the official
                  Department of Agriculture API.
                </p>

                <div className="mt-7 flex flex-wrap gap-8">

                  <div>
                    <p className="text-3xl font-bold text-[#D9ED92]">
                      {provinces.length}
                    </p>

                    <p className="mt-1 text-xs text-white/70">
                      Provinces
                    </p>
                  </div>

                  <div>
                    <p className="text-3xl font-bold text-[#D9ED92]">
                      {subCategories.length}
                    </p>

                    <p className="mt-1 text-xs text-white/70">
                      Crop Subcategories
                    </p>
                  </div>

                  <div>
                    <p className="text-3xl font-bold text-[#D9ED92]">
                      {
                        seasonStatuses.find(
                          (item) => item.name === 'Active'
                        )?.value || 0
                      }
                    </p>

                    <p className="mt-1 text-xs text-white/70">
                      Active Seasons
                    </p>
                  </div>

                </div>

              </div>

            </section>

            {/* Crop analytics */}

            <div className="grid gap-6 xl:grid-cols-2">

              <ChartCard
                title="Crop Category Distribution"
                description="Number of crops in each agricultural category"
                icon={ChartColumn}
              >

                <ResponsiveContainer
                  width="100%"
                  height={340}
                >

                  <BarChart
                    data={cropCategories}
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
                      name="Crops"
                      radius={[0, 6, 6, 0]}
                    >

                      {cropCategories.map((item, index) => (
                        <Cell
                          key={item.name}
                          fill={
                            CHART_COLORS[
                              index % CHART_COLORS.length
                            ]
                          }
                        />
                      ))}

                    </Bar>

                  </BarChart>

                </ResponsiveContainer>

              </ChartCard>

              <ChartCard
                title="Crop Type Distribution"
                description="Breakdown by agricultural crop type"
                icon={ChartPie}
              >

                <ResponsiveContainer
                  width="100%"
                  height={340}
                >

                  <PieChart>

                    <Pie
                      data={cropTypes}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={65}
                      outerRadius={105}
                      paddingAngle={3}
                    >

                      {cropTypes.map((item, index) => (
                        <Cell
                          key={item.name}
                          fill={
                            CHART_COLORS[
                              index % CHART_COLORS.length
                            ]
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

              {/* Geography analytics */}

              <ChartCard
                title="Regional Distribution"
                description="Administrative districts by province"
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
                      name="Districts"
                      fill="#4C956C"
                      radius={[0, 6, 6, 0]}
                    />

                  </BarChart>

                </ResponsiveContainer>

              </ChartCard>

              {/* Season distribution */}

              <ChartCard
                title="Agricultural Season Distribution"
                description="Maha and Yala season records"
                icon={CalendarDays}
              >

                <ResponsiveContainer
                  width="100%"
                  height={340}
                >

                  <PieChart>

                    <Pie
                      data={seasonData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={65}
                      outerRadius={105}
                      paddingAngle={3}
                    >

                      {seasonData.map((item) => (
                        <Cell
                          key={item.name}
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

                    <Legend iconType="circle" />

                  </PieChart>

                </ResponsiveContainer>

              </ChartCard>

            </div>

            {/* Annual season analytics */}

            <div className="mt-6">

              <ChartCard
                title="Annual Agricultural Season Records"
                description="Number of Maha and Yala seasons by starting year"
                icon={ChartNoAxesCombined}
              >

                <div className="mb-6 flex justify-end">

                  <select
                    aria-label="Season year range"
                    value={yearRange}
                    onChange={(event) =>
                      setYearRange(event.target.value)
                    }
                    className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#4C956C]"
                  >

                    <option value="all">
                      All Years
                    </option>

                    <option value="historical">
                      Previous Years
                    </option>

                    <option value="future">
                      Current and Future Years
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

                    <Legend iconType="circle" />

                    <Bar
                      dataKey="Maha"
                      fill="#4C956C"
                      radius={[4, 4, 0, 0]}
                    />

                    <Bar
                      dataKey="Yala"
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
                title="Agricultural Data Coverage"
                description="Available records across API datasets"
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
                      width={100}
                      tick={{ fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <Tooltip
                      contentStyle={tooltipStyle}
                    />

                    <Bar
                      dataKey="value"
                      name="Records"
                      radius={[0, 6, 6, 0]}
                    >

                      {coverageData.map((item, index) => (
                        <Cell
                          key={item.name}
                          fill={
                            CHART_COLORS[
                              index % CHART_COLORS.length
                            ]
                          }
                        />
                      ))}

                    </Bar>

                  </BarChart>

                </ResponsiveContainer>

              </ChartCard>

              <ChartCard
                title="Season Status Overview"
                description="Completed, active and upcoming season records"
                icon={Activity}
              >

                <ResponsiveContainer
                  width="100%"
                  height={320}
                >

                  <PieChart>

                    <Pie
                      data={seasonStatuses}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={65}
                      outerRadius={105}
                      paddingAngle={3}
                    >

                      {seasonStatuses.map((item, index) => (
                        <Cell
                          key={item.name}
                          fill={
                            [
                              '#94A3B8',
                              '#4C956C',
                              '#E7B75B',
                            ][index]
                          }
                        />
                      ))}

                    </Pie>

                    <Tooltip
                      contentStyle={tooltipStyle}
                    />

                    <Legend iconType="circle" />

                  </PieChart>

                </ResponsiveContainer>

              </ChartCard>

            </div>

            {/* Data completeness */}

            <div className="mt-6">

              <ChartCard
                title="Crop Data Completeness"
                description="Percentage of crop records containing each information field"
                icon={Database}
              >

                <div className="space-y-6">

                  {completeness.map((item) => (
                    <div key={item.name}>

                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">

                        <span className="text-sm font-medium text-[#123D2B]">
                          {item.name}
                        </span>

                        <span className="text-xs text-gray-500">
                          {item.available} / {crops.length}
                          {' — '}
                          {item.percentage}%
                        </span>

                      </div>

                      <div
                        role="progressbar"
                        aria-label={item.name}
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

            {/* Source information */}

            <section className="mt-8 rounded-2xl bg-[#E8F0E3] p-6">

              <div className="flex items-center gap-3">

                <Database
                  size={22}
                  className="text-[#4C956C]"
                />

                <h3 className="font-bold text-[#123D2B]">
                  Data Source & Methodology
                </h3>

              </div>

              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                All statistics are calculated from
                agricultural records retrieved through
                the official CROPIX API provided by
                the Department of Agriculture,
                Sri Lanka. These visualizations describe
                available records and classifications,
                not agricultural production volumes,
                crop yields or economic performance.
                Data completeness measures field
                availability, not accuracy.
              </p>

              <a
                href="https://apiweb.doa.gov.lk"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-semibold text-[#4C956C] underline"
              >
                Visit Official API Portal
              </a>

            </section>

          </>
        )}

      </div>

    </main>
  )
}