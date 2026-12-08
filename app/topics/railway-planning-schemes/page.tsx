import Link from 'next/link'
import {
  Container,
  Gauge,
  MapPinned,
  Network,
  Orbit,
  Package,
  Target,
  Warehouse,
} from 'lucide-react'

const planningTopics = [
  {
    href: '/topics/railway-planning-schemes/container-rail-terminals',
    title: 'Container Rail Terminals',
    subtitle: 'CRT & freight hubs',
    description: 'Container rail terminals — facilities, handling, and examination-oriented reference.',
    icon: Container,
    color: 'from-sky-500 to-blue-600',
  },
  {
    href: '/topics/railway-planning-schemes/engine-on-load',
    title: 'Engine On Load',
    subtitle: 'Locomotive operation',
    description: 'Engine on load — operating reference for examination and field use.',
    icon: Gauge,
    color: 'from-amber-500 to-yellow-600',
  },
  {
    href: '/topics/railway-planning-schemes/gati-shakti-terminals',
    title: 'Gati Shakti Terminals',
    subtitle: 'Rail terminals under Gati Shakti',
    description: 'Gati Shakti terminals — multimodal connectivity and examination-oriented reference.',
    icon: Network,
    color: 'from-orange-500 to-rose-600',
  },
  {
    href: '/topics/railway-planning-schemes/lwis-scheme',
    title: 'LWIS Scheme',
    subtitle: 'Liberalized Wagon Investment',
    description:
      'Liberalized Wagon Investment Scheme — private wagon investment, freight marketing, and examination-oriented notes.',
    icon: Warehouse,
    color: 'from-lime-500 to-green-600',
  },
  {
    href: '/topics/railway-planning-schemes/merry-go-round',
    title: 'Merry Go Round',
    subtitle: 'MGR freight circuit',
    description: 'Merry Go Round (MGR) — dedicated freight circuit working and examination-oriented reference.',
    icon: Orbit,
    color: 'from-indigo-500 to-violet-600',
  },
  {
    href: '/topics/railway-planning-schemes/mission-3000MT',
    title: 'Mission 3000 MT',
    subtitle: 'Freight & logistics',
    description: 'Mission 3000 MT — reference summary for the freight capacity mission.',
    icon: Target,
    color: 'from-purple-500 to-indigo-600',
  },
  {
    href: '/topics/railway-planning-schemes/national-logistics-policy',
    title: 'National Logistics Policy',
    subtitle: 'Policy framework',
    description: 'National Logistics Policy — framework, PM Gati Shakti links, and exam-focused notes.',
    icon: Package,
    color: 'from-teal-500 to-emerald-600',
  },
  {
    href: '/topics/railway-planning-schemes/national-rail-plan',
    title: 'National Rail Plan',
    subtitle: 'Network vision & projects',
    description: 'National Rail Plan — policy context, corridors, and examination-oriented summary.',
    icon: MapPinned,
    color: 'from-cyan-500 to-blue-600',
  },
]


const RailwayPlanningSchemesPage = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-cyan-50 via-sky-50 to-teal-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-12">
          <h1 className="mb-4 bg-linear-to-r from-cyan-600 via-sky-600 to-teal-600 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Railway Planning Schemes
          </h1>

          <div className="mx-auto max-w-3xl rounded-xl border border-white/20 bg-white/80 p-4 shadow-lg backdrop-blur-sm sm:rounded-2xl sm:p-6">
            <p className="mb-3 text-sm text-gray-600 sm:mb-4 sm:text-base md:text-lg">
              Browse planning and freight scheme topics — terminals, logistics policy, and capacity missions.
            </p>
            <p className="text-xs text-gray-500 sm:text-sm">Choose a topic below</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 sm:gap-6 lg:gap-8">
          {planningTopics.map((topic) => {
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
              <span className="font-semibold text-cyan-600">{planningTopics.length}</span> Railway Planning Schemes{' '}
              topics available
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RailwayPlanningSchemesPage
