'use client'

import React from 'react'
import Link from 'next/link'
import { Building2 } from 'lucide-react'

const points = [
  'Means any place on a line of railway at which traffic is dealt with, or at which an authority to proceed is given under the system of working. (G.R. 1.02(51))',
]

const differences = [
  {
    block: 'Authority to proceed is given to Loco Pilots',
    nonBlock: 'Authority to proceed is not given',
  },
  {
    block: 'Signals are provided',
    nonBlock: 'Signals are not provided',
  },
  {
    block: 'Station Master shall manage the station',
    nonBlock: 'CC/Contractor will manage the station',
  },
  {
    block: 'SM/ASM shall work round the clock',
    nonBlock: 'CC/contractor may work for round the clock or specified periods only',
  },
  {
    block: 'Station staff shall exchange all right signals',
    nonBlock: 'Exchange of all right signals is not required',
  },
  {
    block: 'Station limits are between two outermost signals',
    nonBlock: 'Station limits are between platform ends',
  },
  {
    block: 'All trains shall stop at station when signal is at ‗ON‘ or as per WTT',
    nonBlock: 'Trains shall stop and start according to Working Time Table',
  },
  {
    block: 'As per Absolute Block System these are classified as ‗A‘, ‗B‘, ‗C‘ and Special class stations',
    nonBlock: 'These stations are also known as ‗D‘ class station. Loco Pilot can identify approach of this station by ―H‖ board',
  },
  {
    block: 'Station Master shall arrange to announce to start a passenger carrying train',
    nonBlock: 'Such announcement is not required',
  },
]





const StationPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Building2 className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.5rem]">
              Station
            </h1>
          </header>

          <div className="space-y-4 px-5 py-8 sm:px-10 sm:py-10">
            {points.map((text, index) => (
              <div
                key={index}
                className="group flex gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md hover:shadow-amber-950/20 sm:gap-5 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.08 * (index + 1)}s both` }}
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-amber-400/25 via-amber-500/20 to-orange-600/25 text-amber-800 shadow-inner shadow-black/20 ring-1 ring-amber-400/35 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10">
                  <Building2 className="h-5 w-5" strokeWidth={2} />
                </span>
                <p className="min-w-0 flex-1 pt-1 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </article>

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.2s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Differences Between Block Stations and Non-Block Stations (G.R.1.02(52), 1.03(2), (3), S.R.4.35(4,5))
            </h2>
          </header>

          <div className="overflow-x-auto">
            <table className="w-full min-w-xl border-collapse text-left">
              <thead>
                <tr className="bg-linear-to-r from-amber-600 to-orange-600 text-white">
                  <th className="w-1/2 px-4 py-4 text-center text-sm font-bold uppercase tracking-wide text-white sm:px-6 sm:text-base">
                    Block Station
                  </th>
                  <th className="w-1/2 px-4 py-4 text-center text-sm font-bold uppercase tracking-wide text-white sm:px-6 sm:text-base">
                    Non-Block Station
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {differences.map((row, index) => (
                  <tr
                    key={index}
                    className=""
                  >
                    <td className="border-r border-slate-200/40 px-4 py-4 text-[15px] leading-relaxed text-slate-800 sm:px-6 sm:text-base">
                      {row.block}
                    </td>
                    <td className="px-4 py-4 text-[15px] leading-relaxed text-slate-800 sm:px-6 sm:text-base">
                      {row.nonBlock}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </div>
    </div>
  )
}

export default StationPage
