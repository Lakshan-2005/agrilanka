import useSettings from '../hooks/useSettings'
import { useMemo, useState } from 'react'

import {
  Database,
  Search,
  Download,
  FileJson,
  RefreshCw,
  LoaderCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Code2,
  Copy,
  Check,
  X,
} from 'lucide-react'

import { motion } from 'motion/react'

import useAnalytics from '../hooks/useAnalytics'

import DatasetCard from '../components/DatasetCard'
import DataTable from '../components/DataTable'

import { createDatasets } from '../utils/explorerUtils'

import {
  exportCSV,
  exportJSON,
} from '../utils/exportUtils'

import type {
  DatasetKey,
  SortDirection,
} from '../types/explorer'

export default function DataExplorer() {
  const { settings } = useSettings()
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

  const [selectedDataset, setSelectedDataset] =
    useState<DatasetKey>('crops')

  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState('name')

  const [sortDirection, setSortDirection] =
    useState<SortDirection>('asc')

  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(settings.rowsPerPage)
  const [copied, setCopied] = useState(false)

  const [copyError, setCopyError] =
    useState(false)

  const datasets = useMemo(
    () =>
      createDatasets({
        crops,
        categories,
        subCategories,
        provinces,
        districts,
        seasons,
      }),
    [
      crops,
      categories,
      subCategories,
      provinces,
      districts,
      seasons,
    ]
  )

  const dataset =
    datasets.find(
      (item) => item.id === selectedDataset
    ) ?? datasets[0]

  const totalRecords = datasets.reduce(
    (total, item) => total + item.rows.length,
    0
  )

  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase()

    return dataset.rows
      .filter((row) =>
        dataset.columns.some((column) =>
          String(row[column.key] ?? '')
            .toLowerCase()
            .includes(query)
        )
      )
      .sort((a, b) => {
        const first = a[sortKey]
        const second = b[sortKey]

        if (first == null && second == null) {
          return 0
        }

        if (first == null) return 1
        if (second == null) return -1

        const result =
          typeof first === 'number' &&
          typeof second === 'number'
            ? first - second
            : String(first).localeCompare(
                String(second),
                undefined,
                {
                  numeric: true,
                  sensitivity: 'base',
                }
              )

        return sortDirection === 'asc'
          ? result
          : -result
      })
  }, [dataset, search, sortKey, sortDirection])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRows.length / pageSize)
  )

  const currentPage = Math.min(page, totalPages)

  const offset = (currentPage - 1) * pageSize

  const visibleRows = filteredRows.slice(
    offset,
    offset + pageSize
  )

  const endpoint =
    `https://data.doa.gov.lk/cropix/api/v1${dataset.endpoint}`

  function selectDataset(id: DatasetKey) {
    setSelectedDataset(id)
    setSearch('')
    setSortKey('name')
    setSortDirection('asc')
    setPage(1)
    setCopied(false)
    setCopyError(false)
  }

  function handleSort(key: string) {
    if (sortKey === key) {
      setSortDirection((previous) =>
        previous === 'asc' ? 'desc' : 'asc'
      )
    } else {
      setSortKey(key)
      setSortDirection('asc')
    }

    setPage(1)
  }

  async function copyEndpoint() {
    try {
      await navigator.clipboard.writeText(endpoint)

      setCopied(true)
      setCopyError(false)

      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopyError(true)
    }
  }

  const paginationButton =
    'rounded-lg border border-gray-200 bg-white p-2.5 transition-colors hover:bg-[#E8F0E3] disabled:cursor-not-allowed disabled:opacity-30'

  return (
    <main className="min-h-screen bg-[#F6F8F2]">

      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-5"
        >

          <div>

            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#4C956C]">
              AGRICULTURAL DATA CENTER
            </p>

            <h1 className="text-4xl font-bold text-[#123D2B] md:text-5xl">
              Data Explorer
            </h1>

            <p className="mt-3 text-gray-500">
              Browse, search and export official
              agricultural datasets.
            </p>

          </div>

          <button
            onClick={refresh}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-medium hover:bg-gray-50 disabled:opacity-50"
          >

            <RefreshCw
              size={17}
              className={loading ? 'animate-spin' : ''}
            />

            Refresh Data

          </button>

        </motion.div>

        {/* Loading */}

        {loading && (
          <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">

            <LoaderCircle
              size={44}
              className="animate-spin text-[#4C956C]"
            />

            <p className="text-gray-500">
              Loading agricultural datasets...
            </p>

          </div>
        )}

        {/* Error */}

        {!loading && error && (
          <div className="rounded-3xl border border-red-100 bg-white p-12 text-center">

            <AlertCircle
              size={48}
              className="mx-auto text-red-500"
            />

            <h2 className="mt-4 text-xl font-bold">
              Unable to load datasets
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

            {/* Overview banner */}

            <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-[#123D2B] to-[#286447] p-8 text-white">

              <Database
                size={220}
                strokeWidth={0.7}
                className="pointer-events-none absolute -bottom-12 right-0 text-white/10"
              />

              <div className="relative z-10">

                <p className="text-xs font-semibold tracking-widest text-[#D9ED92]">
                  OFFICIAL AGRICULTURAL DATABASE
                </p>

                <h2 className="mt-4 text-3xl font-bold">
                  Explore agricultural information
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70">
                  Access structured agricultural records
                  from the Department of Agriculture,
                  Sri Lanka.
                </p>

                <div className="mt-7 flex flex-wrap gap-10">

                  <div>

                    <p className="text-4xl font-bold text-[#D9ED92]">
                      {datasets.length}
                    </p>

                    <p className="mt-1 text-xs text-white/70">
                      Available Datasets
                    </p>

                  </div>

                  <div>

                    <p className="text-4xl font-bold text-[#D9ED92]">
                      {totalRecords}
                    </p>

                    <p className="mt-1 text-xs text-white/70">
                      Total Dataset Records
                    </p>

                  </div>

                  <div>

                    <p className="text-4xl font-bold text-[#D9ED92]">
                      2
                    </p>

                    <p className="mt-1 text-xs text-white/70">
                      Export Formats
                    </p>

                  </div>

                </div>

              </div>

            </section>

            {/* Dataset selection */}

            <section className="mb-8">

              <h2 className="mb-5 text-xl font-bold text-[#123D2B]">
                Available Datasets
              </h2>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 2xl:grid-cols-6">

                {datasets.map((item) => (
                  <DatasetCard
                    key={item.id}
                    dataset={item}
                    active={item.id === selectedDataset}
                    onSelect={() => selectDataset(item.id)}
                  />
                ))}

              </div>

            </section>

            {/* Data table */}

            <section className="min-w-0 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

              <div className="p-6">

                <div className="flex flex-wrap items-center justify-between gap-4">

                  <div className="flex items-center gap-3">

                    <div className="rounded-xl bg-[#E8F0E3] p-3">

                      <Database
                        size={24}
                        className="text-[#4C956C]"
                      />

                    </div>

                    <div>

                      <h2 className="text-xl font-bold">
                        {dataset.name} Dataset
                      </h2>

                      <p className="mt-1 text-sm text-gray-500">
                        {dataset.description}
                      </p>

                    </div>

                  </div>

                  <span className="rounded-full bg-[#E8F0E3] px-4 py-2 text-xs font-semibold text-[#4C956C]">
                    {dataset.rows.length} records
                  </span>

                </div>

                {/* Search and export */}

                <div className="mt-6 flex flex-wrap items-center gap-3">

                  <div className="relative min-w-[200px] flex-1">

                    <Search
                      size={19}
                      className="absolute left-4 top-3.5 text-gray-400"
                    />

                    <input
                      type="search"
                      aria-label="Search dataset"
                      placeholder={`Search ${dataset.name.toLowerCase()}...`}
                      value={search}
                      onChange={(event) => {
                        setSearch(event.target.value)
                        setPage(1)
                      }}
                      className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-10 text-sm outline-none focus:border-[#4C956C]"
                    />

                    {search && (
                      <button
                        aria-label="Clear search"
                        onClick={() => {
                          setSearch('')
                          setPage(1)
                        }}
                        className="absolute right-3 top-3.5 text-gray-400"
                      >
                        <X size={18} />
                      </button>
                    )}

                  </div>

                  <button
                    disabled={filteredRows.length === 0}
                    onClick={() =>
                      exportCSV(
                        filteredRows,
                        dataset.columns,
                        `agrilanka-${dataset.id}`
                      )
                    }
                    className="flex items-center gap-2 rounded-xl bg-[#123D2B] px-4 py-3 text-sm font-medium text-white hover:bg-[#286447] disabled:opacity-40"
                  >

                    <Download size={17} />

                    Export CSV

                  </button>

                  <button
                    disabled={filteredRows.length === 0}
                    onClick={() =>
                      exportJSON(
                        filteredRows,
                        `agrilanka-${dataset.id}`
                      )
                    }
                    className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium hover:bg-gray-50 disabled:opacity-40"
                  >

                    <FileJson size={17} />

                    Export JSON

                  </button>

                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">

                  <p className="text-sm text-gray-500">
                    {filteredRows.length} matching records
                  </p>

                  <div className="flex items-center gap-3">

                    <span className="text-sm text-gray-500">
                      Rows per page
                    </span>

                    <select
                      aria-label="Rows per page"
                      value={pageSize}
                      onChange={(event) => {
                        setPageSize(Number(event.target.value))
                        setPage(1)
                      }}
                      className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none"
                    >

                      {[10, 25, 50, 100].map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}

                    </select>

                  </div>

                </div>

              </div>

              <DataTable
                columns={dataset.columns}
                rows={visibleRows}
                sortKey={sortKey}
                sortDirection={sortDirection}
                onSort={handleSort}
                offset={offset}
              />

              {/* Pagination */}

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 p-6">

                <p className="text-sm text-gray-500">

                  Showing{' '}

                  {filteredRows.length
                    ? offset + 1
                    : 0}

                  {' – '}

                  {Math.min(
                    offset + pageSize,
                    filteredRows.length
                  )}

                  {' of '}

                  {filteredRows.length} records

                </p>

                <div className="flex items-center gap-2">

                  <button
                    aria-label="First page"
                    disabled={currentPage === 1}
                    onClick={() => setPage(1)}
                    className={paginationButton}
                  >
                    <ChevronsLeft size={18} />
                  </button>

                  <button
                    aria-label="Previous page"
                    disabled={currentPage === 1}
                    onClick={() => setPage(currentPage - 1)}
                    className={paginationButton}
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <span className="px-2 text-sm font-semibold">
                    {currentPage} / {totalPages}
                  </span>

                  <button
                    aria-label="Next page"
                    disabled={currentPage === totalPages}
                    onClick={() => setPage(currentPage + 1)}
                    className={paginationButton}
                  >
                    <ChevronRight size={18} />
                  </button>

                  <button
                    aria-label="Last page"
                    disabled={currentPage === totalPages}
                    onClick={() => setPage(totalPages)}
                    className={paginationButton}
                  >
                    <ChevronsRight size={18} />
                  </button>

                </div>

              </div>

            </section>

            {/* API endpoint information */}

            <section className="mt-8 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">

              <div className="flex items-center gap-3">

                <div className="rounded-xl bg-[#E8F0E3] p-3">

                  <Code2
                    size={24}
                    className="text-[#4C956C]"
                  />

                </div>

                <div>

                  <h2 className="text-lg font-bold">
                    API Endpoint Information
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Official source for the selected dataset
                  </p>

                </div>

              </div>

              <div className="mt-6 flex items-center gap-3 rounded-xl bg-[#123D2B] p-4 text-white">

                <span className="shrink-0 rounded-md bg-[#4C956C] px-3 py-1 text-xs font-bold">
                  GET
                </span>

                <code className="min-w-0 flex-1 break-all text-xs text-[#D9ED92]">
                  {endpoint}
                </code>

                <button
                  aria-label="Copy API endpoint"
                  onClick={copyEndpoint}
                  className="shrink-0 rounded-lg bg-white/10 p-2 hover:bg-white/20"
                >

                  {copied
                    ? <Check size={18} />
                    : <Copy size={18} />}

                </button>

              </div>

              {copyError && (
                <p className="mt-2 text-sm text-red-600">
                  Unable to copy. Please select and copy
                  the URL manually.
                </p>
              )}

              <div className="mt-5 grid gap-4 sm:grid-cols-3">

                <div className="rounded-xl bg-[#F6F8F2] p-4">

                  <p className="text-xs text-gray-500">
                    Request Method
                  </p>

                  <p className="mt-2 font-semibold">
                    GET
                  </p>

                </div>

                <div className="rounded-xl bg-[#F6F8F2] p-4">

                  <p className="text-xs text-gray-500">
                    Response Format
                  </p>

                  <p className="mt-2 font-semibold">
                    JSON
                  </p>

                </div>

                <div className="rounded-xl bg-[#F6F8F2] p-4">

                  <p className="text-xs text-gray-500">
                    Loaded Records
                  </p>

                  <p className="mt-2 font-semibold">
                    {dataset.rows.length}
                  </p>

                </div>

              </div>

              <p className="mt-5 text-sm leading-relaxed text-gray-500">
                Data is retrieved from the official
                CROPIX API. Exports contain all matching
                records from the selected dataset,
                including records on other pages.
                Missing information is preserved rather
                than replaced with estimated values.
              </p>

              <a
                href="https://apiweb.doa.gov.lk"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-semibold text-[#4C956C] underline"
              >
                Visit Official API Documentation
              </a>

            </section>

          </>
        )}

      </div>

    </main>
  )
}