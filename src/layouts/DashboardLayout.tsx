import { useState } from 'react'
import { Outlet, useLocation, Link } from 'react-router-dom'

import {
  Menu,
  Sprout,
  ChevronRight,
  Globe,
} from 'lucide-react'

import Sidebar from '../components/Sidebar'

const pageTitles: Record<string, string> = {
  '/dashboard': 'Overview',
  '/dashboard/crops': 'Crop Intelligence',
  '/dashboard/regions': 'Regional Insights',
  '/dashboard/seasons': 'Seasonal Planning',
  '/dashboard/analytics': 'Analytics',
  '/dashboard/data-explorer': 'Data Explorer',
  '/dashboard/settings': 'Settings',
}

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const location = useLocation()

  const pathname = location.pathname.replace(/\/$/, '')

  const isCropDetails =
    pathname.startsWith('/dashboard/crops/')

  const currentPage = isCropDetails
    ? 'Crop Details'
    : pageTitles[pathname] || 'Page Not Found'

  return (
    <div className="min-h-screen bg-[#F6F8F2]">

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-w-0 lg:ml-64">

        <header className="sticky top-0 z-30 flex min-h-20 items-center justify-between gap-2 border-b border-green-900/10 bg-white/90 px-3 backdrop-blur-xl sm:gap-4 sm:px-6 md:px-8">

          <div className="flex min-w-0 items-center gap-2 sm:gap-4">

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
              className="hidden shrink-0 rounded-lg bg-[#123D2B] p-2 sm:block lg:hidden"
            >
              <Sprout
                size={20}
                className="text-[#D9ED92]"
              />
            </Link>

            <nav
              aria-label="Breadcrumb"
              className="flex min-w-0 items-center gap-2 text-sm"
            >

              <Link
                to="/dashboard"
                className="hidden text-gray-400 hover:text-[#4C956C] sm:inline"
              >
                Workspace
              </Link>

              <ChevronRight
                size={16}
                className="hidden shrink-0 text-gray-400 sm:block"
              />

              {isCropDetails && (
                <>
                  <Link
                    to="/dashboard/crops"
                    className="hidden whitespace-nowrap text-gray-500 hover:text-[#4C956C] md:inline"
                  >
                    Crop Intelligence
                  </Link>

                  <ChevronRight
                    size={16}
                    className="hidden shrink-0 text-gray-400 md:block"
                  />
                </>
              )}

              <span
                aria-current="page"
                className="truncate font-semibold text-[#123D2B]"
              >
                {currentPage}
              </span>

            </nav>

          </div>

          <div className="flex shrink-0 items-center gap-3">

            <div className="hidden items-center gap-2 rounded-full border border-green-100 bg-green-50 px-4 py-2 sm:flex">

              <Globe
                size={16}
                className="text-[#4C956C]"
              />

              <span className="text-xs font-medium text-[#123D2B]">
                Sri Lanka
              </span>

            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#123D2B] text-sm font-bold text-white">
              AL
            </div>

          </div>

        </header>

        <div className="min-h-[calc(100vh-80px)] min-w-0">

          <Outlet />

        </div>

        <footer className="border-t border-green-900/10 px-6 py-5 text-center text-xs text-gray-500">

          AgriLanka — Agricultural Information System

          <span className="mx-2">·</span>

          Sri Lanka

        </footer>

      </div>

    </div>
  )
}