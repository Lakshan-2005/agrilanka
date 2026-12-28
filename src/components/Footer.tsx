import {
  Sprout,
  ArrowUpRight,
  Database,
  Globe,
  GraduationCap,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import useTranslation from '../hooks/useTranslation'

import {
  homeTranslations,
} from '../i18n/homeTranslations'

export default function Footer() {
  const { t, language } = useTranslation()

  const text = homeTranslations[language]

  const exploreLinks = [
    {
      name: t('home'),
      path: '/',
    },
    {
      name: t('cropExplorer'),
      path: '/crops',
    },
    {
      name: t('regions'),
      path: '/regions',
    },
    {
      name: t('seasons'),
      path: '/seasons',
    },
    {
      name: t('about'),
      path: '/about',
    },
  ]

  const workspaceLinks = [
    {
      name: t('dashboard'),
      path: '/dashboard',
    },
    {
      name: t('analytics'),
      path: '/dashboard/analytics',
    },
    {
      name: t('dataExplorer'),
      path: '/dashboard/data-explorer',
    },
    {
      name: t('settings'),
      path: '/dashboard/settings',
    },
  ]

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

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">

                <Sprout
                  size={28}
                  className="text-[#D9ED92]"
                />

              </div>

              <div>

                <h2 className="text-2xl font-bold">
                  AgriLanka
                </h2>

                <p className="text-[9px] text-[#D9ED92]">
                  {text.tagline}
                </p>

              </div>

            </Link>

            <p className="mt-6 text-sm leading-relaxed text-white/60">
              {text.footerDescription}
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm text-[#D9ED92]">

              <Globe size={17} />

              {text.country}

            </div>

          </div>

          {/* Explore */}

          <div>

            <h3 className="mb-6 font-semibold">
              {text.explore}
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
              {text.workspace}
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
              {text.resources}
            </h3>

            <div className="flex items-start gap-3">

              <Database
                size={21}
                className="mt-1 shrink-0 text-[#D9ED92]"
              />

              <div>

                <p className="text-sm font-medium">
                  {text.department}
                </p>

                <p className="mt-1 text-xs text-white/50">
                  {text.country}
                </p>

              </div>

            </div>

            <a
              href="https://apiweb.doa.gov.lk"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-center gap-2 text-sm text-[#D9ED92] hover:underline"
            >

              {text.apiDocs}

              <ArrowUpRight
                size={15}
                className="shrink-0"
              />

            </a>

            <a
              href="https://doa.gov.lk"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center gap-2 text-sm text-white/60 hover:text-[#D9ED92]"
            >

              {text.officialWebsite}

              <ArrowUpRight
                size={15}
                className="shrink-0"
              />

            </a>

          </div>

        </div>

        {/* Copyright */}

        <div className="mt-14 border-t border-white/10 pt-8">

          <div className="flex flex-wrap items-center justify-between gap-5">

            <p className="text-xs text-white/50">

              © {new Date().getFullYear()} AgriLanka.
              {' '}
              {text.academicProject}

            </p>

            <div className="flex items-center gap-2 text-xs text-white/60">

              <GraduationCap
                size={18}
                className="shrink-0 text-[#D9ED92]"
              />

              {text.system}

            </div>

          </div>

          <p className="mt-5 max-w-4xl text-xs leading-relaxed text-white/50">

            {text.disclaimer}

          </p>

        </div>

      </div>

    </footer>
  )
}