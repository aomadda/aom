import Link from 'next/link'
import {
  BarChart3,
  Box,
  Calendar,
  Database,
  Eye,
  FileText,
  FolderOpen,
  Globe,
  Grid3X3,
  Landmark,
  Laptop,
  Layers,
  Map,
  MessageSquare,
  Monitor,
  Network,
  Radio,
  Receipt,
  Scale,
  Shield,
  Sparkles,
  Ticket,
  TrainFront,
  Users,
  Wallet,
} from 'lucide-react'

const itApplicationTopics = [
  {
    href: '/topics/information-technology-apps/anubhav',
    title: 'Anubhav',
    subtitle: 'Anubhav',
    description: 'Anubhav.',
    icon: Sparkles,
    color: 'from-amber-500 to-orange-600',
  },
  {
    href: '/topics/information-technology-apps/arpan',
    title: 'Advanced Railway Pension Access Network (ARPAN)',
    subtitle: 'ARPAN',
    description: 'Advanced Railway Pension Access Network (ARPAN).',
    icon: Landmark,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    href: '/topics/information-technology-apps/cpgrams',
    title: 'Centralized Public Grievance Redress and Monitoring System (CPGRAMS)',
    subtitle: 'CPGRAMS',
    description: 'Centralized Public Grievance Redress and Monitoring System (CPGRAMS).',
    icon: MessageSquare,
    color: 'from-rose-500 to-pink-600',
  },
  {
    href: '/topics/information-technology-apps/cms',
    title: 'CMS',
    subtitle: 'Crew management',
    description: 'Crew Management System objectives, feature list, and coverage statistics.',
    icon: Users,
    color: 'from-zinc-500 to-amber-600',
  },
  {
    href: '/topics/information-technology-apps/coa',
    title: 'COA',
    subtitle: 'Accounting',
    description: 'COA application materials and related study references.',
    icon: Receipt,
    color: 'from-lime-500 to-green-600',
  },
  {
    href: '/topics/information-technology-apps/cois',
    title: 'COIS',
    subtitle: 'Coaching operations',
    description: 'Coaching Operations Information System within ICMS, with modules, functions, and role notes.',
    icon: Box,
    color: 'from-purple-500 to-cyan-600',
  },
  {
    href: '/topics/information-technology-apps/icms',
    title: 'ICMS',
    subtitle: 'Integrated management',
    description: 'ICMS app page with related content and references.',
    icon: Monitor,
    color: 'from-indigo-500 to-violet-600',
  },
  {
    href: '/topics/information-technology-apps/integrated-payroll-and-accounting-system',
    title: 'Integrated Payroll and Accounting System (IPAS)',
    subtitle: 'IPAS',
    description: 'Integrated Payroll and Accounting System (IPAS).',
    icon: Wallet,
    color: 'from-lime-500 to-emerald-600',
  },
  {
    href: '/topics/information-technology-apps/limbs',
    title: 'Legal Information Management Briefing System (LIMBS)',
    subtitle: 'LIMBS',
    description: 'Legal Information Management Briefing System (LIMBS).',
    icon: Scale,
    color: 'from-violet-500 to-indigo-600',
  },
  {
    href: '/topics/information-technology-apps/rms',
    title: 'RMS',
    subtitle: 'Rake management',
    description: 'Rake Management System as a FOIS subsystem, with core functions and development notes.',
    icon: Layers,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    href: '/topics/information-technology-apps/rtis',
    title: 'RTIS',
    subtitle: 'Live train tracking',
    description: 'Real Time Train Information System: GPS, COA, IRN, and roll-out status notes.',
    icon: Radio,
    color: 'from-blue-500 to-indigo-600',
  },
  {
    href: '/topics/information-technology-apps/satsang',
    title: 'SATSANG',
    subtitle: 'Timetable planning',
    description: 'Software Aided Train Scheduling And Network Governance: scheduling, PRESS, and implementation notes.',
    icon: Calendar,
    color: 'from-slate-500 to-cyan-600',
  },
  {
    href: '/topics/information-technology-apps/tms',
    title: 'TMS',
    subtitle: 'Traffic systems',
    description: 'Traffic management application references and study points.',
    icon: Network,
    color: 'from-teal-500 to-cyan-600',
  },
  {
    href: '/topics/information-technology-apps/e-drishti',
    title: 'E-Drishti',
    subtitle: 'Monitoring',
    description: 'Dashboards, monitoring views, and app-related reference material.',
    icon: Eye,
    color: 'from-cyan-500 to-sky-600',
  },
  {
    href: '/topics/information-technology-apps/e-office',
    title: 'e-Office',
    subtitle: 'e-Office',
    description: 'e-Office.',
    icon: FolderOpen,
    color: 'from-sky-500 to-blue-600',
  },
  {
    href: '/topics/information-technology-apps/ess',
    title: 'ESS',
    subtitle: 'Employee self service',
    description: 'Employee self service references and related application notes.',
    icon: Laptop,
    color: 'from-emerald-500 to-teal-600',
  },
  
  {
    href: '/topics/information-technology-apps/ewss',
    title: 'EWSS',
    subtitle: 'System support',
    description: 'EWSS application content and supporting study material.',
    icon: Shield,
    color: 'from-violet-500 to-fuchsia-600',
  },
  {
    href: '/topics/information-technology-apps/fois',
    title: 'FOIS',
    subtitle: 'Freight operations',
    description: 'Freight Operation Information System page with introduction and feature details.',
    icon: TrainFront,
    color: 'from-cyan-500 to-blue-600',
  },
  {
    href: '/topics/information-technology-apps/human-resource-management-system',
    title: 'Human Resource Management System (HRMS)',
    subtitle: 'HRMS',
    description: 'Human Resource Management System (HRMS).',
    icon: Users,
    color: 'from-cyan-500 to-indigo-600',
  },
  {
    href: '/topics/information-technology-apps/rsms',
    title: 'RSMS',
    subtitle: 'Management system',
    description: 'RSMS concepts, workflow references, and application-related content.',
    icon: BarChart3,
    color: 'from-amber-500 to-orange-600',
  },
  {
    href: '/topics/information-technology-apps/tdms',
    title: 'TDMS',
    subtitle: 'Data management',
    description: 'Train or data management references collected for quick revision.',
    icon: Database,
    color: 'from-blue-500 to-sky-600',
  },
  {
    href: '/topics/information-technology-apps/pms',
    title: 'PMS',
    subtitle: 'Project systems',
    description: 'PMS-related topic page for references and future content.',
    icon: Grid3X3,
    color: 'from-pink-500 to-rose-600',
  },
  {
    href: '/topics/information-technology-apps/rshc',
    title: 'RSHC',
    subtitle: 'Health systems',
    description: 'RSHC application references and future content entry point.',
    icon: Globe,
    color: 'from-rose-500 to-pink-600',
  },
  {
    href: '/topics/information-technology-apps/ntes',
    title: 'NTES',
    subtitle: 'Train enquiry',
    description: 'National Train Enquiry System references and related notes.',
    icon: Map,
    color: 'from-sky-500 to-cyan-600',
  },
  
  {
    href: '/topics/information-technology-apps/prs-application',
    title: 'PRS Application',
    subtitle: 'Passenger reservation',
    description: 'Passenger reservation system application page and related material.',
    icon: FileText,
    color: 'from-fuchsia-500 to-pink-600',
  },
  {
    href: '/topics/information-technology-apps/uts-application',
    title: 'UTS Application',
    subtitle: 'Ticketing',
    description: 'Unreserved ticketing system application references and notes.',
    icon: Ticket,
    color: 'from-orange-500 to-amber-600',
  },
]


const ITApplications = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-cyan-50 via-sky-50 to-blue-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-12">
          <h1 className="mb-4 bg-linear-to-r from-cyan-600 via-sky-600 to-blue-600 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Information technology apps
          </h1>

          <div className="mx-auto max-w-3xl rounded-xl border border-white/20 bg-white/80 p-4 shadow-lg backdrop-blur-sm sm:rounded-2xl sm:p-6">
            <p className="mb-3 text-sm text-gray-600 sm:mb-4 sm:text-base md:text-lg">
              Browse the available IT application topics below. More application topics can be added to this grid later without changing the layout.
            </p>
            <p className="text-xs text-gray-500 sm:text-sm">Choose a topic below</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 sm:gap-6 lg:gap-8">
          {itApplicationTopics.map((topic) => {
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
              <span className="font-semibold text-cyan-600">{itApplicationTopics.length}</span> Information technology apps{' '}
              topics available
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ITApplications
