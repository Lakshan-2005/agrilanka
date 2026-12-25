
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

import {
  Map,
  MapPin,
  Database,
  Globe,
  RefreshCw,
  LoaderCircle,
  AlertCircle,
  ArrowUpRight,
  Wheat,
  CalendarDays,
  ChartColumn,
  CheckCircle2,
} from 'lucide-react'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

import { useGeography } from '../hooks/useGeography'

const COLORS = [
  '#123D2B',
  '#4C956C',
  '#76A85B',
  '#A7C957',
  '#D9ED92',
  '#E7B75B',
  '#82B6A1',
  '#52796F',
  '#B5C99A',
]

const quickLinks = [
  {
    title: 'Crop Intelligence',
    description: 'Explore agricultural crop information.',
    path: '/dashboard/crops',
    icon: Wheat,
  },
  {
    title: 'Regional Insights',
    description: 'Explore provinces and districts.',
    path: '/dashboard/regions',
    icon: Map,
  },
  {
    title: 'Seasonal Planning',
    description: 'Explore agricultural seasons.',
    path: '/dashboard/seasons',
    icon: CalendarDays,
  },
  {
    title: 'Data Analytics',
    description: 'Explore data visualizations.',
    path: '/dashboard/analytics',
    icon: ChartColumn,
  },
]

export default function Dashboard() {
  const {
    provinces,
    districts,
    loading,
    error,
    refresh,
  } = useGeography()

  const chartData = provinces.map((province) => ({
    name: province.name,
    districts: districts.filter(
      (district) =>
        district.provinceDTO.code === province.code
    ).length,
  }))

  return (
    <div className="mx-auto max-w-[1600px] p-5 md:p-8">

      {/* Welcome banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#123D2B] p-7 text-white md:p-10">

        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#4C956C]/30 blur-3xl" />

        <div className="relative z-10">

          <p className="text-xs font-semibold tracking-widest text-[#D9ED92]">
            AGRILANKA INTELLIGENCE PLATFORM
          </p>

          <h1 className="mt-4 text-3xl font-bold md:text-5xl">
            Agricultural Overview
          </h1>

          <p className="mt-4 max-w-xl leading-relaxed text-white/70">
            Explore Sri Lanka's agricultural landscape
            through official data, regional insights and
            intelligent visualizations.
          </p>

          <Link
            to="/dashboard/regions"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#D9ED92] px-5 py-3 text-sm font-semibold text-[#123D2B] transition hover:bg-white"
          >
            Explore Regions
            <ArrowUpRight size={18} />
          </Link>

        </div>

      </section>

      {/* Section heading */}
      <div className="mb-5 mt-8 flex flex-wrap items-center justify-between gap-4">

        <div>
          <h2 className="text-2xl font-bold text-[#123D2B]">
            Platform Overview
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Official geographical statistics
          </p>
        </div>

        <button
          type="button"
          onClick={refresh}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-green-900/10 bg-white px-4 py-3 text-sm font-medium transition hover:bg-green-50 disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={loading ? 'animate-spin' : ''}
          />
          Refresh Data
        </button>

      </div>

      {/* Loading */}
      {loading ? (

        <div
          role="status"
          className="flex min-h-80 flex-col items-center justify-center gap-4 rounded-2xl bg-white"
        >
          <LoaderCircle
            size={42}
            className="animate-spin text-[#4C956C]"
          />

          <p className="font-medium">
            Loading dashboard data...
          </p>
        </div>

      ) : error ? (

        /* Error */
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-white p-10 text-center"
        >
          <AlertCircle
            size={42}
            className="mx-auto text-red-500"
          />

          <h2 className="mt-4 text-xl font-bold">
            Unable to load dashboard
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {error}
          </p>

          <button
            type="button"
            onClick={refresh}
            className="mt-5 rounded-xl bg-[#123D2B] px-6 py-3 text-white"
          >
            Try Again
          </button>
        </div>

      ) : (

        <>
          {/* Statistics */}
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

            <StatCard
              icon={<Map size={25} />}
              title="Total Provinces"
              value={String(provinces.length).padStart(2, '0')}
              description="Administrative provinces"
            />

            <StatCard
              icon={<MapPin size={25} />}
              title="Total Districts"
              value={String(districts.length).padStart(2, '0')}
              description="District records"
            />

            <StatCard
              icon={<Database size={25} />}
              title="Connected Endpoints"
              value="02"
              description="Verified public APIs"
            />

            <StatCard
              icon={<Globe size={25} />}
              title="Data Provider"
              value="DOA"
              description="Department of Agriculture"
            />

          </div>

          {/* Charts */}
          <div className="mt-7 grid gap-6 xl:grid-cols-5">

            {/* Bar chart */}
            <section className="min-w-0 rounded-2xl border border-green-900/10 bg-white p-5 shadow-sm xl:col-span-3">

              <h2 className="text-xl font-bold text-[#123D2B]">
                District Distribution
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Number of districts in each province
              </p>

              <div className="mt-6 h-[340px] w-full">

                <ResponsiveContainer width="100%" height="100%">

                  <BarChart
                    data={chartData}
                    margin={{
                      top: 10,
                      right: 10,
                      left: -20,
                      bottom: 45,
                    }}
                  >

                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#E5E7EB"
                    />

                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 10 }}
                      angle={-35}
                      textAnchor="end"
                      interval={0}
                      height={75}
                      axisLine={false}
                      tickLine={false}
                    />

                    <YAxis
                      allowDecimals={false}
                      tick={{ fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />

                    <Tooltip
                      cursor={{ fill: '#F6F8F2' }}
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid #E5E7EB',
                      }}
                    />

                    <Bar
                      dataKey="districts"
                      name="Districts"
                      fill="#4C956C"
                      radius={[6, 6, 0, 0]}
                    />

                  </BarChart>

                </ResponsiveContainer>

              </div>

            </section>

            {/* Pie chart */}
            <section className="min-w-0 rounded-2xl border border-green-900/10 bg-white p-5 shadow-sm xl:col-span-2">

              <h2 className="text-xl font-bold text-[#123D2B]">
                Regional Composition
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Share of districts by province
              </p>

              <div className="relative mt-4 h-[250px] w-full">

                <ResponsiveContainer width="100%" height="100%">

                  <PieChart>

                    <Pie
                      data={chartData}
                      dataKey="districts"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={100}
                      paddingAngle={3}
                      stroke="none"
                    >

                      {chartData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}

                    </Pie>

                    <Tooltip />

                  </PieChart>

                </ResponsiveContainer>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">

                  <span className="text-3xl font-bold text-[#123D2B]">
                    {districts.length}
                  </span>

                  <span className="text-xs text-gray-500">
                    Districts
                  </span>

                </div>

              </div>

              <div className="grid grid-cols-2 gap-3">

                {chartData.map((item, index) => (

                  <div
                    key={item.name}
                    className="flex items-center gap-2"
                  >

                    <span
                      className="h-3 w-3 shrink-0 rounded-full"
                      style={{
                        backgroundColor:
                          COLORS[index % COLORS.length],
                      }}
                    />

                    <span className="text-xs text-gray-600">
                      {item.name}
                    </span>

                  </div>

                ))}

              </div>

            </section>

          </div>

          {/* API status */}
          <section className="mt-7 rounded-2xl border border-green-200 bg-white p-6">

            <div className="flex flex-wrap items-center justify-between gap-4">

              <div className="flex items-center gap-4">

                <div className="rounded-xl bg-green-50 p-3 text-[#4C956C]">
                  <Database size={25} />
                </div>

                <div>
                  <h3 className="font-bold text-[#123D2B]">
                    Official API Connection
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Department of Agriculture — CROPIX API
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-green-700">

                <CheckCircle2 size={17} />

                Data Loaded

              </div>

            </div>

          </section>

        </>

      )}

      {/* Quick access */}
      <section className="mt-9">

        <h2 className="text-2xl font-bold text-[#123D2B]">
          Explore Platform
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Access agricultural intelligence modules
        </p>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {quickLinks.map((item) => {

            const Icon = item.icon

            return (
              <Link
                key={item.path}
                to={item.path}
                className="group rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#4C956C] hover:shadow-md"
              >

                <div className="flex items-center justify-between">

                  <div className="rounded-xl bg-green-50 p-3 text-[#4C956C]">
                    <Icon size={25} />
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-gray-400 transition group-hover:text-[#4C956C]"
                  />

                </div>

                <h3 className="mt-5 font-bold text-[#123D2B]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-gray-500">
                  {item.description}
                </p>

              </Link>
            )
          })}

        </div>

      </section>

    </div>
  )
}

function StatCard({
  icon,
  title,
  value,
  description,
}: {
  icon: ReactNode
  title: string
  value: string
  description: string
}) {
  return (
    <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      <div className="flex items-center justify-between">

        <div className="rounded-xl bg-green-50 p-3 text-[#4C956C]">
          {icon}
        </div>

        <ArrowUpRight
          size={18}
          className="text-gray-300"
        />

      </div>

      <p className="mt-5 text-sm font-medium text-gray-500">
        {title}
      </p>

      <h3 className="mt-2 text-4xl font-bold text-[#123D2B]">
        {value}
      </h3>

      <p className="mt-2 text-xs text-gray-400">
        {description}
      </p>

    </div>
  )
}
