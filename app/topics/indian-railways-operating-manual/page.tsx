import React from 'react'
import Link from 'next/link'
import { BadgeCheck, BadgePercent, Binoculars, BookOpen, Briefcase, Cable, CalendarCheck, ChartColumn, ChevronRight, ClipboardList, Clock, Construction, Container, Cpu, Fence, Fuel, Gauge, Hammer, Headset, LayoutDashboard, Library, ListChecks, ListOrdered, Medal, Megaphone, NotebookPen, Package, PlugZap, Radio, RotateCw, Ruler, ShieldCheck, Ship, Table, TrainFront, TrainFrontTunnel, Truck, UserRoundCog, Users, Warehouse, Waypoints, Wrench, Zap } from 'lucide-react'

const manualTopics = [
  {
    href: '/topics/indian-railways-operating-manual/track-machines',
    title: 'Track Machines',
    subtitle: 'Block period & output',
    description:
      'Track maintenance machines for AOM exam — tamping, ballast cleaning, track renewal, block timings, output, and speed restrictions.',
    icon: Hammer,
    accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
    iconClassName: 'text-amber-200',
    borderClassName: 'border-amber-500/25 hover:border-amber-400/45',
    ringClassName: 'ring-amber-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/registers-and-records-preservation-period',
    title: 'Normal period for which Station Operating Registers and Records are required to be preserved',
    subtitle: 'Station Operating Registers and Records',
    description: 'Most of these registers can be computerised, clubbed & some can be eliminated',
    icon: ClipboardList,
    accent: 'from-sky-500/20 via-indigo-500/10 to-transparent',
    iconClassName: 'text-sky-200',
    borderClassName: 'border-sky-500/25 hover:border-sky-400/45',
    ringClassName: 'ring-sky-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/public-and-staff-notices-for-exhibition',
    title: 'Public and Staff notices for exhibition',
    subtitle: 'Notices and Publications',
    description:
      'The following Notices and Publications, besides those, which may be ordered from time to time, shall be exhibited at each station in conspicuous places.',
    icon: Megaphone,
    accent: 'from-violet-500/20 via-indigo-500/10 to-transparent',
    iconClassName: 'text-violet-200',
    borderClassName: 'border-violet-500/25 hover:border-violet-400/45',
    ringClassName: 'ring-violet-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/station-master-responsibility-for-assurance',
    title: "SM's responsibility for assurance",
    subtitle: 'Independent charge',
    description:
      "Station Master's responsibility before allowing employees to take independent charge-",
    icon: ShieldCheck,
    accent: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    iconClassName: 'text-emerald-200',
    borderClassName: 'border-emerald-500/25 hover:border-emerald-400/45',
    ringClassName: 'ring-emerald-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/working-of-trains',
    title: 'WORKING OF TRAINS',
    subtitle: 'General',
    description:
      'No person shall drive a train unless he is in possession of a valid certificate of competency issued by an authorized officer.',
    icon: TrainFront,
    accent: 'from-rose-500/20 via-orange-500/10 to-transparent',
    iconClassName: 'text-rose-200',
    borderClassName: 'border-rose-500/25 hover:border-rose-400/45',
    ringClassName: 'ring-rose-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/ordering-of-goods-train',
    title: 'Ordering of Goods Train',
    subtitle: 'Train Notice',
    description:
      'The message from Divisional Control that a train is scheduled to leave from a Station or Yard at a certain time. is known as the Train Notice.',
    icon: ListOrdered,
    accent: 'from-amber-500/20 via-yellow-500/10 to-transparent',
    iconClassName: 'text-amber-200',
    borderClassName: 'border-amber-500/25 hover:border-amber-400/45',
    ringClassName: 'ring-amber-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/planning-of-locomotives',
    title: 'Planning of Locomotives',
    subtitle: 'Power Plan',
    description:
      'The power plan indicates the daily average number of locos required and planned for freight services section wise for each division',
    icon: Gauge,
    accent: 'from-cyan-500/20 via-teal-500/10 to-transparent',
    iconClassName: 'text-cyan-200',
    borderClassName: 'border-cyan-500/25 hover:border-cyan-400/45',
    ringClassName: 'ring-cyan-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/wagon-holding',
    title: 'Wagon Holding',
    subtitle: 'Interchange Balance',
    description:
      'Proper estimation and projection of requirement, proper planning and working at various stages of freight operations is necessary for keeping wagon holding low.',
    icon: Container,
    accent: 'from-fuchsia-500/20 via-violet-500/10 to-transparent',
    iconClassName: 'text-fuchsia-200',
    borderClassName: 'border-fuchsia-500/25 hover:border-fuchsia-400/45',
    ringClassName: 'ring-fuchsia-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/wagon-turn-round',
    title: 'Wagon Turn Round:',
    subtitle: 'S / (L+R)',
    description:
      'The interval between two successive loadings calculated from the time a wagon is placed for loading till the time it again becomes available for reloading is the actual turn round.',
    icon: RotateCw,
    accent: 'from-indigo-500/20 via-sky-500/10 to-transparent',
    iconClassName: 'text-indigo-200',
    borderClassName: 'border-indigo-500/25 hover:border-indigo-400/45',
    ringClassName: 'ring-indigo-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/engine-utilisation',
    title: 'Engine Utilisation:',
    subtitle: 'Engine Utilizations',
    description:
      'Engines being costly resources their utilization have to be carefully monitored.',
    icon: Fuel,
    accent: 'from-orange-500/20 via-amber-500/10 to-transparent',
    iconClassName: 'text-orange-200',
    borderClassName: 'border-orange-500/25 hover:border-orange-400/45',
    ringClassName: 'ring-orange-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/over-dimensional-consignment',
    title: 'Over Dimensional Consignment',
    subtitle: 'ODC',
    description:
      'Consignments, which when loaded upon a wagon, would infringe the maximum standard moving dimension, at any point, on the entire route, from the booking station to the destination, including via break of gauge is called an Over Dimensional Consignment (ODC).',
    icon: Ruler,
    accent: 'from-teal-500/20 via-cyan-500/10 to-transparent',
    iconClassName: 'text-teal-200',
    borderClassName: 'border-teal-500/25 hover:border-teal-400/45',
    ringClassName: 'ring-teal-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/control-organization',
    title: 'Control Organization',
    subtitle: 'Train Control',
    description:
      'The Control Organization of Indian Railways is the nerve centre of train operations.',
    icon: Radio,
    accent: 'from-sky-500/20 via-indigo-500/10 to-transparent',
    iconClassName: 'text-sky-200',
    borderClassName: 'border-sky-500/25 hover:border-sky-400/45',
    ringClassName: 'ring-sky-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/chief-controller',
    title: 'Chief Controller',
    subtitle: 'In-charge',
    description:
      'The Chief controller is in- overall charge of control office and is responsible for the total transportation of the Division on day to day basis.',
    icon: UserRoundCog,
    accent: 'from-teal-500/20 via-emerald-500/10 to-transparent',
    iconClassName: 'text-teal-200',
    borderClassName: 'border-teal-500/25 hover:border-teal-400/45',
    ringClassName: 'ring-teal-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/section-controller',
    title: 'Section Controller:',
    subtitle: 'responsible for',
    description: 'The Section Controller shall be responsible for:',
    icon: Headset,
    accent: 'from-sky-500/20 via-cyan-500/10 to-transparent',
    iconClassName: 'text-sky-200',
    borderClassName: 'border-sky-500/25 hover:border-sky-400/45',
    ringClassName: 'ring-sky-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/traction-loco-controller',
    title: 'Power Controller/Traction Loco Controller:',
    subtitle: 'engine utilization',
    description:
      'Planning and directing engine movements so as to ensure efficient engine utilization and maintaining the prescribed charts, and regular statistics.',
    icon: Zap,
    accent: 'from-amber-500/20 via-yellow-500/10 to-transparent',
    iconClassName: 'text-amber-200',
    borderClassName: 'border-amber-500/25 hover:border-amber-400/45',
    ringClassName: 'ring-amber-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/traction-power-controller',
    title: 'Traction Power Controller:',
    subtitle: 'responsible for',
    description: 'Traction Power Controller shall be responsible for:',
    icon: PlugZap,
    accent: 'from-violet-500/20 via-fuchsia-500/10 to-transparent',
    iconClassName: 'text-violet-200',
    borderClassName: 'border-violet-500/25 hover:border-violet-400/45',
    ringClassName: 'ring-violet-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/order-of-precedence-of-trains',
    title: 'General Order of Precedence of Trains',
    subtitle: 'COM',
    description:
      'Unless specific orders to the contrary are issued by the COM or by those acting on his behalf, the following general orders of precedence shall be observed by control and stations.',
    icon: Medal,
    accent: 'from-rose-500/20 via-pink-500/10 to-transparent',
    iconClassName: 'text-rose-200',
    borderClassName: 'border-rose-500/25 hover:border-rose-400/45',
    ringClassName: 'ring-rose-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/books-and-records-kept-in-control-office',
    title: 'Books/Documents and basic records to be kept in Control Office',
    subtitle: 'Control Office',
    description: 'Station Working Rules of all stations.',
    icon: Library,
    accent: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    iconClassName: 'text-emerald-200',
    borderClassName: 'border-emerald-500/25 hover:border-emerald-400/45',
    ringClassName: 'ring-emerald-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/registers-maintained-in-control-office',
    title: 'Registers generally maintained in Control',
    subtitle: 'Section controller',
    description: 'By the Section controller:',
    icon: NotebookPen,
    accent: 'from-cyan-500/20 via-sky-500/10 to-transparent',
    iconClassName: 'text-cyan-200',
    borderClassName: 'border-cyan-500/25 hover:border-cyan-400/45',
    ringClassName: 'ring-cyan-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/duties-of-commercial-staff-in-case-of-accident',
    title: 'Duties of Commercial Staff in case of Accident',
    subtitle: 'para no. 3',
    description:
      'Nominated Commercial officials (para no. 3) on receipt of information of train accident would proceed to the site of accident by the quickest available means.',
    icon: Briefcase,
    accent: 'from-rose-500/20 via-orange-500/10 to-transparent',
    iconClassName: 'text-rose-200',
    borderClassName: 'border-rose-500/25 hover:border-rose-400/45',
    ringClassName: 'ring-rose-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/classification-of-yards',
    title: 'Classification of Yards',
    subtitle: 'Terminal Yard',
    description: 'Yards can be classified as:',
    icon: Warehouse,
    accent: 'from-lime-500/20 via-emerald-500/10 to-transparent',
    iconClassName: 'text-lime-200',
    borderClassName: 'border-lime-500/25 hover:border-lime-400/45',
    ringClassName: 'ring-lime-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/container-train-operation',
    title: 'Container Train Operation',
    subtitle: 'Concession Agreement',
    description:
      'The salient features of this Agreement as well as of related instructions with respect to train operations are given below.',
    icon: Ship,
    accent: 'from-sky-500/20 via-blue-500/10 to-transparent',
    iconClassName: 'text-sky-200',
    borderClassName: 'border-sky-500/25 hover:border-sky-400/45',
    ringClassName: 'ring-sky-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/types-of-inspections',
    title: 'Types of Inspections',
    subtitle: 'six monthly',
    description: 'The following inspections have to be carried out by operating and safety officials:-',
    icon: Binoculars,
    accent: 'from-fuchsia-500/20 via-violet-500/10 to-transparent',
    iconClassName: 'text-fuchsia-200',
    borderClassName: 'border-fuchsia-500/25 hover:border-fuchsia-400/45',
    ringClassName: 'ring-fuchsia-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/schedule-and-inspection-quotas',
    title: 'Inspection Quotas',
    subtitle: 'tentative schedule',
    description:
      'The minimum number of regular, surprise, safety and night inspections will be carried out by officers and inspectors as per quota fixed from time to time.',
    icon: CalendarCheck,
    accent: 'from-orange-500/20 via-amber-500/10 to-transparent',
    iconClassName: 'text-orange-200',
    borderClassName: 'border-orange-500/25 hover:border-orange-400/45',
    ringClassName: 'ring-orange-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/types-of-interlocking',
    title: 'Types of Interlocking',
    subtitle: 'SSI',
    description:
      'The era of interlocking started with mechanical frames.',
    icon: Waypoints,
    accent: 'from-violet-500/20 via-indigo-500/10 to-transparent',
    iconClassName: 'text-violet-200',
    borderClassName: 'border-violet-500/25 hover:border-violet-400/45',
    ringClassName: 'ring-violet-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/isolation',
    title: 'Isolation',
    subtitle: 'Snag dead end',
    description:
      'A line is said to be isolated from the adjacent line or lines when no movement on the adjoining lines can foul it.',
    icon: Fence,
    accent: 'from-teal-500/20 via-emerald-500/10 to-transparent',
    iconClassName: 'text-teal-200',
    borderClassName: 'border-teal-500/25 hover:border-teal-400/45',
    ringClassName: 'ring-teal-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/railway-statistics',
    title: 'Railway Statistics',
    subtitle: 'four factors',
    description: 'Essential for planning prioritizing and exceeding activities connected with operation.',
    icon: ChartColumn,
    accent: 'from-sky-500/20 via-indigo-500/10 to-transparent',
    iconClassName: 'text-sky-200',
    borderClassName: 'border-sky-500/25 hover:border-sky-400/45',
    ringClassName: 'ring-sky-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/operating-statistics',
    title: 'Operating Statistics',
    subtitle: 'Operating ratio',
    description:
      'Operating Statistics for the various Indian Railways are issued in the form of various pamphlets published periodically by the Railway Board.',
    icon: BadgePercent,
    accent: 'from-rose-500/20 via-pink-500/10 to-transparent',
    iconClassName: 'text-rose-200',
    borderClassName: 'border-rose-500/25 hover:border-rose-400/45',
    ringClassName: 'ring-rose-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/passenger-train-performance',
    title: 'Passenger Train Performance',
    subtitle: 'Punctuality',
    description:
      "Punctuality is the main criterion for judging passenger train performance, some of the statistics compiled separately for 'Mail and Express trains', 'Other Passenger Trains', and 'Mixed' trains are:",
    icon: Clock,
    accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
    iconClassName: 'text-amber-200',
    borderClassName: 'border-amber-500/25 hover:border-amber-400/45',
    ringClassName: 'ring-amber-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/wagon-usage',
    title: 'Wagon Usage',
    subtitle: 'Starting Wagon Load',
    description:
      'This figure is compiled separately for coal and coke, heavy merchandise and lightmerchandise, thus affording an indication of the extent to which wagon space is utilised by stations from which traffic originates.',
    icon: Package,
    accent: 'from-violet-500/20 via-fuchsia-500/10 to-transparent',
    iconClassName: 'text-violet-200',
    borderClassName: 'border-violet-500/25 hover:border-violet-400/45',
    ringClassName: 'ring-violet-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/goods-trains-performance',
    title: 'Goods Trains Performance',
    subtitle: 'Average Speed',
    description:
      "This result is calculated separately for 'through goods trains' and all goods trains and is arrived at by dividing the total train kilometres by total train engine hours of the concerned service.",
    icon: Truck,
    accent: 'from-lime-500/20 via-emerald-500/10 to-transparent',
    iconClassName: 'text-lime-200',
    borderClassName: 'border-lime-500/25 hover:border-lime-400/45',
    ringClassName: 'ring-lime-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/locomotive-performance',
    title: 'Locomotive Performance',
    subtitle: 'engines in use',
    description:
      "This figure is compiled separately for passenger, mixed and goods train services as well as for all services refers to 'engines in use'.",
    icon: TrainFrontTunnel,
    accent: 'from-orange-500/20 via-amber-500/10 to-transparent',
    iconClassName: 'text-orange-200',
    borderClassName: 'border-orange-500/25 hover:border-orange-400/45',
    ringClassName: 'ring-orange-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/control-office-application',
    title: 'Control Office Application',
    subtitle: 'COA',
    description:
      'Control Office Application (COA) is comprehensive software for the automation of Control Charting at a railway divisional control office.',
    icon: LayoutDashboard,
    accent: 'from-cyan-500/20 via-sky-500/10 to-transparent',
    iconClassName: 'text-cyan-200',
    borderClassName: 'border-cyan-500/25 hover:border-cyan-400/45',
    ringClassName: 'ring-cyan-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/over-head-equipment',
    title: 'OVERHEAD EQUIPMENT',
    subtitle: 'Catenary',
    description: 'The overhead equipment above the tracks comprises of the following: -',
    icon: Cable,
    accent: 'from-fuchsia-500/20 via-pink-500/10 to-transparent',
    iconClassName: 'text-fuchsia-200',
    borderClassName: 'border-fuchsia-500/25 hover:border-fuchsia-400/45',
    ringClassName: 'ring-fuchsia-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/electric-rolling-stock',
    title: 'GENERAL DESCRIPTION OF ELECTRIC ROLLING STOCK',
    subtitle: 'W for BG',
    description:
      'Locomotives and Multiple Unit stocks are classified by means of a three/four letter code followed by a number to indicate the individual class and a series of the same.',
    icon: Cpu,
    accent: 'from-indigo-500/20 via-blue-500/10 to-transparent',
    iconClassName: 'text-indigo-200',
    borderClassName: 'border-indigo-500/25 hover:border-indigo-400/45',
    ringClassName: 'ring-indigo-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/crew-link-loco-link-power-plan',
    title: 'CREW LINKS, LOCO LINKS AND POWER PLAN',
    subtitle: 'six months',
    description:
      'Running staff review should be carried out after every six months i.e. on 15th Jan. and 1st July by STA (Senior technical assistant) of the division.',
    icon: Users,
    accent: 'from-teal-500/20 via-emerald-500/10 to-transparent',
    iconClassName: 'text-teal-200',
    borderClassName: 'border-teal-500/25 hover:border-teal-400/45',
    ringClassName: 'ring-teal-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/loco-maintenance-schedule',
    title: 'LOCO MAINTENANCE SCHEDULE',
    subtitle: 'Conventional Locos',
    description:
      'Coaching Locos (Railway Board Letter No.92/Elect (TRS)/138/5 Pt. I, dated 18.01.2001 & Railway Board Letter No.9/Elect (TRS)/138/5 Pt.II, dated 21.12.001)',
    icon: Wrench,
    accent: 'from-orange-500/20 via-amber-500/10 to-transparent',
    iconClassName: 'text-orange-200',
    borderClassName: 'border-orange-500/25 hover:border-orange-400/45',
    ringClassName: 'ring-orange-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/diesel-loco-schedule-and-duration',
    title: 'DIESEL LOCO SCHEDULE & DURATION',
    subtitle: 'S.No.',
    description: 'Supply System-AC(kV)',
    icon: Table,
    accent: 'from-sky-500/20 via-cyan-500/10 to-transparent',
    iconClassName: 'text-sky-200',
    borderClassName: 'border-sky-500/25 hover:border-sky-400/45',
    ringClassName: 'ring-sky-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/electric-locomotive-features',
    title: 'ELECTRIC LOCOMOTIVE FEATURES',
    subtitle: 'T-1',
    description: 'As per link',
    icon: ListChecks,
    accent: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    iconClassName: 'text-emerald-200',
    borderClassName: 'border-emerald-500/25 hover:border-emerald-400/45',
    ringClassName: 'ring-emerald-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/brake-power-certificate',
    title: 'BRAKE POWER CERTIFICATE',
    subtitle: 'Brake Power%',
    description: 'Examination-Loading-Unloading-Examination, ie., one time loading',
    icon: BadgeCheck,
    accent: 'from-rose-500/20 via-orange-500/10 to-transparent',
    iconClassName: 'text-rose-200',
    borderClassName: 'border-rose-500/25 hover:border-rose-400/45',
    ringClassName: 'ring-rose-500/10',
  },
  {
    href: '/topics/indian-railways-operating-manual/track-maintenance-machines',
    title: 'Track Maintenance Machines',
    subtitle: '09-3X',
    description: 'Plain Track Tamping',
    icon: Construction,
    accent: 'from-lime-500/20 via-emerald-500/10 to-transparent',
    iconClassName: 'text-lime-200',
    borderClassName: 'border-lime-500/25 hover:border-lime-400/45',
    ringClassName: 'ring-lime-500/10',
  },
]

