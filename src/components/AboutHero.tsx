import { motion } from 'motion/react'
import { ArrowRight, Sprout, Database } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#123D2B] via-[#1D5038] to-[#286447] px-6 py-24 text-white md:py-32">

      <Sprout
        size={450}
        strokeWidth={0.5}
        className="pointer-events-none absolute -bottom-24 -right-20 text-white/10"
      />

      <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-[#4C956C]/20 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 mx-auto max-w-5xl text-center"
      >

        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-semibold tracking-widest text-[#D9ED92]">

          <Sprout size={17} />

          OUR STORY · OUR PURPOSE

        </div>

        <h1 className="text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">

          Empowering Agriculture

          <span className="mt-2 block text-[#D9ED92]">
            Through Intelligence
          </span>

        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">

          Connecting Sri Lankan agriculture with modern
          technology, accessible information and
          meaningful data insights.

        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <Link
            to="/dashboard"
            className="flex items-center gap-3 rounded-xl bg-[#D9ED92] px-7 py-4 font-semibold text-[#123D2B] transition-colors hover:bg-white"
          >

            Explore Dashboard

            <ArrowRight size={19} />

          </Link>

          <a
            href="https://apiweb.doa.gov.lk"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-white/30 px-7 py-4 font-semibold transition-colors hover:bg-white/10"
          >

            <Database size={19} />

            Official Data Source

          </a>

        </div>

      </motion.div>

    </section>
  )
}