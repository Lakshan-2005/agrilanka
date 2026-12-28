import {
  Code2,
  Braces,
  Zap,
  Palette,
  Sparkles,
  ChartNoAxesCombined,
  Database,
  Route,
} from 'lucide-react'

import {
  motion,
  useReducedMotion,
} from 'motion/react'

import useTranslation from '../hooks/useTranslation'

const translations = {
  en: {
    badge: 'UNDER THE HOOD',
    heading: 'Built with Modern Technology',
    description:
      'A modern technology stack designed to deliver an interactive, responsive, efficient and maintainable agricultural information platform.',

    technologies: [
      'Frontend Framework',
      'Type-safe Development',
      'Development & Build Tool',
      'Responsive Styling',
      'Interactive Animations & Effects',
      'Data Visualization',
      'Agricultural Data Integration',
      'Application Navigation',
    ],
  },

  si: {
    badge: 'භාවිත කරන තාක්ෂණයන්',
    heading: 'නවීන තාක්ෂණයෙන් නිර්මාණය කර ඇත',
    description:
      'අන්තර්ක්‍රියාකාරී, ප්‍රතිචාරාත්මක, කාර්යක්ෂම සහ පහසුවෙන් නඩත්තු කළ හැකි කෘෂිකාර්මික තොරතුරු වේදිකාවක් සඳහා නවීන තාක්ෂණයන් භාවිත කර ඇත.',

    technologies: [
      'වෙබ් අතුරුමුහුණත් රාමුව',
      'දත්ත වර්ග ආරක්ෂිත සංවර්ධනය',
      'සංවර්ධන සහ ගොඩනැගීමේ මෙවලම',
      'ප්‍රතිචාරාත්මක සැලසුම්',
      'අන්තර්ක්‍රියාකාරී සජීවිකරණ සහ ප්‍රයෝග',
      'දත්ත දෘශ්‍යකරණය',
      'කෘෂිකාර්මික දත්ත ඒකාබද්ධ කිරීම',
      'යෙදුම් සංචලනය',
    ],
  },

  ta: {
    badge: 'பயன்படுத்தப்படும் தொழில்நுட்பங்கள்',
    heading: 'நவீன தொழில்நுட்பத்துடன் உருவாக்கப்பட்டது',
    description:
      'ஊடாடும், திரைக்கு ஏற்ப மாறும், திறமையான மற்றும் எளிதில் பராமரிக்கக்கூடிய விவசாயத் தகவல் தளத்தை வழங்க நவீன தொழில்நுட்பங்கள் பயன்படுத்தப்பட்டுள்ளன.',

    technologies: [
      'முன்பக்க மென்பொருள் கட்டமைப்பு',
      'தரவு வகைப் பாதுகாப்பான உருவாக்கம்',
      'உருவாக்கம் மற்றும் கட்டமைப்புக் கருவி',
      'திரைக்கு ஏற்ப மாறும் வடிவமைப்பு',
      'ஊடாடும் அசைவூட்டங்கள் மற்றும் விளைவுகள்',
      'தரவுக் காட்சிப்படுத்தல்',
      'விவசாயத் தரவு ஒருங்கிணைப்பு',
      'பயன்பாட்டு வழிசெலுத்தல்',
    ],
  },
}

const technologies = [
  {
    name: 'React',
    icon: Code2,
    color: '#0891B2',
    background: '#ECFEFF',
  },
  {
    name: 'TypeScript',
    icon: Braces,
    color: '#3178C6',
    background: '#EFF6FF',
  },
  {
    name: 'Vite',
    icon: Zap,
    color: '#7C3AED',
    background: '#F5F3FF',
  },
  {
    name: 'Tailwind CSS',
    icon: Palette,
    color: '#0891B2',
    background: '#ECFEFF',
  },
  {
    name: 'Motion',
    icon: Sparkles,
    color: '#9333EA',
    background: '#F3E8FF',
  },
  {
    name: 'Recharts',
    icon: ChartNoAxesCombined,
    color: '#D97706',
    background: '#FFFBEB',
  },
  {
    name: 'REST API',
    icon: Database,
    color: '#4C956C',
    background: '#E8F0E3',
  },
  {
    name: 'React Router',
    icon: Route,
    color: '#DC2626',
    background: '#FEF2F2',
  },
]

export default function TechnologyStack() {
  const reduceMotion = useReducedMotion()

  const { language } = useTranslation()

  const text = translations[language]

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">

      <div className="mb-12 text-center">

        <p className="text-xs font-semibold tracking-wide text-[#4C956C]">

          {text.badge}

        </p>

        <h2 className="mt-4 text-3xl font-bold text-[#123D2B] md:text-4xl">

          {text.heading}

        </h2>

        <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-gray-500">

          {text.description}

        </p>

      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">

        {technologies.map((technology, index) => {
          const Icon = technology.icon

          return (
            <motion.div
              key={technology.name}
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
                delay: reduceMotion ? 0 : index * 0.06,
              }}
              whileHover={
                reduceMotion ? undefined : { y: -5 }
              }
              className="min-w-0 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5 md:p-6"
            >

              <div
                style={{
                  backgroundColor: technology.background,
                  color: technology.color,
                }}
                className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl"
              >

                <Icon size={25} />

              </div>

              <h3
                lang="en"
                className="break-words font-bold text-[#123D2B]"
              >

                {technology.name}

              </h3>

              <p className="mt-2 break-words text-xs leading-relaxed text-gray-500">

                {text.technologies[index]}

              </p>

            </motion.div>
          )
        })}

      </div>

    </section>
  )
}