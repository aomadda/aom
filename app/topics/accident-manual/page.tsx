import Link from 'next/link'
import {
  Ambulance,
  Bandage,
  CalendarClock,
  ClipboardList,
  Gavel,
  HandCoins,
  Headset,
  Mail,
  MapPin,
  Megaphone,
  PhoneCall,
  Route,
  Scale,
  Search,
  Shield,
  Siren,
  Timer,
  TrainFront,
  TriangleAlert,
  UserRound,
} from 'lucide-react'

const manualTopics = [
  {
    href: '/topics/accident-manual/classification-of-accidents',
    title: 'Classification of Accidents',
    subtitle: 'Train Accidents.',
    description: 'Accidents are classified under following heads:',
    icon: TriangleAlert,
    color: 'from-rose-500 to-orange-600',
  },
  {
    href: '/topics/accident-manual/classification-of-routes',
    title: 'Classification of Routes',
    subtitle: 'SOUTH CENTRAL RAILWAY',
    description: 'Classification of routes on South Central Railway is as follows:',
    icon: Route,
    color: 'from-sky-500 to-indigo-600',
  },
  {
    href: '/topics/accident-manual/guard-of-the-train-involved-in-accident',
    title: 'Guard of The Train Involved in Accident',
    subtitle: 'On occurrence of an accident',
    description: 'The duties are given in the sequence in which they have to be performed.',
    icon: Shield,
    color: 'from-amber-500 to-orange-600',
  },
  {
    href: '/topics/accident-manual/engine-crew-duties-during-accidents',
    title: 'Engine Crew Duties During Accidents',
    subtitle: 'Flasher Light',
    description: 'On occurrence of an accident to a train, its crew shall:',
    icon: TrainFront,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    href: '/topics/accident-manual/station-master-duties-during-accidents',
    title: 'Station Master Duties During Accidents',
    subtitle: 'Section Controller',
    description:
      'Report the accident to the Section Controller and to the Station Master at the other end of the block section.',
    icon: UserRound,
    color: 'from-violet-500 to-fuchsia-600',
  },
  {
    href: '/topics/accident-manual/chief-controller-duties-during-accedents',
    title: 'Chief Controller Duties During Accedents',
    subtitle: '314.1',
    description: 'Ordering of Medical Relief Vans and Relief Trains:',
    icon: Headset,
    color: 'from-cyan-500 to-sky-600',
  },
  {
    href: '/topics/accident-manual/reportable-train-accidents',
    title: 'Reportable Train Accidents',
    subtitle: '402.1',
    description: 'Any accident attended with loss of any human life or with grievous hurt.',
    icon: PhoneCall,
    color: 'from-orange-500 to-amber-600',
  },
  {
    href: '/topics/accident-manual/procedure-for-sending-accident-messages',
    title: 'Procedure for sending Accident Messages',
    subtitle: '408.1',
    description:
      'The accident message as required by section 113 of the Railways Act-1989, shall be sent without delay by the Divisional Railway Administration to the state Government.',
    icon: Mail,
    color: 'from-fuchsia-500 to-rose-600',
  },
  {
    href: '/topics/accident-manual/accident-returns',
    title: 'Accident Returns',
    subtitle: 'Tables 1 to 7',
    description: 'The returns shall be prepared by the railways in the forms Tables 1 to 7.',
    icon: ClipboardList,
    color: 'from-teal-500 to-cyan-600',
  },
  {
    href: '/topics/accident-manual/preserve-clues-and-evidence-at-accident-site',
    title: 'Preserve Clues and Evidence at Accident Site',
    subtitle: '501.1',
    description:
      'Any officer or senior subordinate present at the accident site (regardless of duty status) must take immediate action to preserve clues and evidence.',
    icon: Search,
    color: 'from-lime-500 to-emerald-600',
  },
  {
    href: '/topics/accident-manual/accidents-siren-codes',
    title: 'Accidents Siren Codes',
    subtitle: '602.1',
    description: 'When an accident takes place in the loco shed or traffic yard adjoining the loco shed',
    icon: Siren,
    color: 'from-red-500 to-rose-600',
  },
  {
    href: '/topics/accident-manual/stations-of-accident-relief-trains',
    title: 'Stations of Accident Relief Trains',
    subtitle: '603.1',
    description: 'Location, Classification and composition of Accident Relief Trains',
    icon: MapPin,
    color: 'from-indigo-500 to-sky-600',
  },
  {
    href: '/topics/accident-manual/accident-medical-relief-train-and-equipment',
    title: 'Accident Medical Relief Train and Equipment',
    subtitle: '604.1',
    description: 'There are two types of Medical Equipment namely, Scale I and Scale II.',
    icon: Ambulance,
    color: 'from-pink-500 to-rose-600',
  },
  {
    href: '/topics/accident-manual/media-management-at-accident-site',
    title: 'Media Management at Accident Site',
    subtitle: '704.1',
    description:
      'Electronic media often reports train accidents before details reach Divisional or Central Control, due to rapid information dissemination.',
    icon: Megaphone,
    color: 'from-violet-500 to-purple-600',
  },
  {
    href: '/topics/accident-manual/ex-gratia-for-accidents-relief',
    title: 'Ex-Gratia for Accidents Relief to Passengers Involved in Train Accidents',
    subtitle: '₹50,000/-',
    description:
      'The amount of Ex-gratia relief payable to Bonafide passengers involved in train accidents/untoward incidents should be as under:',
    icon: HandCoins,
    color: 'from-emerald-500 to-green-600',
  },
  {
    href: '/topics/accident-manual/compensation-for-death-injury-in-train-accident-untoward-incidents',
    title: 'Compensation for Death and Injury in Train Accidents and Untoward Incidents',
    subtitle: '803.1',
    description:
      'Railways are liable to pay compensation for death or injury of a passenger in a train accident as per Section 124 of the Railway Act, 1989.',
    icon: Scale,
    color: 'from-amber-500 to-orange-600',
  },
  {
    href: '/topics/accident-manual/accident-inquiries-schedule',
    title: 'Accident Inquiries Schedule',
    subtitle: 'Item No. 9',
    description:
      'Attention is invited to Item No. 9 – Level of Enquiry of Board’s letter No. 2000/Safety(A&R)/19/20 dated 13.12.2000.',
    icon: CalendarClock,
    color: 'from-sky-500 to-blue-600',
  },
  {
    href: '/topics/accident-manual/target-for-completion-of-crs-inquiries',
    title: 'TARGET FOR COMPLETION OF CRS INQUIRIES',
    subtitle: 'D+180',
    description:
      'The following guidelines are hereby issued to Zonal Railways and different Directorates in order to ensure finalization of CRS inquiry reports within six months:',
    icon: Timer,
    color: 'from-teal-500 to-emerald-600',
  },
  {
    href: '/topics/accident-manual/first-aid',
    title: 'First Aid',
    subtitle: 'Appendix - II',
    description:
      'The immediate treatment given to the injured in an accident or sudden illness before the arrival of the doctor is called first aid.',
    icon: Bandage,
    color: 'from-rose-500 to-red-600',
  },
  {
    href: '/topics/accident-manual/punishment-norms-in-accident-cases',
    title: 'PUNISHMENT NORMS IN ACCIDENT CASES',
    subtitle: 'APPENDIX-V',
    description: "'D' Staff: Staff directly held responsible for the accident.",
    icon: Gavel,
    color: 'from-fuchsia-500 to-violet-600',
  },
]

export default function AccidentManualPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-red-50 via-rose-50 to-orange-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-12">
          <h1 className="mb-4 bg-linear-to-r from-red-600 via-rose-600 to-orange-600 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Accident Manual
          </h1>

          <div className="mx-auto max-w-3xl rounded-xl border border-white/20 bg-white/80 p-4 shadow-lg backdrop-blur-sm sm:rounded-2xl sm:p-6">
            <p className="mb-3 text-sm text-gray-600 sm:mb-4 sm:text-base md:text-lg">
              Study Accident Manual topics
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
              <span className="font-semibold text-red-600">{manualTopics.length}</span> Accident Manual
              topics available
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
