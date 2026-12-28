import { useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'

import {
  Sprout,
  LayoutDashboard,
  Wheat,
  Map,
  CalendarDays,
  ChartColumn,
  Database,
  Settings,
  ArrowLeft,
  X,
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'

import useTranslation from '../hooks/useTranslation'

import type {
  TranslationKey,
} from '../i18n/translations'

const navigation: {
  name: TranslationKey
  path: string
  icon: LucideIcon
}[] = [
  {
    name: 'overview',
    path: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    name: 'crops',
    path: '/dashboard/crops',
    icon: Wheat,
  },
  {
    name: 'regions',
    path: '/dashboard/regions',
    icon: Map,
  },
  {
    name: 'seasons',
    path: '/dashboard/seasons',
    icon: CalendarDays,
  },
  {
    name: 'analytics',
    path: '/dashboard/analytics',
    icon: ChartColumn,
  },
  {
    name: 'dataExplorer',
    path: '/dashboard/data-explorer',
    icon: Database,
  },
  {
    name: 'settings',
    path: '/dashboard/settings',
    icon: Settings,
  },
]

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export default function Sidebar({
  isOpen,
  onClose,
}: SidebarProps) {

  const { t, language } = useTranslation()

  const labels = {
    en: {
      workspace: 'WORKSPACE',
      backToWebsite: 'Back to Website',
      tagline: 'AGRICULTURAL INTELLIGENCE',
      version: 'Version',
    },
    si: {
      workspace: 'වැඩ අවකාශය',
      backToWebsite: 'වෙබ් අඩවියට ආපසු',
      tagline: 'කෘෂිකාර්මික බුද්ධි තොරතුරු',
      version: 'අනුවාදය',
    },
    ta: {
      workspace: 'பணியிடம்',
      backToWebsite: 'இணையதளத்திற்குத் திரும்புக',
      tagline: 'விவசாய நுண்ணறிவு',
      version: 'பதிப்பு',
    },
  }[language]

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow =
      document.body.style.overflow

    document.body.style.overflow = 'hidden'

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const desktop = window.matchMedia(
      '(min-width: 1024px)'
    )

    function handleResize() {
      if (desktop.matches) {
        onClose()
      }
    }

    window.addEventListener(
      'keydown',
      handleKeyDown
    )

    desktop.addEventListener(
      'change',
      handleResize
    )

    return () => {
      document.body.style.overflow =
        previousOverflow

      window.removeEventListener(
        'keydown',
        handleKeyDown
      )

      desktop.removeEventListener(
        'change',
        handleResize
      )
    }
  }, [isOpen, onClose])

  return (
    <>

      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 max-w-[85vw] flex-col bg-[#123D2B] text-white transition-transform duration-300 lg:visible lg:translate-x-0 ${
          isOpen
            ? 'visible translate-x-0'
            : 'invisible -translate-x-full'
        }`}
      >

        {/* Logo */}

        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 p-5">

          <Link
            to="/"
            onClick={onClose}
            className="flex min-w-0 items-center gap-3"
          >

            <div className="shrink-0 rounded-xl bg-white/10 p-3">

              <Sprout
                size={25}
                className="text-[#D9ED92]"
              />

            </div>

            <div>

              <h2 className="text-xl font-bold">
                AgriLanka
              </h2>

              <p className="text-[9px] text-[#D9ED92]">
                {labels.tagline}
              </p>

            </div>

          </Link>

          <button
            type="button"
            aria-label="Close sidebar"
            onClick={onClose}
            className="shrink-0 rounded-lg p-1 hover:bg-white/10 lg:hidden"
          >
            <X size={22} />
          </button>

        </div>

        {/* Navigation */}

        <nav
          aria-label={t('dashboard')}
          className="flex-1 overflow-y-auto overscroll-contain px-4 py-7"
        >

          <p className="mb-4 px-3 text-[11px] font-semibold text-white/50">
            {labels.workspace}
          </p>

          <div className="space-y-2">

            {navigation.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/dashboard'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-[#4C956C] text-white'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >

                  <Icon
                    size={20}
                    className="shrink-0"
                  />

                  <span className="min-w-0 break-words leading-relaxed">
                    {t(item.name)}
                  </span>

                </NavLink>
              )
            })}

          </div>

        </nav>

        {/* Sidebar footer */}

        <div className="shrink-0 border-t border-white/10 p-4">

          <Link
            to="/"
            onClick={onClose}
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
          >

            <ArrowLeft
              size={19}
              className="shrink-0"
            />

            {labels.backToWebsite}

          </Link>

          <p className="mt-4 px-4 text-[10px] text-white/40">
            AgriLanka · {labels.version} 1.0
          </p>

        </div>

      </aside>

    </>
  )
}