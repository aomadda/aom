'use client'

import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import Link from 'next/link'
import { PanelTop } from 'lucide-react'

const intro = [
  'It is a modern signalling system provided at stations where points and signals are operated from a centrally located panel by means of push buttons or knobs.',
  'Provides for relay/solid state interlocking and safety features are augmented for consolidation of interlocking.',
  'It eases the operation and eliminates time loss and confusion.',
  'Status of points, signals and reception lines are readily available on hand to the Station Master (SM), which makes for smoother operation.',
  'Principal/ZRTI/MLY is responsible for initial/refresher training of staff in rules connected with panels.',
]

const panelTypes = [
  'a Siemens panel (German system)',
  'b Podanur workshop panel (British system)',
]




const panelComparisonRows = [
  [
    'The points and signals are operated by turning the knob switches to the required position',
    'Push buttons of different colour codes are provided near the points, signal etc., for their operations',
  ],
  [
    'Points are required to be operated individually for taking off signals',
    'Individual points need not be operated for taking off signals',
  ],
  [
    'Only one knob to be operated at a time',
    'Two related buttons have to be pressed and released simultaneously for operating a given function',
  ],
  ['Route knobs are not available', 'Route knobs are available'],
  [
    'Colour of knobs: Point-black',
    'Colour of buttons: Route button-grey, Point button–blue',
  ],
  [
    'Emergency point, signal, route & sub route release buttons are not available',
    'Emergency point, signal, route & sub route release buttons are available',
  ],
  [
    'Knobs are turned to Normal and Reverse positions',
    "NCR‘ indication along with audible warning appears after a button is kept pressed for a prolonged period of 10 seconds or more. Normally, buttons are not required to be pressed for more than 3 seconds.",
  ],
  [
    'There are three indications and two positions for the Point knobs. Miniature yellow light is shown whenever point is free near the knobs and when not available indicates point is locked',
    "Normal and reverse indications of points are displayed by strip indications at the concerned points, normal on the straight and reverse on the turnout. ‗Points locked‘ indication appears as white dot near the point when it is locked by the route",
  ],
  [
    'When signal is cleared for a route - all track only up to the next signal is only shown',
    'When signal is cleared for a route - all track including overlap indications appear on the panel',
  ],
  [
    'Knobs are not self-restoring type once operated',
    'Knobs are self-restoring type once operated',
  ],
  [
    'As the train clears entire section of the route, the indication of the route disappears only after the concerned signal is put back to normal',
    'As the train clears each section of the route, the indication of the route disappears, signifying release of the section',
  ],
]



function NumberedList({ items, start = 1 }: { items: string[]; start?: number }) {
  return (
    <ol className="space-y-3">
      {items.map((text, index) => (
        <li
          key={`${start + index}-${text.slice(0, 40)}`}
          className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
        >
          <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
            {start + index}
          </span>
          <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
        </li>
      ))}
    </ol>
  )
}



function CircleList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2 border-l-2 border-sky-200 pl-4">
      {items.map((text) => (
        <li key={text} className="flex gap-2.5">
          <ListMark>o</ListMark>
          <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
        </li>
      ))}
    </ul>
  )
}



const PanelInterlockingPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <PanelTop className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              PANEL INTERLOCKING (APPENDIX XXI)
            </h1>
          </header>

          <div className="space-y-5 px-5 py-8 sm:px-10 sm:py-10">
            <NumberedList items={intro} />

            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex gap-3">
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  6
                </span>
                <div>
                  <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                    There are two types of panels, they are:
                  </p>
                  <CircleList items={panelTypes} />
                </div>
              </div>
            </div>

            

            
          </div>
        </article>

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.25s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Difference between Siemens Panel and Podanur Panel
            </h2>
          </header>

          <div className="overflow-x-auto px-5 py-7 sm:px-8 sm:py-9">
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-180 border-collapse text-left">
                <thead>
                  <tr className="bg-linear-to-r from-amber-600 to-orange-600 text-white">
                    <th className="px-3 py-3.5 text-xs font-bold uppercase tracking-wide text-white sm:px-4 sm:text-sm">
                      S.No
                    </th>
                    <th className="px-3 py-3.5 text-xs font-bold uppercase tracking-wide text-white sm:px-4 sm:text-sm">
                      Podanur Panel
                    </th>
                    <th className="px-3 py-3.5 text-xs font-bold uppercase tracking-wide text-white sm:px-4 sm:text-sm">
                      Siemens Panel
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {panelComparisonRows.map(([podanur, siemens], index) => (
                    <tr
                      key={podanur}
                      className=""
                    >
                      <td className="border-r border-slate-200/40 px-3 py-3.5 text-[13px] font-semibold leading-relaxed text-amber-800/95 sm:px-4 sm:text-[15px]">
                        {index + 1}
                      </td>
                      <td className="border-r border-slate-200/40 px-3 py-3.5 text-[13px] leading-relaxed text-slate-800 sm:px-4 sm:text-[15px]">
                        {podanur}
                      </td>
                      <td className="px-3 py-3.5 text-[13px] leading-relaxed text-slate-800 sm:px-4 sm:text-[15px]">
                        {siemens}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}

export default PanelInterlockingPage
