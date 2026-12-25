import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'

import {
  Sprout,
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Crops', path: '/crops' },
  { name: 'Regions', path: '/regions' },
  { name: 'Seasons', path: '/seasons' },
  { name: 'About', path: '/about' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    const desktop = window.matchMedia('(min-width: 1024px)')

    function handleResize() {
      if (desktop.matches) {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    desktop.addEventListener('change', handleResize)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      desktop.removeEventListener('change', handleResize)
    }
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-green-900/10 bg-[#F6F8F2]/90 backdrop-blur-xl">

      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6"
      >

        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 items-center gap-3"
        >

          <div className="shrink-0 rounded-xl bg-[#123D2B] p-3">

            <Sprout
              size={26}
              className="text-[#D9ED92]"
            />

          </div>

          <div>

            <h1 className="text-xl font-bold tracking-tight text-[#123D2B] sm:text-2xl">
              AgriLanka
            </h1>

            <p className="text-[8px] font-semibold tracking-widest text-[#4C956C] sm:text-[9px]">
              AGRICULTURAL INTELLIGENCE
            </p>

          </div>

        </Link>

        <div className="hidden items-center gap-8 lg:flex">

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

              {link.name}

            </NavLink>

          ))}

        </div>

        <Link
          to="/dashboard"
          className="hidden items-center gap-2 rounded-xl bg-[#123D2B] px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#24573D] hover:shadow-lg lg:flex"
        >

          Dashboard

          <ArrowUpRight size={17} />

        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          className="shrink-0 rounded-lg p-2 text-[#123D2B] lg:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >

          {menuOpen
            ? <X size={28} />
            : <Menu size={28} />}

        </button>

      </nav>

      {menuOpen && (

        <div
          id="mobile-navigation"
          className="max-h-[75dvh] overflow-y-auto border-t border-green-900/10 px-4 py-5 lg:hidden"
        >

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

                {link.name}

              </NavLink>

            ))}

            <Link
              to="/dashboard"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#123D2B] px-5 py-3 font-semibold text-white"
            >

              Dashboard

              <ArrowUpRight size={18} />

            </Link>

          </div>

        </div>

      )}

    </header>
  )
}