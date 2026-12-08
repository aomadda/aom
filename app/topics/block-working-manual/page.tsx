import Link from 'next/link'
import {
  AlertTriangle,
  BadgeCheck,
  BookMarked,
  Ticket,
  CircuitBoard,
  ClipboardList,
  FileWarning,
  KeyRound,
} from 'lucide-react'

const blockWorkingManualTopics = [
  {
    href: '/topics/block-working-manual/block-instruments',
    title: 'Block Instruments',
    subtitle: 'Token & tokenless',
    description: 'Block instruments used for line clear, interlocking with signals, and PLCT when defective.',
    icon: CircuitBoard,
    color: 'from-sky-500 to-blue-600',
  },
  {
    href: '/topics/block-working-manual/plct-working',
    title: 'PLCT Working',
    subtitle: 'Paper Line Clear Ticket',
    description: 'Paper Line Clear Ticket working — forms, procedure, and examination-oriented reference.',
    icon: FileWarning,
    color: 'from-amber-500 to-orange-600',
  },
  {
    href: '/topics/block-working-manual/private-numbers',
    title: 'Private Numbers',
    subtitle: 'PN exchange',
    description: 'Private numbers — exchange, verification, and related block working practice.',
    icon: KeyRound,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    href: '/topics/block-working-manual/station-diary',
    title: 'Station Diary',
    subtitle: 'Daily station records',
    description: 'Station diary — entries, responsibilities, and examination-oriented notes.',
    icon: ClipboardList,
    color: 'from-cyan-500 to-sky-600',
  },
  {
    href: '/topics/block-working-manual/train-signal-register',
    title: 'Train Signal Register',
    subtitle: 'TSR records',
    description: 'Train Signal Register — recording train movements, signals, and related working notes.',
    icon: BookMarked,
    color: 'from-indigo-500 to-blue-600',
  },
  {
    href: '/topics/block-working-manual/vehicles-running-away-into-the-block-section',
    title: 'Vehicles Running Away Into the Block Section',
    subtitle: 'BWM Part A-5.9, B-5.10, C-5.11/12',
    description:
      'Protection when vehicles escape into the block section — bell codes, relief engine, and clearance.',
    icon: AlertTriangle,
    color: 'from-rose-500 to-orange-600',
  },
  {
    href: '/topics/block-working-manual/block-competency-certificate',
    title: 'Block Competency Certificate',
    subtitle: '2.2',
    description: 'Training, certification, and validity requirements for block working staff',
    icon: BadgeCheck,
    color: 'from-violet-500 to-indigo-600',
  },
  {
    href: '/topics/block-working-manual/authority-to-proceed',
    title: 'Authority to proceed (G.R. 14.08)',
    subtitle: 'G.R. 14.08',
    description:
      "The Driver shall not take his train from a block station unless he has been given an 'Authority to proceed' on single line, either,",
    icon: Ticket,
    color: 'from-amber-500 to-orange-600',
  },
]


const BlockWorkingManual = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-sky-50 via-cyan-50 to-blue-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-12">
          <h1 className="mb-4 bg-linear-to-r from-sky-600 via-cyan-600 to-blue-600 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Block Working Manual
          </h1>

          <div className="mx-auto max-w-3xl rounded-xl border border-white/20 bg-white/80 p-4 shadow-lg backdrop-blur-sm sm:rounded-2xl sm:p-6">
            <p className="mb-3 text-sm text-gray-600 sm:mb-4 sm:text-base md:text-lg">
              Browse block working study topics — instruments, PLCT, private numbers, station diary, and TSR.
            </p>
            <p className="text-xs text-gray-500 sm:text-sm">Choose a topic below</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 sm:gap-6 lg:gap-8">
          {blockWorkingManualTopics.map((topic) => {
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
              <span className="font-semibold text-sky-600">{blockWorkingManualTopics.length}</span> Block Working Manual{' '}
              topics available
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlockWorkingManual
