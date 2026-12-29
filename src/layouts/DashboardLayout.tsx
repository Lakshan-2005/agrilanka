import BrandMark from '../components/BrandMark'
import SourceAttribution from '../components/SourceAttribution'
import { useState, useCallback } from 'react'

import {
  Outlet,
  useLocation,
  Link,
} from 'react-router-dom'

import {
  Menu,
  ChevronRight,
  Globe,
} from 'lucide-react'

import Sidebar from '../components/Sidebar'
import LanguageSwitcher from '../components/LanguageSwitcher'

import useTranslation from '../hooks/useTranslation'

import type {
  TranslationKey,
} from '../i18n/translations'

const pageTitles: Record<string, TranslationKey> = {
  '/dashboard': 'overview',
  '/dashboard/crops': 'cropExplorer',
  '/dashboard/regions': 'regions',
  '/dashboard/seasons': 'seasons',
  '/dashboard/analytics': 'analytics',
  '/dashboard/data-explorer': 'dataExplorer',
  '/dashboard/settings': 'settings',
}

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] =
    useState(false)

  const closeSidebar = useCallback(() => {
    setSidebarOpen(false)
  }, [])

  const location = useLocation()

  const { t, language } = useTranslation()

  const labels = {
    en: {
      workspace: 'Workspace',
      country: 'Sri Lanka',
      system: 'Agricultural Information System',
      notFound: 'Page Not Found',
    },
    si: {
      workspace: 'වැඩ අවකාශය',
      country: 'ශ්‍රී ලංකාව',
      system: 'කෘෂිකාර්මික තොරතුරු පද්ධතිය',
      notFound: 'පිටුව හමු නොවීය',
    },
    ta: {
      workspace: 'பணியிடம்',
      country: 'இலங்கை',
      system: 'விவசாய தகவல் அமைப்பு',
      notFound: 'பக்கம் கிடைக்கவில்லை',
    },
  }[language]

  const pathname =
    location.pathname.replace(/\/$/, '')

  const isCropDetails =
    pathname.startsWith('/dashboard/crops/')

  const pageKey = pageTitles[pathname]

  const currentPage = isCropDetails
    ? t('cropDetails')
    : pageKey
      ? t(pageKey)
      : labels.notFound

  return (
    <div className="workspace-shell min-h-screen bg-[#F6F8F2]">

      <Sidebar
        isOpen={sidebarOpen}
        onClose={closeSidebar}
      />

      <div className="min-w-0 lg:ml-64">

        {/* Dashboard header */}

        <header className="workspace-header sticky top-0 z-30 flex min-h-20 flex-wrap items-center justify-between gap-3 border-b border-green-900/10 bg-white/90 px-3 py-3 backdrop-blur-xl sm:px-6 md:px-8">

          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-4">

            <button
              type="button"
              aria-label="Open sidebar"
              aria-expanded={sidebarOpen}
              onClick={() => setSidebarOpen(true)}
              className="shrink-0 rounded-lg p-2 text-[#123D2B] transition hover:bg-green-50 lg:hidden"
            >
              <Menu size={24} />
            </button>

            <Link
              to="/"
              aria-label={t('home')}
              className="hidden shrink-0 sm:block lg:hidden"
            >

              <BrandMark className="h-9 w-9" />

            </Link>

            {/* Breadcrumb */}

            <nav
              aria-label="Breadcrumb"
              className="flex min-w-0 items-center gap-2 text-sm"
            >

              <Link
                to="/dashboard"
                className="hidden text-gray-400 hover:text-[#4C956C] sm:inline"
              >
                {labels.workspace}
              </Link>

              <ChevronRight
                size={16}
                className="hidden shrink-0 text-gray-400 sm:block"
              />

              {isCropDetails && (
                <>

                  <Link
                    to="/dashboard/crops"
                    className="hidden text-gray-500 hover:text-[#4C956C] xl:inline"
                  >
                    {t('cropExplorer')}
                  </Link>

                  <ChevronRight
                    size={16}
                    className="hidden shrink-0 text-gray-400 xl:block"
                  />

                </>
              )}

              <span
                aria-current="page"
                className="truncate font-semibold text-[#123D2B]"
                title={currentPage}
              >
                {currentPage}
              </span>

            </nav>

          </div>

          {/* Header actions */}

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">

            <LanguageSwitcher />

            <div className="hidden items-center gap-2 rounded-full border border-green-100 bg-green-50 px-4 py-2 2xl:flex">

              <Globe
                size={16}
                className="text-[#4C956C]"
              />

              <span className="text-xs font-medium text-[#123D2B]">
                {labels.country}
              </span>

            </div>

            <div className="hidden sm:block" aria-hidden="true"><BrandMark className="h-10 w-10" /></div>

          </div>

        </header>

        {/* Page content */}

        <div className="min-h-[calc(100vh-80px)] min-w-0">

          <Outlet />

        </div>

        {/* Dashboard footer */}

        <footer className="border-t border-green-900/10 px-6 py-5 text-center text-xs text-gray-500">

          AgriNova — {labels.system}

          <span className="mx-2">·</span>

          {labels.country}
          <div className="mt-2"><SourceAttribution /></div>

        </footer>

      </div>

    </div>
  )
}