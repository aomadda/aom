import React from 'react'
import Link from 'next/link'
import { ChevronRight, ClipboardCheck, Clock, Construction, IndianRupee, Link2, Plug, Route, Scale, Split, Timer, Train, TrainFront, Zap } from 'lucide-react'

const workingTimeTableTopics = [
  {
    href: '/topics/working-time-table/coaches-data',
    title: 'Coaches Data',
    subtitle: 'Coach types & specs',
    description: 'Coach categories, capacities, and reference figures for examination prep.',
    icon: Train,
    accent: 'from-sky-500/20 via-blue-500/10 to-transparent',
    iconClassName: 'text-sky-200',
    borderClassName: 'border-sky-500/25 hover:border-sky-400/45',
    ringClassName: 'ring-sky-500/10',
  },
  {
    href: '/topics/working-time-table/wagons-data',
    title: 'Wagons Data',
    subtitle: 'Wagon types & loads',
    description: 'Wagon classifications, axle loads, and operational data summaries.',
    icon: TrainFront,
    accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
    iconClassName: 'text-amber-200',
    borderClassName: 'border-amber-500/25 hover:border-amber-400/45',
    ringClassName: 'ring-amber-500/10',
  },
  {
    href: '/topics/working-time-table/detention-cost-of-rolling-stock',
    title: 'Detention Cost of Rolling Stock',
    subtitle: 'I · II · III',
    description: 'Detentions result in Loss of Earnings besides higher Maintenance Costs!',
    icon: IndianRupee,
    accent: 'from-rose-500/20 via-orange-500/10 to-transparent',
    iconClassName: 'text-rose-200',
    borderClassName: 'border-rose-500/25 hover:border-rose-400/45',
    ringClassName: 'ring-rose-500/10',
  },
  {
    href: '/topics/working-time-table/stoppage-cost-of-goods-express-coaching-trains',
    title: 'Stoppage Cost of Goods Express Coaching Trains',
    subtitle: 'PASSENGER · FREIGHT',
    description: 'Stoppages result in significant revenue loss and operational inefficiency!',
    icon: Timer,
    accent: 'from-violet-500/20 via-fuchsia-500/10 to-transparent',
    iconClassName: 'text-violet-200',
    borderClassName: 'border-violet-500/25 hover:border-violet-400/45',
    ringClassName: 'ring-violet-500/10',
  },
  {
    href: '/topics/working-time-table/carrying-capacity-routes',
    title: 'Carrying Capacity Routes',
    subtitle: '5567.914',
    description: 'As per CTE/SC’s Lr No. W.506/CRS/TR/CC+6+2t/Vol.IV, dated 23.05.2024',
    icon: Route,
    accent: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    iconClassName: 'text-emerald-200',
    borderClassName: 'border-emerald-500/25 hover:border-emerald-400/45',
    ringClassName: 'ring-emerald-500/10',
  },
  {
    href: '/topics/working-time-table/freight-train-examination',
    title: 'FREIGHT TRAIN EXAMINATION',
    subtitle: 'RJY*',
    description: 'Examination Points in South Central Railway',
    icon: ClipboardCheck,
    accent: 'from-orange-500/20 via-amber-500/10 to-transparent',
    iconClassName: 'text-orange-200',
    borderClassName: 'border-orange-500/25 hover:border-orange-400/45',
    ringClassName: 'ring-orange-500/10',
  },
  {
    href: '/topics/working-time-table/weighbridges',
    title: 'WEIGHBRIDGES',
    subtitle: '26',
    description: 'South Central Railway - Electronic Weighbridge Network',
    icon: Scale,
    accent: 'from-indigo-500/20 via-blue-500/10 to-transparent',
    iconClassName: 'text-indigo-200',
    borderClassName: 'border-indigo-500/25 hover:border-indigo-400/45',
    ringClassName: 'ring-indigo-500/10',
  },
  {
    href: '/topics/working-time-table/electric-locomotive-axle-loads',
    title: 'Electric Locomotive Axle Loads',
    subtitle: 'WAM4',
    description: 'Passenger Locomotives',
    icon: Zap,
    accent: 'from-cyan-500/20 via-sky-500/10 to-transparent',
    iconClassName: 'text-cyan-200',
    borderClassName: 'border-cyan-500/25 hover:border-cyan-400/45',
    ringClassName: 'ring-cyan-500/10',
  },
  {
    href: '/topics/working-time-table/head-on-generation',
    title: 'Head on Generation',
    subtitle: 'HOG',
    description:
      'All trains running on EOG are provided with power car for feeding lights, fan, air-conditioning and other auxiliary loads.',
    icon: Plug,
    accent: 'from-fuchsia-500/20 via-pink-500/10 to-transparent',
    iconClassName: 'text-fuchsia-200',
    borderClassName: 'border-fuchsia-500/25 hover:border-fuchsia-400/45',
    ringClassName: 'ring-fuchsia-500/10',
  },
  {
    href: '/topics/working-time-table/haulage-of-dead-locomotives',
    title: 'Haulage of Dead Locomotives',
    subtitle: 'KZJ*',
    description:
      'The following are the instructions to haul dead locomotives by goods train and passenger carrying trains except Rajdhani/Shatabdi/Duranto trains:',
    icon: Link2,
    accent: 'from-lime-500/20 via-emerald-500/10 to-transparent',
    iconClassName: 'text-lime-200',
    borderClassName: 'border-lime-500/25 hover:border-lime-400/45',
    ringClassName: 'ring-lime-500/10',
  },
  {
    href: '/topics/working-time-table/departmental-material-trains',
    title: 'DEPARTMENTAL MATERIAL TRAINS (DMTs)',
    subtitle: 'DMT',
    description: 'This JPO is issued to curb the cases of derailments involving the Departmental Material Trains.',
    icon: Construction,
    accent: 'from-yellow-500/20 via-amber-500/10 to-transparent',
    iconClassName: 'text-yellow-200',
    borderClassName: 'border-yellow-500/25 hover:border-yellow-400/45',
    ringClassName: 'ring-yellow-500/10',
  },
  {
    href: '/topics/working-time-table/twin-pipe-brake-system',
    title: 'Twin Pipe Brake System',
    subtitle: 'FP',
    description:
      'Working of freight trains on twin pipe brake system improves the operational efficiency and the average speed of freight trains, as the brake releasing time is lesser.',
    icon: Split,
    accent: 'from-blue-500/20 via-sky-500/10 to-transparent',
    iconClassName: 'text-blue-200',
    borderClassName: 'border-blue-500/25 hover:border-blue-400/45',
    ringClassName: 'ring-blue-500/10',
  },
]

const WorkingTimeTable = () => {
  return (
    <section className="relative min-h-screen overflow-x-hidden bg-linear-to-b from-slate-950 via-slate-900 to-teal-950/60 px-4 py-12 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_-15%,rgba(45,212,191,0.14),transparent)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_30%_at_80%_0%,rgba(20,184,166,0.10),transparent)]" />

      <div className="relative mx-auto max-w-7xl">
        <Link
          href="/topics"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-teal-100/80 transition hover:text-white"
        >
          <ChevronRight className="h-4 w-4 rotate-180" />
          Back to topics
        </Link>

        <div className="rounded-3xl border border-teal-500/30 bg-slate-900/70 px-8 py-8 text-center shadow-xl shadow-black/20 ring-1 ring-teal-500/15 backdrop-blur-sm sm:px-12 sm:py-10">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <Clock className="h-7 w-7 text-teal-200" strokeWidth={1.75} />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-teal-300/80">Topics</p>
          <h1 className="mt-3 bg-linear-to-r from-teal-100 via-cyan-100 to-emerald-100 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
            Working Time Table
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Browse Working Time Table study topics — coaches data and wagons data.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {workingTimeTableTopics.map((topic) => {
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

export default WorkingTimeTable