export default function IndianRailwaysOperatingManualPage() {
  return (
    <section className="relative min-h-screen overflow-x-hidden bg-linear-to-b from-slate-950 via-slate-900 to-indigo-950/60 px-4 py-12 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_-15%,rgba(99,102,241,0.16),transparent)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_30%_at_80%_0%,rgba(56,189,248,0.10),transparent)]" />

      <div className="relative mx-auto max-w-7xl">
        <Link
          href="/topics"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-indigo-100/80 transition hover:text-white"
        >
          <ChevronRight className="h-4 w-4 rotate-180" />
          Back to topics
        </Link>

        <div className="rounded-3xl border border-indigo-500/30 bg-slate-900/70 px-8 py-8 text-center shadow-xl shadow-black/20 ring-1 ring-indigo-500/15 backdrop-blur-sm sm:px-12 sm:py-10">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <BookOpen className="h-7 w-7 text-indigo-200" strokeWidth={1.75} />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-300/80">Topics</p>
          <h1 className="mt-3 bg-linear-to-r from-indigo-100 via-sky-100 to-violet-100 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
            Indian Railways Operating Manual
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Exam-oriented Indian Railways Operating Manual notes.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {manualTopics.map((topic) => {
            const Icon = topic.icon

            return (
              <Link
                key={topic.href}
                href={topic.href}
                className={`group relative overflow-hidden rounded-3xl border bg-slate-900/65 p-6 shadow-xl shadow-black/20 ring-1 backdrop-blur-sm transition duration-200 hover:-translate-y-1 hover:bg-slate-900/80 ${topic.borderClassName} ${topic.ringClassName}`}
              >
                <div className={`pointer-events-none absolute inset-0 bg-linear-to-br ${topic.accent}`} />
                <div className="relative flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3 shadow-lg shadow-black/10">
                      <Icon className={`h-7 w-7 ${topic.iconClassName}`} strokeWidth={2.2} />
                    </div>
                    <span className="text-xl leading-none text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white">
                      →
                    </span>
                  </div>

                  <div className="mt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                      {topic.subtitle}
                    </p>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">{topic.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {topic.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-sm font-medium text-slate-200">
                    <span>Open topic</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden>
                      →
                    </span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
