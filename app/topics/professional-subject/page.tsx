import Link from 'next/link'
import {
  Boxes,
  Disc,
  Gauge,
  Ruler,
  TriangleAlert,
  Users,
  Warehouse,
  Wrench,
} from 'lucide-react'

const professionalSubjectTopics = [
  {
    href: '/topics/professional-subject/accident-inquiries',
    title: 'Accident Inquiries',
    subtitle: 'Inquiry notes',
    description: 'Accident inquiry study notes for the AOM professional subject.',
    icon: TriangleAlert,
    color: 'from-rose-500 to-orange-600',
  },
  {
    href: '/topics/professional-subject/brake-feel-test-and-brake-power-test',
    title: 'Brake Feel Test and Brake Power Test',
    subtitle: 'Brake tests',
    description: 'Brake feel test and brake power test study notes for the AOM professional subject.',
    icon: Disc,
    color: 'from-red-500 to-orange-600',
  },
  {
    href: '/topics/professional-subject/double-stack-dwarf-container',
    title: 'Double Stack Dwarf Container',
    subtitle: 'Container loading',
    description: 'Double stack dwarf container study notes for the AOM professional subject.',
    icon: Boxes,
    color: 'from-sky-500 to-cyan-600',
  },
  {
    href: '/topics/professional-subject/gati-shakti-cargo-terminal',
    title: 'Gati Shakti Cargo Terminal',
    subtitle: 'Cargo terminal',
    description: 'Gati Shakti cargo terminal study notes for the AOM professional subject.',
    icon: Warehouse,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    href: '/topics/professional-subject/maintenance-traffic-spare-coaches',
    title: 'Maintenance Traffic Spare Coaches',
    subtitle: 'Coach holding',
    description: 'Maintenance, traffic and spare coaches study notes for the AOM professional subject.',
    icon: Wrench,
    color: 'from-amber-500 to-orange-600',
  },
  {
    href: '/topics/professional-subject/over-dimensional-consignment',
    title: 'Over Dimensional Consignment',
    subtitle: 'ODC movement',
    description: 'Over dimensional consignment study notes for the AOM professional subject.',
    icon: Ruler,
    color: 'from-violet-500 to-indigo-600',
  },
  {
    href: '/topics/professional-subject/operating-staff-categorization',
    title: 'Operating Staff Categorization',
    subtitle: 'Staff categories',
    description: 'Operating staff categorization study notes for the AOM professional subject.',
    icon: Users,
    color: 'from-fuchsia-500 to-pink-600',
  },
  {
    href: '/topics/professional-subject/private-freight-terminal',
    title: 'Private Freight Terminal',
    subtitle: 'PFT',
    description: 'Private freight terminal study notes for the AOM professional subject.',
    icon: Warehouse,
    color: 'from-cyan-500 to-sky-600',
  },
  {
    href: '/topics/professional-subject/speeds-of-wagons',
    title: 'Speeds of Wagons',
    subtitle: 'Wagon speeds',
    description: 'Speeds of wagons study notes for the AOM professional subject.',
    icon: Gauge,
    color: 'from-orange-500 to-amber-600',
  },
]


const ProfessionalSubjectPage = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-orange-50 via-amber-50 to-yellow-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-12">
          <h1 className="mb-4 bg-linear-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Professional Subject
          </h1>

          <div className="mx-auto max-w-3xl rounded-xl border border-white/20 bg-white/80 p-4 shadow-lg backdrop-blur-sm sm:rounded-2xl sm:p-6">
            <p className="mb-3 text-sm text-gray-600 sm:mb-4 sm:text-base md:text-lg">
              AOM professional subject notes — accident inquiries, brake feel and brake power tests, containers, terminals, coaches, ODC, staff categorization, and wagon speeds.
            </p>
            <p className="text-xs text-gray-500 sm:text-sm">Choose a topic below</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 sm:gap-6 lg:gap-8">
          {professionalSubjectTopics.map((topic) => {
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
              <span className="font-semibold text-orange-600">{professionalSubjectTopics.length}</span> Professional Subject{' '}
              topics available
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfessionalSubjectPage
