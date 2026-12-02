import Link from 'next/link'

export const metadata = {
  title: 'Anti Collision Device Overview | AOM Adda',
}

const heading = 'Anti Collision Device Overview'

const sections: {
  mark: string
  title: string
  paragraphs: string[]
  items?: string[]
  tone: string
  badge: string
  dot?: string
}[] = [
  {
    mark: '1',
    title: 'Comprehensive Safety System',
    tone: 'text-sky-800',
    badge: 'bg-sky-600',
    paragraphs: [
      'The Anti Collision Device (ACD) is an advanced Electronic Control System developed to minimize collisions and enhance safety on the railways. It operates as a non-signaling solution, providing a crucial shield against collisions caused by human error, limitations, or equipment failure. Notably, it does not replace or interfere with existing signaling or interlocking systems.',
    ],
  },
  {
    mark: '2',
    title: 'Distributed Control Network',
    tone: 'text-emerald-800',
    badge: 'bg-emerald-600',
    dot: 'bg-emerald-500',
    paragraphs: ['The ACD system is a network comprising:'],
    items: [
      'Onboard (Mobile) ACDs for Locomotives and Guard vans',
      'Track-side (Stationary) ACDs',
      'Level Crossing ACDs',
      'Loco Shed ACDs',
      'Sensor-based ACOs and ACO Repeaters',
    ],
  },
  {
    mark: '3',
    title: 'Intelligent Safety Actions',
    tone: 'text-amber-800',
    badge: 'bg-amber-600',
    paragraphs: [
      'When two ACOs are at risk of collision, the system triggers automatic braking to prevent an accident and is specifically designed to interface seamlessly with diverse locomotive braking systems. The system uses both embedded software and operational rules for these critical actions.',
    ],
  },
  {
    mark: '4',
    title: 'Level Crossing & Terrain Safety',
    tone: 'text-rose-800',
    badge: 'bg-rose-600',
    paragraphs: [
      'The system delivers audio-visual "Train Approach" warnings to road users at level crossings. At manned LC gates, if a "Gate Open" condition is detected, the train/loco speed is automatically regulated. It can also monitor dangerous land slopes using inclinometer grids and provides timely warnings to prevent accidents. Importantly, the ACD functions without disrupting normal train operations.',
    ],
  },
  {
    mark: '5',
    title: 'Extensive Deployment',
    tone: 'text-violet-800',
    badge: 'bg-violet-600',
    paragraphs: [
      'Over 2,000 ACD units have been installed on more than 2,700 route kilometers of Indian Railways, with major installations on the North East Frontier and Konkan Railway networks. Plans are in motion to expand ACD coverage to the entire broad gauge network.',
    ],
  },
]

const networkAfter =
  'All ACDs communicate via radio when within a radial range of at least 3 km. Onboard computers leverage GPS to determine train location, speed, and direction, enabling real-time distributed decision making and automatic brake application without user intervention.'

export default function AntiCollisionDevicePage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/topics/indian-railways-operating-manual"
          className="text-sm font-semibold text-sky-700 hover:text-sky-800"
        >
          Indian Railways Operating Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-blue-600 to-indigo-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">{heading}</h1>
        </header>

        <ol className="mt-6 space-y-4">
          {sections.map((section) => (
            <li
              key={section.mark}
              className="rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6"
            >
              <div className="flex gap-3">
                <span
                  className={`flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${section.badge}`}
                >
                  {section.mark}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className={`text-lg font-bold leading-7 ${section.tone}`}>{section.title}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-3 text-[15px] leading-7">
                      {paragraph}
                    </p>
                  ))}
                  {section.items ? (
                    <ul className="mt-3 space-y-2">
                      {section.items.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${section.dot}`} />
                          <p className="text-[15px] leading-7">{item}</p>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {section.mark === '2' ? <p className="mt-4 text-[15px] leading-7">{networkAfter}</p> : null}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
