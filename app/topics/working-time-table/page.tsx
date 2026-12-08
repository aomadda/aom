import Link from 'next/link'
import {
  ClipboardCheck,
  Construction,
  IndianRupee,
  Link2,
  Plug,
  Route,
  Scale,
  Split,
  Timer,
  Train,
  TrainFront,
  Zap,
} from 'lucide-react'

const workingTimeTableTopics = [
  {
    href: '/topics/working-time-table/coaches-data',
    title: 'Coaches Data',
    subtitle: 'Coach types & specs',
    description: 'Coach categories, capacities, and reference figures for examination prep.',
    icon: Train,
    color: 'from-sky-500 to-blue-600',
  },
  {
    href: '/topics/working-time-table/wagons-data',
    title: 'Wagons Data',
    subtitle: 'Wagon types & loads',
    description: 'Wagon classifications, axle loads, and operational data summaries.',
    icon: TrainFront,
    color: 'from-amber-500 to-orange-600',
  },
  {
    href: '/topics/working-time-table/detention-cost-of-rolling-stock',
    title: 'Detention Cost of Rolling Stock',
    subtitle: 'I · II · III',
    description: 'Detentions result in Loss of Earnings besides higher Maintenance Costs!',
    icon: IndianRupee,
    color: 'from-rose-500 to-orange-600',
  },
  {
    href: '/topics/working-time-table/stoppage-cost-of-goods-express-coaching-trains',
    title: 'Stoppage Cost of Goods Express Coaching Trains',
    subtitle: 'PASSENGER · FREIGHT',
    description: 'Stoppages result in significant revenue loss and operational inefficiency!',
    icon: Timer,
    color: 'from-violet-500 to-fuchsia-600',
  },
  {
    href: '/topics/working-time-table/carrying-capacity-routes',
    title: 'Carrying Capacity Routes',
    subtitle: '5567.914',
    description: 'As per CTE/SC’s Lr No. W.506/CRS/TR/CC+6+2t/Vol.IV, dated 23.05.2024',
    icon: Route,
    color: 'from-emerald-500 to-teal-600',
  },
  {
    href: '/topics/working-time-table/freight-train-examination',
    title: 'FREIGHT TRAIN EXAMINATION',
    subtitle: 'RJY*',
    description: 'Examination Points in South Central Railway',
    icon: ClipboardCheck,
    color: 'from-orange-500 to-amber-600',
  },
  {
    href: '/topics/working-time-table/weighbridges',
    title: 'WEIGHBRIDGES',
    subtitle: '26',
    description: 'South Central Railway - Electronic Weighbridge Network',
    icon: Scale,
    color: 'from-indigo-500 to-blue-600',
  },
  {
    href: '/topics/working-time-table/electric-locomotive-axle-loads',
    title: 'Electric Locomotive Axle Loads',
    subtitle: 'WAM4',
    description: 'Passenger Locomotives',
    icon: Zap,
    color: 'from-cyan-500 to-sky-600',
  },
  {
    href: '/topics/working-time-table/head-on-generation',
    title: 'Head on Generation',
    subtitle: 'HOG',
    description:
      'All trains running on EOG are provided with power car for feeding lights, fan, air-conditioning and other auxiliary loads.',
    icon: Plug,
    color: 'from-fuchsia-500 to-pink-600',
  },
  {
    href: '/topics/working-time-table/haulage-of-dead-locomotives',
    title: 'Haulage of Dead Locomotives',
    subtitle: 'KZJ*',
    description:
      'The following are the instructions to haul dead locomotives by goods train and passenger carrying trains except Rajdhani/Shatabdi/Duranto trains:',
    icon: Link2,
    color: 'from-lime-500 to-emerald-600',
  },
  {
    href: '/topics/working-time-table/departmental-material-trains',
    title: 'DEPARTMENTAL MATERIAL TRAINS (DMTs)',
    subtitle: 'DMT',
    description: 'This JPO is issued to curb the cases of derailments involving the Departmental Material Trains.',
    icon: Construction,
    color: 'from-yellow-500 to-amber-600',
  },
  {
    href: '/topics/working-time-table/twin-pipe-brake-system',
    title: 'Twin Pipe Brake System',
    subtitle: 'FP',
    description:
      'Working of freight trains on twin pipe brake system improves the operational efficiency and the average speed of freight trains, as the brake releasing time is lesser.',
    icon: Split,
    color: 'from-blue-500 to-sky-600',
  },
]


const WorkingTimeTable = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-teal-50 via-cyan-50 to-emerald-50 py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-12">
          <h1 className="mb-4 bg-linear-to-r from-teal-600 via-cyan-600 to-emerald-600 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Working Time Table
          </h1>

          <div className="mx-auto max-w-3xl rounded-xl border border-white/20 bg-white/80 p-4 shadow-lg backdrop-blur-sm sm:rounded-2xl sm:p-6">
            <p className="mb-3 text-sm text-gray-600 sm:mb-4 sm:text-base md:text-lg">
              Browse Working Time Table study topics — coaches data and wagons data.
            </p>
            <p className="text-xs text-gray-500 sm:text-sm">Choose a topic below</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 sm:gap-6 lg:gap-8">
          {workingTimeTableTopics.map((topic) => {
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
              <span className="font-semibold text-teal-600">{workingTimeTableTopics.length}</span> Working Time Table{' '}
              topics available
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WorkingTimeTable
