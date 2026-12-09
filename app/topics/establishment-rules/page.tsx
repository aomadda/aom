import Link from 'next/link'
import {
  ArrowLeftRight,
  BadgePlus,
  Banknote,
  BookMarked,
  BookOpen,
  Briefcase,
  ClipboardCheck,
  ClipboardList,
  Clock,
  FileCheck,
  FileStack,
  Gift,
  GraduationCap,
  Handshake,
  HardHat,
  Heart,
  HeartHandshake,
  Home,
  Landmark,
  Megaphone,
  MessageSquare,
  Monitor,
  PiggyBank,
  Plane,
  Plus,
  RefreshCw,
  Scale,
  School,
  ScrollText,
  Shield,
  Timer,
  TrendingUp,
  UserPlus,
  UserRoundPlus,
  Users,
  UsersRound,
  Wallet,
} from 'lucide-react'

const establishmentTopics = [
  {
    href: '/topics/establishment-rules/advances-in-railways',
    title: 'Advances in Railways',
    subtitle: 'Advances',
    description: 'Advances in Railways.',
    icon: Banknote,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    href: '/topics/establishment-rules/apar',
    title: 'APAR',
    subtitle: 'Performance appraisal',
    description: 'Annual Performance Appraisal Report — process, timelines, and railway norms.',
    icon: ClipboardList,
    color: 'from-teal-500 to-emerald-600',
  },
  {
    href: '/topics/establishment-rules/cat',
    title: 'CAT',
    subtitle: 'Central Administrative Tribunal',
    description:
      'Central Administrative Tribunal — jurisdiction, functioning, and service-related disputes for railway employees.',
    icon: Scale,
    color: 'from-rose-500 to-pink-600',
  },
  {
    href: '/topics/establishment-rules/central-training-institutes',
    title: 'Central Training Institutes',
    subtitle: 'CTIs',
    description: 'Central Training Institutes.',
    icon: GraduationCap,
    color: 'from-indigo-500 to-violet-600',
  },
  {
    href: '/topics/establishment-rules/compassionate-ground-appointments',
    title: 'Compassionate Ground Appointments',
    subtitle: 'CGA',
    description: 'Compassionate Ground Appointments.',
    icon: Heart,
    color: 'from-rose-500 to-red-600',
  },
  {
    href: '/topics/establishment-rules/creation-extension-and-surrender-of-posts',
    title: 'Creation, Extension and Surrender of Posts',
    subtitle: 'Posts',
    description: 'Creation, extension and surrender of posts.',
    icon: BadgePlus,
    color: 'from-cyan-500 to-blue-600',
  },
  {
    href: '/topics/establishment-rules/creation-of-posts-against-new-assets',
    title: 'Creation of Posts against New Assets',
    subtitle: 'New assets',
    description: 'Creation of posts against new assets.',
    icon: Plus,
    color: 'from-sky-500 to-cyan-600',
  },
  {
    href: '/topics/establishment-rules/deputation',
    title: 'Deputation',
    subtitle: 'Deputation',
    description: 'Deputation.',
    icon: Briefcase,
    color: 'from-amber-500 to-yellow-600',
  },
  {
    href: '/topics/establishment-rules/different-types-of-posts-including-work-charged-posts',
    title: 'Different Types of Posts including Work Charged Posts',
    subtitle: 'Work charged posts',
    description: 'Different types of posts, including work charged posts.',
    icon: HardHat,
    color: 'from-orange-500 to-amber-600',
  },
  {
    href: '/topics/establishment-rules/engineering-time-allowance',
    title: 'Engineering Time Allowance',
    subtitle: 'ETA',
    description:
      'Provision of Engineering Time Allowance(ETA) for Faster execution of capacity enhancement/asset maintenance works.',
    icon: Timer,
    color: 'from-amber-500 to-orange-600',
  },
  {
    href: '/topics/establishment-rules/Ex-gratia-payment-and-incentive-bonus-scheme',
    title: 'Ex-gratia Payment and Incentive Bonus Scheme',
    subtitle: 'Ex-gratia',
    description: 'Ex-gratia payment and incentive bonus scheme.',
    icon: Gift,
    color: 'from-pink-500 to-rose-600',
  },
  {
    href: '/topics/establishment-rules/general-conditions-of-service-in-railways',
    title: 'General Conditions of Service in Railways',
    subtitle: 'Service conditions',
    description: 'General conditions of service in Railways.',
    icon: ScrollText,
    color: 'from-violet-500 to-indigo-600',
  },
  {
    href: '/topics/establishment-rules/govt-pension',
    title: 'Government Pension',
    subtitle: 'OPS & pension rules',
    description: 'Government / old pension scheme concepts and railway pension references.',
    icon: Landmark,
    color: 'from-stone-500 to-neutral-600',
  },
  {
    href: '/topics/establishment-rules/hrms',
    title: 'HRMS',
    subtitle: 'Human resource system',
    description: 'AIMS HRMS portal, self-service, manuals, and settlement-related overview for employees.',
    icon: Users,
    color: 'from-cyan-500 to-sky-600',
  },
  {
    href: '/topics/establishment-rules/initial-and-in-service-training',
    title: 'Initial and In-service Training',
    subtitle: 'Training',
    description: 'Initial and in-service training.',
    icon: BookOpen,
    color: 'from-teal-500 to-cyan-600',
  },
  {
    href: '/topics/establishment-rules/irec',
    title: 'IREC',
    subtitle: 'Indian Railway Establishment Code',
    description: 'IREC references and code provisions for establishment matters.',
    icon: BookMarked,
    color: 'from-lime-500 to-green-600',
  },
  {
    href: '/topics/establishment-rules/irem',
    title: 'IREM',
    subtitle: 'Indian Railway Establishment Manual',
    description: 'IREM chapters and establishment procedures for railway servants.',
    icon: BookOpen,
    color: 'from-green-500 to-emerald-600',
  },
  {
    href: '/topics/establishment-rules/joining-time',
    title: 'Joining Time',
    subtitle: 'Joining time',
    description: 'Joining time.',
    icon: Clock,
    color: 'from-sky-500 to-blue-600',
  },
  {
    href: '/topics/establishment-rules/joint-consultative-machinery',
    title: 'Joint Consultative Machinery',
    subtitle: 'JCM & staff–government dialogue',
    description:
      'Joint Consultative Machinery — levels, councils, and examination-oriented reference for central services.',
    icon: UsersRound,
    color: 'from-violet-500 to-fuchsia-600',
  },
  {
    href: '/topics/establishment-rules/leave-travel-concession',
    title: 'Leave Travel Concession',
    subtitle: 'LTC rules',
    description: 'LTC entitlement, blocks, family, and journey rules for railway employees.',
    icon: Plane,
    color: 'from-sky-500 to-cyan-600',
  },
  {
    href: '/topics/establishment-rules/macp',
    title: 'MACP',
    subtitle: 'Assured career progression',
    description: 'Modified Assured Career Progression — grades, benchmarks, and MACP cycles.',
    icon: TrendingUp,
    color: 'from-emerald-500 to-green-600',
  },
  {
    href: '/topics/establishment-rules/manpower-planning-rightsizing-benchmarking',
    title: 'Manpower Planning, Rightsizing and Benchmarking',
    subtitle: 'Manpower',
    description: 'Manpower planning, rightsizing and benchmarking.',
    icon: UsersRound,
    color: 'from-lime-500 to-emerald-600',
  },
  {
    href: '/topics/establishment-rules/master-circulars',
    title: 'Master Circulars',
    subtitle: 'Board & policy compilations',
    description: 'Key master circulars and consolidated instructions for railway administration.',
    icon: ScrollText,
    color: 'from-violet-500 to-purple-600',
  },
  {
    href: '/topics/establishment-rules/national-pension-scheme',
    title: 'National Pension Scheme',
    subtitle: 'NPS',
    description: 'NPS for railway employees — Tier I & II, contributions, and withdrawal overview.',
    icon: PiggyBank,
    color: 'from-slate-500 to-zinc-600',
  },
  {
    href: '/topics/establishment-rules/online-training',
    title: 'Online Training',
    subtitle: 'Online training',
    description: 'Online training.',
    icon: Monitor,
    color: 'from-blue-500 to-indigo-600',
  },
  {
    href: '/topics/establishment-rules/over-time',
    title: 'Over Time',
    subtitle: 'Overtime',
    description: 'Over time.',
    icon: Timer,
    color: 'from-orange-500 to-red-600',
  },
  {
    href: '/topics/establishment-rules/payment-of-wages',
    title: 'Payment of Wages',
    subtitle: 'Wages',
    description: 'Payment of wages.',
    icon: Wallet,
    color: 'from-emerald-500 to-green-600',
  },
  {
    href: '/topics/establishment-rules/permanent-negotiating-machinery',
    title: 'Permanent Negotiating Machinery',
    subtitle: 'PNM & joint consultations',
    description:
      'Permanent Negotiating Machinery — forums, union–management dialogue, and examination-oriented reference.',
    icon: Handshake,
    color: 'from-fuchsia-500 to-pink-600',
  },
  {
    href: '/topics/establishment-rules/prem',
    title: 'PREM',
    subtitle: 'Participation in management',
    description: 'PREM — Participation of Railway Employees in Management, examination-oriented reference.',
    icon: FileStack,
    color: 'from-zinc-500 to-neutral-600',
  },
  {
    href: '/topics/establishment-rules/public-complaints',
    title: 'Public Complaints',
    subtitle: 'Grievance handling',
    description: 'Public complaint mechanisms, channels, and railway citizen-facing norms.',
    icon: Megaphone,
    color: 'from-red-500 to-rose-600',
  },
  {
    href: '/topics/establishment-rules/quarters',
    title: 'Quarters',
    subtitle: 'Railway housing',
    description: 'Allotment, types of quarters, and related establishment notes.',
    icon: Home,
    color: 'from-orange-500 to-amber-600',
  },
  {
    href: '/topics/establishment-rules/railway-recruitment-boards',
    title: 'Railway Recruitment Boards',
    subtitle: 'RRB',
    description: 'Railway Recruitment Boards.',
    icon: Landmark,
    color: 'from-blue-500 to-sky-600',
  },
  {
    href: '/topics/establishment-rules/railway-recruitment-cells',
    title: 'Railway Recruitment Cells',
    subtitle: 'RRC',
    description: 'Railway Recruitment Cells.',
    icon: UserPlus,
    color: 'from-cyan-500 to-teal-600',
  },
  {
    href: '/topics/establishment-rules/railway-schools-and-institutes',
    title: 'Railway Schools and Institutes',
    subtitle: 'Schools',
    description: 'Railway schools and institutes.',
    icon: School,
    color: 'from-amber-500 to-orange-600',
  },
  {
    href: '/topics/establishment-rules/recruitment-and-training',
    title: 'Recruitment and Training',
    subtitle: 'Recruitment',
    description: 'Recruitment and training.',
    icon: UserRoundPlus,
    color: 'from-violet-500 to-purple-600',
  },
  {
    href: '/topics/establishment-rules/recruitment-in-different-services',
    title: 'Recruitment in Different Services',
    subtitle: 'Services',
    description: 'Recruitment in different services.',
    icon: Users,
    color: 'from-indigo-500 to-blue-600',
  },
  {
    href: '/topics/establishment-rules/refresher-courses',
    title: 'Refresher Courses',
    subtitle: 'Refresher',
    description: 'Refresher courses.',
    icon: RefreshCw,
    color: 'from-teal-500 to-emerald-600',
  },
  {
    href: '/topics/establishment-rules/reservation-policy',
    title: 'Reservation Policy',
    subtitle: 'Reservation',
    description: 'Reservation policy.',
    icon: Shield,
    color: 'from-rose-500 to-orange-600',
  },
  {
    href: '/topics/establishment-rules/retirement-benefits',
    title: 'Retirement Benefits',
    subtitle: 'Retirement',
    description: 'Retirement benefits.',
    icon: PiggyBank,
    color: 'from-stone-500 to-amber-600',
  },
  {
    href: '/topics/establishment-rules/selection-suitability-trade-tests',
    title: 'Selection, Suitability and Trade Tests',
    subtitle: 'Selection',
    description: 'Selection, suitability and trade tests.',
    icon: ClipboardCheck,
    color: 'from-fuchsia-500 to-violet-600',
  },
  {
    href: '/topics/establishment-rules/seniority-lien-inter-railway-and-inter-division-transfers',
    title: 'Seniority, Lien, Inter-Railway and Inter-Division Transfers',
    subtitle: 'Seniority and lien',
    description: 'Seniority, lien, inter-railway and inter-division transfers.',
    icon: ArrowLeftRight,
    color: 'from-purple-500 to-fuchsia-600',
  },
  {
    href: '/topics/establishment-rules/service-rules',
    title: 'Service Rules',
    subtitle: 'Conduct & conditions',
    description: 'Railway service conditions, classifications, and linked establishment concepts.',
    icon: FileCheck,
    color: 'from-indigo-500 to-blue-600',
  },
  {
    href: '/topics/establishment-rules/staff-benefit-fund',
    title: 'Staff Benefit Fund',
    subtitle: 'Welfare schemes',
    description: 'Staff Benefit Fund — membership, advances, and welfare benefits.',
    icon: HeartHandshake,
    color: 'from-rose-500 to-pink-600',
  },
  {
    href: '/topics/establishment-rules/staff-grievances-redressal-mechanism',
    title: 'Staff Grievances Redressal Mechanism',
    subtitle: 'Grievances',
    description: 'Staff grievances redressal mechanism.',
    icon: MessageSquare,
    color: 'from-red-500 to-orange-600',
  },
  {
    href: '/topics/establishment-rules/staff-welfare',
    title: 'Staff Welfare',
    subtitle: 'Welfare',
    description: 'Staff welfare.',
    icon: HeartHandshake,
    color: 'from-pink-500 to-rose-600',
  },
  {
    href: '/topics/establishment-rules/training-centers-in-zones-divisions-and-workshops',
    title: 'Training Centers in Zones, Divisions and Workshops',
    subtitle: 'Training centers',
    description: 'Training centers in zones, divisions and workshops.',
    icon: School,
    color: 'from-green-500 to-teal-600',
  },
  {
    href: '/topics/establishment-rules/training-modules-for-different-posts',
    title: 'Training Modules for Different Posts',
    subtitle: 'Training modules',
    description: 'Training modules for different posts.',
    icon: BookMarked,
    color: 'from-lime-500 to-green-600',
  },
  {
    href: '/topics/establishment-rules/training-under-apprentice-act',
    title: 'Training under Apprentice Act',
    subtitle: 'Apprentice Act',
    description: 'Training under the Apprentice Act.',
    icon: GraduationCap,
    color: 'from-amber-500 to-lime-600',
  },
  {
    href: '/topics/establishment-rules/transfers',
    title: 'Transfers',
    subtitle: 'Posting & mutual transfer',
    description: 'Transfer policy, inter-railway moves, and procedural highlights.',
    icon: ArrowLeftRight,
    color: 'from-fuchsia-500 to-purple-600',
  },
]


const EstablishmentRulesPage = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-violet-50 via-indigo-50 to-fuchsia-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-12">
          <h1 className="mb-4 bg-linear-to-r from-violet-600 via-indigo-600 to-fuchsia-600 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Establishment Rules
          </h1>

          <div className="mx-auto max-w-3xl rounded-xl border border-white/20 bg-white/80 p-4 shadow-lg backdrop-blur-sm sm:rounded-2xl sm:p-6">
            <p className="mb-3 text-sm text-gray-600 sm:mb-4 sm:text-base md:text-lg">
              Browse establishment study topics below — HR, career progression, housing, welfare, and transfers.
            </p>
            <p className="text-xs text-gray-500 sm:text-sm">Choose a topic below</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 sm:gap-6 lg:gap-8">
          {establishmentTopics.map((topic) => {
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
              <span className="font-semibold text-violet-600">{establishmentTopics.length}</span> Establishment Rules{' '}
              topics available
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EstablishmentRulesPage
