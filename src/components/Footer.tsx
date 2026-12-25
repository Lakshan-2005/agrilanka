import {
  Sprout,
  ArrowUpRight,
  Database,
  Globe,
  GraduationCap,
} from 'lucide-react'

import { Link } from 'react-router-dom'

const exploreLinks = [
  { name: 'Home', path: '/' },
  { name: 'Crop Explorer', path: '/crops' },
  { name: 'Agricultural Regions', path: '/regions' },
  { name: 'Seasonal Intelligence', path: '/seasons' },
  { name: 'About AgriLanka', path: '/about' },
]

const workspaceLinks = [
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'Analytics', path: '/dashboard/analytics' },
  { name: 'Data Explorer', path: '/dashboard/data-explorer' },
  { name: 'Settings', path: '/dashboard/settings' },
]

export default function Footer() {
  return (
    <footer className="bg-[#123D2B] text-white">

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}

          <div>

            <Link
              to="/"
              className="flex items-center gap-3"
            >

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">

                <Sprout
                  size={28}
                  className="text-[#D9ED92]"
                />

              </div>

              <div>

                <h2 className="text-2xl font-bold">
                  AgriLanka
                </h2>

                <p className="text-[9px] tracking-widest text-[#D9ED92]">
                  AGRICULTURAL INTELLIGENCE
                </p>

              </div>

            </Link>

            <p className="mt-6 text-sm leading-relaxed text-white/60">

              Making Sri Lankan agricultural information
              accessible through modern technology
              and data visualization.

            </p>

            <div className="mt-6 flex items-center gap-2 text-sm text-[#D9ED92]">

              <Globe size={17} />

              Sri Lanka

            </div>

          </div>

          {/* Explore */}

          <div>

            <h3 className="mb-6 font-semibold">
              Explore
            </h3>

            <div className="space-y-4">

              {exploreLinks.map((link) => (

                <Link
                  key={link.path}
                  to={link.path}
                  className="block text-sm text-white/60 transition-colors hover:text-[#D9ED92]"
                >

                  {link.name}

                </Link>

              ))}

            </div>

          </div>

          {/* Workspace */}

          <div>

            <h3 className="mb-6 font-semibold">
              Workspace
            </h3>

            <div className="space-y-4">

              {workspaceLinks.map((link) => (

                <Link
                  key={link.path}
                  to={link.path}
                  className="block text-sm text-white/60 transition-colors hover:text-[#D9ED92]"
                >

                  {link.name}

                </Link>

              ))}

            </div>

          </div>

          {/* Data source */}

          <div>

            <h3 className="mb-6 font-semibold">
              Data & Resources
            </h3>

            <div className="flex items-start gap-3">

              <Database
                size={21}
                className="mt-1 shrink-0 text-[#D9ED92]"
              />

              <div>

                <p className="text-sm font-medium">
                  Department of Agriculture
                </p>

                <p className="mt-1 text-xs text-white/50">
                  Sri Lanka
                </p>

              </div>

            </div>

            <a
              href="https://apiweb.doa.gov.lk"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-center gap-2 text-sm text-[#D9ED92] hover:underline"
            >

              API Documentation

              <ArrowUpRight size={15} />

            </a>

            <a
              href="https://doa.gov.lk"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center gap-2 text-sm text-white/60 hover:text-[#D9ED92]"
            >

              Official DOA Website

              <ArrowUpRight size={15} />

            </a>

          </div>

        </div>

        <div className="mt-14 border-t border-white/10 pt-8">

          <div className="flex flex-wrap items-center justify-between gap-5">

            <p className="text-xs text-white/50">

              © {new Date().getFullYear()} AgriLanka.
              Academic Project.

            </p>

            <div className="flex items-center gap-2 text-xs text-white/60">

              <GraduationCap
                size={18}
                className="text-[#D9ED92]"
              />

              Agricultural Information System

            </div>

          </div>

          <p className="mt-5 max-w-4xl text-xs leading-relaxed text-white/50">

            AgriLanka is an independent educational project.
            It is not an official government website.
            Agricultural information is sourced from the
            Department of Agriculture API and may be
            incomplete or subject to change.

          </p>

        </div>

      </div>

    </footer>
  )
}