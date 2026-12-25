import { Sprout } from 'lucide-react'
import { motion } from 'motion/react'

export default function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[70vh] items-center justify-center bg-[#F6F8F2] px-6"
    >
      <div className="text-center">

        <div className="relative mx-auto flex h-24 w-24 items-center justify-center">

          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute inset-0 rounded-full border-2 border-[#4C956C]/20 border-t-[#4C956C]"
          />

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#123D2B]">

            <Sprout
              size={35}
              className="text-[#D9ED92]"
            />

          </div>

        </div>

        <h2 className="mt-6 text-xl font-bold text-[#123D2B]">
          AgriLanka
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Preparing your workspace...
        </p>

        <div className="mx-auto mt-6 h-1 w-40 overflow-hidden rounded-full bg-[#4C956C]/20">

          <motion.div
            animate={{ x: [-64, 160] }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="h-full w-16 rounded-full bg-[#4C956C]"
          />

        </div>

        <p className="mt-6 text-[10px] font-semibold tracking-[0.2em] text-[#4C956C]">
          AGRICULTURAL INTELLIGENCE
        </p>

      </div>
    </div>
  )
}