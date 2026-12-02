import Link from 'next/link'
import { Ambulance, Bandage, CalendarClock, ChevronRight, ClipboardList, Gavel, HandCoins, Headset, Mail, MapPin, Megaphone, PhoneCall, Route, Scale, Search, Shield, Siren, Timer, TrainFront, TriangleAlert, UserRound } from 'lucide-react'

const manualTopics = [
  {
    href: '/topics/accident-manual/classification-of-accidents',
    title: 'Classification of Accidents',
    subtitle: 'Train Accidents.',
    description: 'Accidents are classified under following heads:',
    icon: TriangleAlert,
    accent: 'from-rose-500/20 via-orange-500/10 to-transparent',
    iconClassName: 'text-rose-200',
    borderClassName: 'border-rose-500/25 hover:border-rose-400/45',
    ringClassName: 'ring-rose-500/10',
  },
  {
    href: '/topics/accident-manual/classification-of-routes',
    title: 'Classification of Routes',
    subtitle: 'SOUTH CENTRAL RAILWAY',
    description: 'Classification of routes on South Central Railway is as follows:',
    icon: Route,
    accent: 'from-sky-500/20 via-indigo-500/10 to-transparent',
    iconClassName: 'text-sky-200',
    borderClassName: 'border-sky-500/25 hover:border-sky-400/45',
    ringClassName: 'ring-sky-500/10',
  },
  {
    href: '/topics/accident-manual/guard-of-the-train-involved-in-accident',
    title: 'Guard of The Train Involved in Accident',
    subtitle: 'On occurrence of an accident',
    description: 'The duties are given in the sequence in which they have to be performed.',
    icon: Shield,
    accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
    iconClassName: 'text-amber-200',
    borderClassName: 'border-amber-500/25 hover:border-amber-400/45',
    ringClassName: 'ring-amber-500/10',
  },
  {
    href: '/topics/accident-manual/engine-crew-duties-during-accidents',
    title: 'Engine Crew Duties During Accidents',
    subtitle: 'Flasher Light',
    description: 'On occurrence of an accident to a train, its crew shall:',
    icon: TrainFront,
    accent: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    iconClassName: 'text-emerald-200',
    borderClassName: 'border-emerald-500/25 hover:border-emerald-400/45',
    ringClassName: 'ring-emerald-500/10',
  },
  {
    href: '/topics/accident-manual/station-master-duties-during-accidents',
    title: 'Station Master Duties During Accidents',
    subtitle: 'Section Controller',
    description: 'Report the accident to the Section Controller and to the Station Master at the other end of the block section.',
    icon: UserRound,
    accent: 'from-violet-500/20 via-fuchsia-500/10 to-transparent',
    iconClassName: 'text-violet-200',
    borderClassName: 'border-violet-500/25 hover:border-violet-400/45',
    ringClassName: 'ring-violet-500/10',
  },
  {
    href: '/topics/accident-manual/chief-controller-duties-during-accedents',
    title: 'Chief Controller Duties During Accedents',
    subtitle: '314.1',
    description: 'Ordering of Medical Relief Vans and Relief Trains:',
    icon: Headset,
    accent: 'from-cyan-500/20 via-sky-500/10 to-transparent',
    iconClassName: 'text-cyan-200',
    borderClassName: 'border-cyan-500/25 hover:border-cyan-400/45',
    ringClassName: 'ring-cyan-500/10',
  },
  {
    href: '/topics/accident-manual/reportable-train-accidents',
    title: 'Reportable Train Accidents',
    subtitle: '402.1',
    description: 'Any accident attended with loss of any human life or with grievous hurt.',
    icon: PhoneCall,
    accent: 'from-orange-500/20 via-amber-500/10 to-transparent',
    iconClassName: 'text-orange-200',
    borderClassName: 'border-orange-500/25 hover:border-orange-400/45',
    ringClassName: 'ring-orange-500/10',
  },
  {
    href: '/topics/accident-manual/procedure-for-sending-accident-messages',
    title: 'Procedure for sending Accident Messages',
    subtitle: '408.1',
    description: 'The accident message as required by section 113 of the Railways Act-1989, shall be sent without delay by the Divisional Railway Administration to the state Government.',
    icon: Mail,
    accent: 'from-fuchsia-500/20 via-rose-500/10 to-transparent',
    iconClassName: 'text-fuchsia-200',
    borderClassName: 'border-fuchsia-500/25 hover:border-fuchsia-400/45',
    ringClassName: 'ring-fuchsia-500/10',
  },
  {
    href: '/topics/accident-manual/accident-returns',
    title: 'Accident Returns',
    subtitle: 'Tables 1 to 7',
    description: 'The returns shall be prepared by the railways in the forms Tables 1 to 7.',
    icon: ClipboardList,
    accent: 'from-teal-500/20 via-cyan-500/10 to-transparent',
    iconClassName: 'text-teal-200',
    borderClassName: 'border-teal-500/25 hover:border-teal-400/45',
    ringClassName: 'ring-teal-500/10',
  },
  {
    href: '/topics/accident-manual/preserve-clues-and-evidence-at-accident-site',
    title: 'Preserve Clues and Evidence at Accident Site',
    subtitle: '501.1',
    description: 'Any officer or senior subordinate present at the accident site (regardless of duty status) must take immediate action to preserve clues and evidence.',
    icon: Search,
    accent: 'from-lime-500/20 via-emerald-500/10 to-transparent',
    iconClassName: 'text-lime-200',
    borderClassName: 'border-lime-500/25 hover:border-lime-400/45',
    ringClassName: 'ring-lime-500/10',
  },
  {
    href: '/topics/accident-manual/accidents-siren-codes',
    title: 'Accidents Siren Codes',
    subtitle: '602.1',
    description: 'When an accident takes place in the loco shed or traffic yard adjoining the loco shed',
    icon: Siren,
    accent: 'from-red-500/20 via-rose-500/10 to-transparent',
    iconClassName: 'text-red-200',
    borderClassName: 'border-red-500/25 hover:border-red-400/45',
    ringClassName: 'ring-red-500/10',
  },
  {
    href: '/topics/accident-manual/stations-of-accident-relief-trains',
    title: 'Stations of Accident Relief Trains',
    subtitle: '603.1',
    description: 'Location, Classification and composition of Accident Relief Trains',
    icon: MapPin,
    accent: 'from-indigo-500/20 via-sky-500/10 to-transparent',
    iconClassName: 'text-indigo-200',
    borderClassName: 'border-indigo-500/25 hover:border-indigo-400/45',
    ringClassName: 'ring-indigo-500/10',
  },
  {
    href: '/topics/accident-manual/accident-medical-relief-train-and-equipment',
    title: 'Accident Medical Relief Train and Equipment',
    subtitle: '604.1',
    description: 'There are two types of Medical Equipment namely, Scale I and Scale II.',
    icon: Ambulance,
    accent: 'from-pink-500/20 via-rose-500/10 to-transparent',
    iconClassName: 'text-pink-200',
    borderClassName: 'border-pink-500/25 hover:border-pink-400/45',
    ringClassName: 'ring-pink-500/10',
  },
  {
    href: '/topics/accident-manual/media-management-at-accident-site',
    title: 'Media Management at Accident Site',
    subtitle: '704.1',
    description: 'Electronic media often reports train accidents before details reach Divisional or Central Control, due to rapid information dissemination.',
    icon: Megaphone,
    accent: 'from-violet-500/20 via-fuchsia-500/10 to-transparent',
    iconClassName: 'text-violet-200',
    borderClassName: 'border-violet-500/25 hover:border-violet-400/45',
    ringClassName: 'ring-violet-500/10',
  },
  {
    href: '/topics/accident-manual/ex-gratia-for-accidents-relief',
    title: 'Ex-Gratia for Accidents Relief to Passengers Involved in Train Accidents',
    subtitle: '₹50,000/-',
    description: 'The amount of Ex-gratia relief payable to Bonafide passengers involved in train accidents/untoward incidents should be as under:',
    icon: HandCoins,
    accent: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    iconClassName: 'text-emerald-200',
    borderClassName: 'border-emerald-500/25 hover:border-emerald-400/45',
    ringClassName: 'ring-emerald-500/10',
  },
  {
    href: '/topics/accident-manual/compensation-for-death-injury-in-train-accident-untoward-incidents',
    title: 'Compensation for Death and Injury in Train Accidents and Untoward Incidents',
    subtitle: '803.1',
    description: 'Railways are liable to pay compensation for death or injury of a passenger in a train accident as per Section 124 of the Railway Act, 1989.',
    icon: Scale,
    accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
    iconClassName: 'text-amber-200',
    borderClassName: 'border-amber-500/25 hover:border-amber-400/45',
    ringClassName: 'ring-amber-500/10',
  },
  {
    href: '/topics/accident-manual/accident-inquiries-schedule',
    title: 'Accident Inquiries Schedule',
    subtitle: 'Item No. 9',
    description: 'Attention is invited to Item No. 9 – Level of Enquiry of Board’s letter No. 2000/Safety(A&R)/19/20 dated 13.12.2000.',
    icon: CalendarClock,
    accent: 'from-sky-500/20 via-indigo-500/10 to-transparent',
    iconClassName: 'text-sky-200',
    borderClassName: 'border-sky-500/25 hover:border-sky-400/45',
    ringClassName: 'ring-sky-500/10',
  },
  {
    href: '/topics/accident-manual/target-for-completion-of-crs-inquiries',
    title: 'TARGET FOR COMPLETION OF CRS INQUIRIES',
    subtitle: 'D+180',
    description: 'The following guidelines are hereby issued to Zonal Railways and different Directorates in order to ensure finalization of CRS inquiry reports within six months:',
    icon: Timer,
    accent: 'from-teal-500/20 via-cyan-500/10 to-transparent',
    iconClassName: 'text-teal-200',
    borderClassName: 'border-teal-500/25 hover:border-teal-400/45',
    ringClassName: 'ring-teal-500/10',
  },
  {
    href: '/topics/accident-manual/first-aid',
    title: 'First Aid',
    subtitle: 'Appendix - II',
    description: 'The immediate treatment given to the injured in an accident or sudden illness before the arrival of the doctor is called first aid.',
    icon: Bandage,
    accent: 'from-rose-500/20 via-red-500/10 to-transparent',
    iconClassName: 'text-rose-200',
    borderClassName: 'border-rose-500/25 hover:border-rose-400/45',
    ringClassName: 'ring-rose-500/10',
  },
  {
    href: '/topics/accident-manual/punishment-norms-in-accident-cases',
    title: 'PUNISHMENT NORMS IN ACCIDENT CASES',
    subtitle: 'APPENDIX-V',
    description: "'D' Staff: Staff directly held responsible for the accident.",
    icon: Gavel,
    accent: 'from-fuchsia-500/20 via-violet-500/10 to-transparent',
    iconClassName: 'text-fuchsia-200',
    borderClassName: 'border-fuchsia-500/25 hover:border-fuchsia-400/45',
    ringClassName: 'ring-fuchsia-500/10',
  },
]

export default function AccidentManualPage() {
  return (
    <section className="relative min-h-screen overflow-x-hidden bg-linear-to-b from-slate-950 via-slate-900 to-rose-950/50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_-15%,rgba(244,63,94,0.16),transparent)]" />

      <div className="relative mx-auto max-w-7xl">
        <Link
          href="/topics"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-rose-100/80 transition hover:text-white"
        >
          <ChevronRight className="h-4 w-4 rotate-180" />
          Back to topics
        </Link>

        <div className="rounded-3xl border border-rose-500/30 bg-slate-900/70 px-8 py-8 text-center shadow-xl shadow-black/20 ring-1 ring-rose-500/15 backdrop-blur-sm sm:px-12 sm:py-10">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <TriangleAlert className="h-7 w-7 text-rose-200" strokeWidth={1.75} />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-rose-300/80">Topics</p>
          <h1 className="mt-3 bg-linear-to-r from-rose-100 via-orange-100 to-amber-100 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
            Accident Manual
          </h1>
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
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">{topic.subtitle}</p>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">{topic.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">{topic.description}</p>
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
