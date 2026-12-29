import BrandMark from './BrandMark'
import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'

import {
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react'

import LanguageSwitcher from './LanguageSwitcher'
import useTranslation from '../hooks/useTranslation'

import type {
  TranslationKey,
} from '../i18n/translations'

const navLinks: {
  name: TranslationKey
  path: string
}[] = [
  { name: 'home', path: '/' },
  { name: 'crops', path: '/crops' },
  { name: 'regions', path: '/regions' },
  { name: 'seasons', path: '/seasons' },
  { name: 'about', path: '/about' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const { t, language } = useTranslation()

  const tagline = {
    en: 'AGRICULTURAL INTELLIGENCE',
    si: 'කෘෂිකාර්මික බුද්ධි තොරතුරු',
    ta: 'விவசாய நுண்ணறிவு',
  }[language]

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    const desktop = window.matchMedia(
      '(min-width: 1280px)'
    )

    function handleResize() {
      if (desktop.matches) {
        setMenuOpen(false)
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
      window.removeEventListener(
        'keydown',
        handleKeyDown
      )

      desktop.removeEventListener(
        'change',
        handleResize
      )
    }
  }, [])

  return (
    <header className="public-navbar sticky top-0 z-50 backdrop-blur-xl">

      <nav
        aria-label={t('home')}
        className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:px-7"
      >

        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 items-center gap-3"
        >

          <BrandMark className="h-12 w-12 sm:h-13 sm:w-13" />

          <div>

            <span className="brand-wordmark block text-xl font-bold tracking-tight text-[#123D2B] sm:text-2xl">
              AgriNova
            </span>

            <p className="text-[8px] font-semibold tracking-[.07em] text-[#4C956C] sm:text-[9px]">
              {tagline}
            </p>

          </div>

        </Link>

        {/* Desktop navigation */}

        <div className="hidden min-w-0 flex-wrap items-center justify-center gap-4 xl:flex 2xl:gap-7">

          {navLinks.map((link) => (

            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `relative py-2 text-sm font-medium transition-colors hover:text-[#4C956C] ${
                  isActive
                    ? 'text-[#123D2B] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-[#4C956C]'
                    : 'text-gray-500'
                }`
              }
            >
              {t(link.name)}
            </NavLink>

          ))}

        </div>

        {/* Desktop actions */}

        <div className="hidden shrink-0 items-center gap-3 xl:flex">

          <LanguageSwitcher />

          <Link
            to="/dashboard"
            className="flex items-center gap-2 rounded-full bg-[#123D2B] px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#24573D] hover:shadow-lg"
          >

            {t('dashboard')}

            <ArrowUpRight size={17} />

          </Link>

        </div>

        {/* Mobile menu button */}

        <button
          type="button"
          onClick={() =>
            setMenuOpen((previous) => !previous)
          }
          className="shrink-0 rounded-lg p-2 text-[#123D2B] xl:hidden"
          aria-label={
            menuOpen
              ? 'Close menu'
              : 'Open menu'
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >

          {menuOpen
            ? <X size={28} />
            : <Menu size={28} />}

        </button>

      </nav>

      {/* Mobile navigation */}

      {menuOpen && (

        <div
          id="mobile-navigation"
          className="max-h-[75dvh] overflow-y-auto border-t border-green-900/10 px-4 py-5 xl:hidden"
        >

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-3">

            <span className="text-sm font-semibold text-[#123D2B]">
              {t('language')}
            </span>

            <LanguageSwitcher />

          </div>

          <div className="flex flex-col gap-2">

            {navLinks.map((link) => (

              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E8F0E3] text-[#123D2B]'
                      : 'text-gray-600 hover:bg-green-50'
                  }`
                }
              >

                {t(link.name)}

              </NavLink>

            ))}

            <Link
              to="/dashboard"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#123D2B] px-5 py-3 font-semibold text-white"
            >

              {t('dashboard')}

              <ArrowUpRight size={18} />

            </Link>

          </div>

        </div>

      )}

    </header>
  )
}