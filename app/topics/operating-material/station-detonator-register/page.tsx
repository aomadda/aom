'use client'

import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import Link from 'next/link'
import { Bomb } from 'lucide-react'

const overviewPoints = [
  {
    number: '1',
    title: 'Maintenance:',
    text: 'The station detonator register is maintained at every station.',
  },
  {
    number: '2',
    title: 'Contents:',
    text: 'It includes the name of the fog signalman, stock and utilization of detonators.',
  },
  {
    number: '3',
    title: 'Knowledge of Rules:',
    text: 'The Station Master (SM) must obtain the signature or thumb impression of all fog signalmen, confirming their knowledge of rules for fog signaling of trains.',
  },
  {
    number: '4',
    title: 'Usage Recording:',
    text: 'The usage of detonators is mentioned in the register. Both the SM and the fog signalman must sign the entry.',
  },
  {
    number: '5',
    title: 'Return of Detonators:',
    text: 'After duty hours, the fog signalman must bring both used and unused detonators and hand them over to the SM, who will enter the details in the register. Both must sign the entry.',
  },
]

const registerParts = [
  'Part I: Particulars of fog signalmen posted at the station.',
  'Part II: Particulars of receipt and stock of detonating signals at the station, to be filled whenever detonators are received.',
  'Part III: Periods of fog, fog signalmen on duty, and details of detonators used.',
  'Part IV: Particulars of issue and testing of detonators at depot station, loco shed, etc.',
]

const closingPoints = [
  {
    number: '7',
    title: 'Frequency:',
    text: 'The register is maintained for every quarter.',
  },
  {
    number: '8',
    title: 'Signatures:',
    text: 'In Part I, the signature of the fog signalman is taken as having knowledge of using the detonator, along with name and designation.',
  },
  {
    number: '9',
    title: 'Inspection:',
    text: 'The Traffic Inspector (TI) must check the register and stock on hand each time they visit the station.',
  },
]

function ArrowList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2 border-l-2 border-sky-200 pl-4">
      {items.map((text) => (
        <li key={text} className="flex gap-2.5">
          <ListMark></ListMark>
          <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
        </li>
      ))}
    </ul>
  )
}

const StationDetonatorRegisterPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Bomb className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              STATION DETONATOR REGISTER (APPENDIX VII)
            </h1>
          </header>

          <div className="space-y-5 px-5 py-8 sm:px-10 sm:py-10">
            <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
              <h2 className="text-base font-semibold text-amber-800 sm:text-lg">Overview</h2>
              <p className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 text-[15px] leading-[1.75] text-slate-800 sm:p-5 sm:text-base">
                The station detonator register is an important safety document maintained at every
                railway station. It records all details related to the stock, issue, use, and return
                of detonators, as well as particulars of fog signalmen.
              </p>
            </section>

            <ol className="space-y-3">
              {overviewPoints.map((item) => (
                <li
                  key={item.number}
                  className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                  style={{ animation: `fade-up 0.55s ease-out ${0.04 * Number(item.number)}s both` }}
                >
                  <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                    {item.number}
                  </span>
                  <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                    <span className="font-semibold text-amber-800/90">{item.title} </span>
                    {item.text}
                  </p>
                </li>
              ))}

              <li className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                <div className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                    6
                  </span>
                  <div>
                    <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                      <span className="font-semibold text-amber-800/90">Structure of Register:</span>
                    </p>
                    <p className="mt-1 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                      The register has four parts:
                    </p>
                    <ArrowList items={registerParts} />
                  </div>
                </div>
              </li>

              {closingPoints.map((item) => (
                <li
                  key={item.number}
                  className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                >
                  <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                    {item.number}
                  </span>
                  <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                    <span className="font-semibold text-amber-800/90">{item.title} </span>
                    {item.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </article>
      </div>
    </div>
  )
}

export default StationDetonatorRegisterPage
