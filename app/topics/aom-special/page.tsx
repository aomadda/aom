import Link from 'next/link'
import {
  BookMarked,
  BookOpen,
  BookOpenCheck,
  Calendar,
  CalendarDays,
  Clock,
  FileText,
  FolderOpen,
  Gauge,
  Hash,
  Landmark,
  Layers,
  Percent,
  Ruler,
  Scale,
  ScrollText,
  Shield,
  Timer,
} from 'lucide-react'

const aomSpecialTopics = [
  {
    href: '/topics/aom-special/distance-wise',
    title: 'Distance Wise',
    subtitle: 'Clearances & locations',
    description:
      'Indian Railways distances for AOM exam — signal overlap, detonators, ODC clearance, gradients, and related figures.',
    icon: Ruler,
    color: 'from-sky-500 to-blue-600',
  },
  {
    href: '/topics/aom-special/general-rules-all',
    title: 'General Rules All',
    subtitle: 'G&SR chapters & rules',
    description:
      'All General Rules chapters for AOM exam — rule numbers, titles, and chapter-wise reference in one place.',
    icon: BookOpenCheck,
    color: 'from-violet-500 to-indigo-600',
  },
  {
    href: '/topics/aom-special/general-subsidiary-rules-appendix',
    title: 'G&SR Appendix',
    subtitle: 'Appendices I–XVII',
    description:
      'General and Subsidiary Rules appendices for AOM exam — caution orders, LC gates, marshalling, shunting, SWR, and related instructions.',
    icon: Layers,
    color: 'from-fuchsia-500 to-pink-600',
  },
  {
    href: '/topics/aom-special/general-subsidiary-rules-chapters',
    title: 'G&SR Chapters',
    subtitle: 'Chapters I–XVIII',
    description:
      'General and Subsidiary Rules chapters for AOM exam — 18 chapters covering signals, block working, accidents, level crossings, and more.',
    icon: BookOpen,
    color: 'from-teal-500 to-cyan-600',
  },
  {
    href: '/topics/aom-special/numbers-wise',
    title: 'Numbers Wise',
    subtitle: 'Limits & counts',
    description:
      'Important Indian Railways numbers for AOM exam — wagon limits, dead engines, support wagons, and related figures.',
    icon: Hash,
    color: 'from-amber-500 to-orange-600',
  },
  {
    href: '/topics/aom-special/percentage-wise',
    title: 'Percentage Wise',
    subtitle: 'Rates & shares',
    description:
      'Important Indian Railways percentages for AOM exam — brake power, allowances, and related figures.',
    icon: Percent,
    color: 'from-emerald-500 to-green-600',
  },
  {
    href: '/topics/aom-special/permissions-authorisation',
    title: 'Permissions / Authorisation',
    subtitle: 'Sanctions & authority',
    description:
      'Permissions, sanctions, and authorised procedures for AOM exam — who may permit, sanction, or authorise railway operations.',
    icon: Shield,
    color: 'from-rose-500 to-red-600',
  },
  {
    href: '/topics/aom-special/railway-servants-discipline-appeal-rules-1968-all-rules',
    title: 'Railway Servants (D&A) Rules, 1968',
    subtitle: 'All parts & rules',
    description:
      'Complete Railway Servants (Discipline & Appeal) Rules, 1968 for AOM exam — all parts and rule titles in one place.',
    icon: Scale,
    color: 'from-stone-500 to-neutral-600',
  },
  {
    href: '/topics/aom-special/railway-servants-leave-rules-1949-all-rules',
    title: 'Railway Servants (Leave) Rules, 1949',
    subtitle: 'All leave rules',
    description:
      'Complete Railway Servants (Liberalised Leave) Rules, 1949 for AOM exam — all rule titles in one place.',
    icon: Calendar,
    color: 'from-zinc-500 to-gray-600',
  },
  {
    href: '/topics/aom-special/railway-servants-rest-rules-2005-all-rules',
    title: 'Railway Servants (Rest) Rules, 2005',
    subtitle: 'Hours of work & rest',
    description:
      'Complete Railway Servants (Hours of Work and Period of Rest) Rules, 2005 for AOM exam — all parts and rule titles in one place.',
    icon: Clock,
    color: 'from-neutral-500 to-stone-600',
  },
  {
    href: '/topics/aom-special/railway-services-conduct-rules-1966-all-rules',
    title: 'Railway Services (Conduct) Rules, 1966',
    subtitle: 'All parts & rules',
    description:
      'Complete Railway Services (Conduct) Rules, 1966 for AOM exam — all parts and rule titles in one place.',
    icon: ScrollText,
    color: 'from-slate-500 to-zinc-600',
  },
  {
    href: '/topics/aom-special/indian-railway-act-1989-all-acts',
    title: 'Railways Act, 1989',
    subtitle: 'All chapters & sections',
    description:
      'Complete Railways Act, 1989 for AOM exam — all chapters and section titles in one place.',
    icon: Landmark,
    color: 'from-blue-500 to-indigo-600',
  },
  {
    href: '/topics/aom-special/speed-restrictions',
    title: 'Speed Restrictions',
    subtitle: 'Limits & caution',
    description:
      'Indian Railways speed restrictions for AOM exam — temporary, permanent, and related speed limits.',
    icon: Gauge,
    color: 'from-orange-500 to-amber-600',
  },
  {
    href: '/topics/aom-special/standard-forms',
    title: 'Standard Forms',
    subtitle: 'Disciplinary proceedings',
    description:
      'Standard forms for disciplinary proceedings — SF-1 to SF series used in D&A cases, for AOM exam.',
    icon: FileText,
    color: 'from-cyan-500 to-sky-600',
  },
  {
    href: '/topics/aom-special/station-working-rules-appendix',
    title: 'SWR Appendix',
    subtitle: 'Appendices A–G',
    description:
      'Station Working Rules appendices for AOM exam — SWR appendices covering station-specific working instructions.',
    icon: FolderOpen,
    color: 'from-rose-500 to-pink-600',
  },
  {
    href: '/topics/aom-special/station-working-rules-chapters',
    title: 'SWR Chapters',
    subtitle: 'SWR chapter list',
    description:
      'Station Working Rules chapters for AOM exam — chapter-wise SWR reference in one place.',
    icon: BookMarked,
    color: 'from-teal-500 to-emerald-600',
  },
  {
    href: '/topics/aom-special/timings-wise',
    title: 'Timings Wise',
    subtitle: 'Time limits',
    description:
      'Important Indian Railways timings for AOM exam — notice periods, validity, and operational time limits.',
    icon: Timer,
    color: 'from-violet-500 to-purple-600',
  },
  {
    href: '/topics/aom-special/years-wise',
    title: 'Years Wise',
    subtitle: 'Years & periods',
    description:
      'Important years and time periods for AOM exam — acts, rules, and railway operational timelines.',
    icon: CalendarDays,
    color: 'from-amber-500 to-yellow-600',
  },
]


