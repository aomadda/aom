import Link from 'next/link'
import {
  BadgeCheck,
  BadgePercent,
  Binoculars,
  Briefcase,
  Cable,
  CalendarCheck,
  ChartColumn,
  ClipboardList,
  Clock,
  Construction,
  Container,
  Cpu,
  Fence,
  Fuel,
  Gauge,
  Hammer,
  Headset,
  LayoutDashboard,
  Library,
  ListChecks,
  ListOrdered,
  Medal,
  Megaphone,
  NotebookPen,
  Package,
  PlugZap,
  Radio,
  RotateCw,
  Ruler,
  ShieldCheck,
  Ship,
  Table,
  TrainFront,
  TrainFrontTunnel,
  Truck,
  UserRoundCog,
  Users,
  Warehouse,
  Waypoints,
  Wrench,
  Zap,
} from 'lucide-react'

const manualTopics = [
  {
    href: '/topics/indian-railways-operating-manual/track-machines',
    title: 'Track Machines',
    subtitle: 'Block period & output',
    description:
      'Track maintenance machines for AOM exam — tamping, ballast cleaning, track renewal, block timings, output, and speed restrictions.',
    icon: Hammer,
    color: 'from-amber-500 to-orange-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/registers-and-records-preservation-period',
    title: 'Normal period for which Station Operating Registers and Records are required to be preserved',
    subtitle: 'Station Operating Registers and Records',
    description: 'Most of these registers can be computerised, clubbed & some can be eliminated',
    icon: ClipboardList,
    color: 'from-sky-500 to-indigo-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/public-and-staff-notices-for-exhibition',
    title: 'Public and Staff notices for exhibition',
    subtitle: 'Notices and Publications',
    description:
      'The following Notices and Publications, besides those, which may be ordered from time to time, shall be exhibited at each station in conspicuous places.',
    icon: Megaphone,
    color: 'from-violet-500 to-indigo-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/station-master-responsibility-for-assurance',
    title: "SM's responsibility for assurance",
    subtitle: 'Independent charge',
    description:
      "Station Master's responsibility before allowing employees to take independent charge-",
    icon: ShieldCheck,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/working-of-trains',
    title: 'WORKING OF TRAINS',
    subtitle: 'General',
    description:
      'No person shall drive a train unless he is in possession of a valid certificate of competency issued by an authorized officer.',
    icon: TrainFront,
    color: 'from-rose-500 to-orange-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/ordering-of-goods-train',
    title: 'Ordering of Goods Train',
    subtitle: 'Train Notice',
    description:
      'The message from Divisional Control that a train is scheduled to leave from a Station or Yard at a certain time. is known as the Train Notice.',
    icon: ListOrdered,
    color: 'from-amber-500 to-yellow-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/planning-of-locomotives',
    title: 'Planning of Locomotives',
    subtitle: 'Power Plan',
    description:
      'The power plan indicates the daily average number of locos required and planned for freight services section wise for each division',
    icon: Gauge,
    color: 'from-cyan-500 to-teal-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/wagon-holding',
    title: 'Wagon Holding',
    subtitle: 'Interchange Balance',
    description:
      'Proper estimation and projection of requirement, proper planning and working at various stages of freight operations is necessary for keeping wagon holding low.',
    icon: Container,
    color: 'from-fuchsia-500 to-violet-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/wagon-turn-round',
    title: 'Wagon Turn Round:',
    subtitle: 'S / (L+R)',
    description:
      'The interval between two successive loadings calculated from the time a wagon is placed for loading till the time it again becomes available for reloading is the actual turn round.',
    icon: RotateCw,
    color: 'from-indigo-500 to-sky-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/engine-utilisation',
    title: 'Engine Utilisation:',
    subtitle: 'Engine Utilizations',
    description:
      'Engines being costly resources their utilization have to be carefully monitored.',
    icon: Fuel,
    color: 'from-orange-500 to-amber-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/over-dimensional-consignment',
    title: 'Over Dimensional Consignment',
    subtitle: 'ODC',
    description:
      'Consignments, which when loaded upon a wagon, would infringe the maximum standard moving dimension, at any point, on the entire route, from the booking station to the destination, including via break of gauge is called an Over Dimensional Consignment (ODC).',
    icon: Ruler,
    color: 'from-teal-500 to-cyan-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/control-organization',
    title: 'Control Organization',
    subtitle: 'Train Control',
    description:
      'The Control Organization of Indian Railways is the nerve centre of train operations.',
    icon: Radio,
    color: 'from-sky-500 to-indigo-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/chief-controller',
    title: 'Chief Controller',
    subtitle: 'In-charge',
    description:
      'The Chief controller is in- overall charge of control office and is responsible for the total transportation of the Division on day to day basis.',
    icon: UserRoundCog,
    color: 'from-teal-500 to-emerald-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/section-controller',
    title: 'Section Controller:',
    subtitle: 'responsible for',
    description: 'The Section Controller shall be responsible for:',
    icon: Headset,
    color: 'from-sky-500 to-cyan-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/traction-loco-controller',
    title: 'Power Controller/Traction Loco Controller:',
    subtitle: 'engine utilization',
    description:
      'Planning and directing engine movements so as to ensure efficient engine utilization and maintaining the prescribed charts, and regular statistics.',
    icon: Zap,
    color: 'from-amber-500 to-yellow-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/traction-power-controller',
    title: 'Traction Power Controller:',
    subtitle: 'responsible for',
    description: 'Traction Power Controller shall be responsible for:',
    icon: PlugZap,
    color: 'from-violet-500 to-fuchsia-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/order-of-precedence-of-trains',
    title: 'General Order of Precedence of Trains',
    subtitle: 'COM',
    description:
      'Unless specific orders to the contrary are issued by the COM or by those acting on his behalf, the following general orders of precedence shall be observed by control and stations.',
    icon: Medal,
    color: 'from-rose-500 to-pink-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/books-and-records-kept-in-control-office',
    title: 'Books/Documents and basic records to be kept in Control Office',
    subtitle: 'Control Office',
    description: 'Station Working Rules of all stations.',
    icon: Library,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/registers-maintained-in-control-office',
    title: 'Registers generally maintained in Control',
    subtitle: 'Section controller',
    description: 'By the Section controller:',
    icon: NotebookPen,
    color: 'from-cyan-500 to-sky-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/duties-of-commercial-staff-in-case-of-accident',
    title: 'Duties of Commercial Staff in case of Accident',
    subtitle: 'para no. 3',
    description:
      'Nominated Commercial officials (para no. 3) on receipt of information of train accident would proceed to the site of accident by the quickest available means.',
    icon: Briefcase,
    color: 'from-rose-500 to-orange-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/classification-of-yards',
    title: 'Classification of Yards',
    subtitle: 'Terminal Yard',
    description: 'Yards can be classified as:',
    icon: Warehouse,
    color: 'from-lime-500 to-emerald-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/container-train-operation',
    title: 'Container Train Operation',
    subtitle: 'Concession Agreement',
    description:
      'The salient features of this Agreement as well as of related instructions with respect to train operations are given below.',
    icon: Ship,
    color: 'from-sky-500 to-blue-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/types-of-inspections',
    title: 'Types of Inspections',
    subtitle: 'six monthly',
    description: 'The following inspections have to be carried out by operating and safety officials:-',
    icon: Binoculars,
    color: 'from-fuchsia-500 to-violet-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/schedule-and-inspection-quotas',
    title: 'Inspection Quotas',
    subtitle: 'tentative schedule',
    description:
      'The minimum number of regular, surprise, safety and night inspections will be carried out by officers and inspectors as per quota fixed from time to time.',
    icon: CalendarCheck,
    color: 'from-orange-500 to-amber-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/types-of-interlocking',
    title: 'Types of Interlocking',
    subtitle: 'SSI',
    description:
      'The era of interlocking started with mechanical frames.',
    icon: Waypoints,
    color: 'from-violet-500 to-indigo-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/isolation',
    title: 'Isolation',
    subtitle: 'Snag dead end',
    description:
      'A line is said to be isolated from the adjacent line or lines when no movement on the adjoining lines can foul it.',
    icon: Fence,
    color: 'from-teal-500 to-emerald-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/railway-statistics',
    title: 'Railway Statistics',
    subtitle: 'four factors',
    description: 'Essential for planning prioritizing and exceeding activities connected with operation.',
    icon: ChartColumn,
    color: 'from-sky-500 to-indigo-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/operating-statistics',
    title: 'Operating Statistics',
    subtitle: 'Operating ratio',
    description:
      'Operating Statistics for the various Indian Railways are issued in the form of various pamphlets published periodically by the Railway Board.',
    icon: BadgePercent,
    color: 'from-rose-500 to-pink-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/passenger-train-performance',
    title: 'Passenger Train Performance',
    subtitle: 'Punctuality',
    description:
      "Punctuality is the main criterion for judging passenger train performance, some of the statistics compiled separately for 'Mail and Express trains', 'Other Passenger Trains', and 'Mixed' trains are:",
    icon: Clock,
    color: 'from-amber-500 to-orange-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/wagon-usage',
    title: 'Wagon Usage',
    subtitle: 'Starting Wagon Load',
    description:
      'This figure is compiled separately for coal and coke, heavy merchandise and lightmerchandise, thus affording an indication of the extent to which wagon space is utilised by stations from which traffic originates.',
    icon: Package,
    color: 'from-violet-500 to-fuchsia-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/goods-trains-performance',
    title: 'Goods Trains Performance',
    subtitle: 'Average Speed',
    description:
      "This result is calculated separately for 'through goods trains' and all goods trains and is arrived at by dividing the total train kilometres by total train engine hours of the concerned service.",
    icon: Truck,
    color: 'from-lime-500 to-emerald-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/locomotive-performance',
    title: 'Locomotive Performance',
    subtitle: 'engines in use',
    description:
      "This figure is compiled separately for passenger, mixed and goods train services as well as for all services refers to 'engines in use'.",
    icon: TrainFrontTunnel,
    color: 'from-orange-500 to-amber-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/control-office-application',
    title: 'Control Office Application',
    subtitle: 'COA',
    description:
      'Control Office Application (COA) is comprehensive software for the automation of Control Charting at a railway divisional control office.',
    icon: LayoutDashboard,
    color: 'from-cyan-500 to-sky-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/over-head-equipment',
    title: 'OVERHEAD EQUIPMENT',
    subtitle: 'Catenary',
    description: 'The overhead equipment above the tracks comprises of the following: -',
    icon: Cable,
    color: 'from-fuchsia-500 to-pink-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/electric-rolling-stock',
    title: 'GENERAL DESCRIPTION OF ELECTRIC ROLLING STOCK',
    subtitle: 'W for BG',
    description:
      'Locomotives and Multiple Unit stocks are classified by means of a three/four letter code followed by a number to indicate the individual class and a series of the same.',
    icon: Cpu,
    color: 'from-indigo-500 to-blue-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/crew-link-loco-link-power-plan',
    title: 'CREW LINKS, LOCO LINKS AND POWER PLAN',
    subtitle: 'six months',
    description:
      'Running staff review should be carried out after every six months i.e. on 15th Jan. and 1st July by STA (Senior technical assistant) of the division.',
    icon: Users,
    color: 'from-teal-500 to-emerald-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/loco-maintenance-schedule',
    title: 'LOCO MAINTENANCE SCHEDULE',
    subtitle: 'Conventional Locos',
    description:
      'Coaching Locos (Railway Board Letter No.92/Elect (TRS)/138/5 Pt. I, dated 18.01.2001 & Railway Board Letter No.9/Elect (TRS)/138/5 Pt.II, dated 21.12.001)',
    icon: Wrench,
    color: 'from-orange-500 to-amber-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/diesel-loco-schedule-and-duration',
    title: 'DIESEL LOCO SCHEDULE & DURATION',
    subtitle: 'S.No.',
    description: 'Supply System-AC(kV)',
    icon: Table,
    color: 'from-sky-500 to-cyan-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/electric-locomotive-features',
    title: 'ELECTRIC LOCOMOTIVE FEATURES',
    subtitle: 'T-1',
    description: 'As per link',
    icon: ListChecks,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/brake-power-certificate',
    title: 'BRAKE POWER CERTIFICATE',
    subtitle: 'Brake Power%',
    description: 'Examination-Loading-Unloading-Examination, ie., one time loading',
    icon: BadgeCheck,
    color: 'from-rose-500 to-orange-600',
  },
  {
    href: '/topics/indian-railways-operating-manual/track-maintenance-machines',
    title: 'Track Maintenance Machines',
    subtitle: '09-3X',
    description: 'Plain Track Tamping',
    icon: Construction,
    color: 'from-lime-500 to-emerald-600',
  },
]


export default function IndianRailwaysOperatingManualPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-sky-50 to-violet-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-12">
          <h1 className="mb-4 bg-linear-to-r from-indigo-600 via-sky-600 to-violet-600 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Indian Railways Operating Manual
          </h1>

          <div className="mx-auto max-w-3xl rounded-xl border border-white/20 bg-white/80 p-4 shadow-lg backdrop-blur-sm sm:rounded-2xl sm:p-6">
            <p className="mb-3 text-sm text-gray-600 sm:mb-4 sm:text-base md:text-lg">
              Exam-oriented Indian Railways Operating Manual notes.
            </p>
            <p className="text-xs text-gray-500 sm:text-sm">Choose a topic below</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 sm:gap-6 lg:gap-8">
          {manualTopics.map((topic) => {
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
              <span className="font-semibold text-indigo-600">{manualTopics.length}</span> Indian Railways Operating Manual{' '}
              topics available
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
