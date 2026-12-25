import { motion } from 'motion/react'
import { Link, useLocation } from 'react-router-dom'
import {
  Sprout,
  Home,
  ArrowLeft,
  LayoutDashboard,
} from 'lucide-react'

export default function NotFound() {
  const location = useLocation()

  const isDashboard =
    location.pathname.startsWith('/dashboard')

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#F6F8F2] px-6 py-16">

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-xl text-center"
      >

        <div className="relative mx-auto mb-8 flex h-40 w-40 items-center justify-center rounded-full bg-[#E8F0E3]">

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >

            <Sprout
              size={85}
              strokeWidth={1.3}
              className="text-[#4C956C]"
            />

          </motion.div>

        </div>

        <p className="text-8xl font-black text-[#123D2B] md:text-9xl">
          404
        </p>

        <p className="mt-5 text-xs font-semibold tracking-[0.25em] text-[#4C956C]">
          LOST IN THE FIELDS
        </p>

        <h1 className="mt-4 text-3xl font-bold text-[#123D2B] md:text-4xl">
          This page hasn't grown yet.
        </h1>

        <p className="mx-auto mt-5 max-w-md leading-relaxed text-gray-500">
          The page you are looking for may have been
          moved, removed or does not exist.
          Let's get you back on the right path.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">

          <Link
            to={isDashboard ? '/dashboard' : '/'}
            className="inline-flex items-center gap-2 rounded-xl bg-[#123D2B] px-6 py-3 font-semibold text-white transition hover:bg-[#286447]"
          >

            {isDashboard
              ? <LayoutDashboard size={19} />
              : <Home size={19} />}

            {isDashboard
              ? 'Back to Dashboard'
              : 'Back to Home'}

          </Link>

          <Link
            to="/crops"
            className="inline-flex items-center gap-2 rounded-xl border border-[#4C956C]/30 px-6 py-3 font-semibold text-[#123D2B] transition hover:bg-[#E8F0E3]"
          >

            <ArrowLeft size={19} />

            Explore Crops

          </Link>

        </div>

        <p className="mt-12 text-xs tracking-widest text-gray-400">
          AGRILANKA · AGRICULTURAL INTELLIGENCE
        </p>

      </motion.div>

    </main>
  )
}