const AOMSpecialPage = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-sky-50 to-violet-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-12">
          <h1 className="mb-4 bg-linear-to-r from-indigo-600 via-sky-600 to-violet-600 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            AOM Special
          </h1>

          <div className="mx-auto max-w-3xl rounded-xl border border-white/20 bg-white/80 p-4 shadow-lg backdrop-blur-sm sm:rounded-2xl sm:p-6">
            <p className="mb-3 text-sm text-gray-600 sm:mb-4 sm:text-base md:text-lg">
              Exam-oriented AOM notes grouped by distances, timings, percentages, and related topics.
            </p>
            <p className="text-xs text-gray-500 sm:text-sm">Choose a topic below</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 sm:gap-6 lg:gap-8">
          {aomSpecialTopics.map((topic) => {
            const Icon = topic.icon

            return (
              <div key={topic.href}>
                <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/20 bg-white/90 shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-2xl sm:rounded-2xl">
                  <div className={`relative overflow-hidden bg-linear-to-r ${topic.color} p-4 sm:p-6`}>
                    <div className="absolute inset-0 bg-black/5" />
                    <div className="relative z-10 flex items-start justify-between">
                      <div className="flex-1">
                        <Icon className="mb-2 h-9 w-9 text-white sm:h-10 sm:w-10" strokeWidth={1.75} />
                        <h3 className="mb-1 text-lg font-bold text-white sm:text-xl">{topic.title}</h3>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-4 sm:p-6">
                    <p className="mb-2 text-xs font-semibold tracking-wide text-gray-500 uppercase">
                      {topic.subtitle}
                    </p>
                    <p className="mb-4 flex-1 text-sm text-gray-600 sm:text-base">{topic.description}</p>

                    <div className="mt-auto border-t border-gray-200 pt-4">
                      <Link
                        href={topic.href}
                        className={`inline-flex items-center bg-linear-to-r ${topic.color} bg-clip-text text-sm font-semibold text-transparent`}
                      >
                        Open topic
                        <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block rounded-xl border border-white/20 bg-white/60 p-6 shadow-lg backdrop-blur-sm">
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-indigo-600">{aomSpecialTopics.length}</span> AOM Special{' '}
              topics available
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AOMSpecialPage
