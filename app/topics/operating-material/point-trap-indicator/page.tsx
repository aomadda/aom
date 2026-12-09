'use client'

import React from 'react'
import Link from 'next/link'
import { Signpost } from 'lucide-react'

const comparisonRows = [
  {
    sno: '1',
    point:
      'It indicates the position in which the points are set.',
    trap: 'It indicates the position of derailing switch.',
  },
  {
    sno: '2',
    point:
      'It is provided where there are no departure signals or where single arm Home is provided on MAS.',
    trap: 'It is provided at derailing switch where there is no signal protection.',
  },
  {
    sno: '3',
    point:
      'Point indicator shall show a white target by day or a white light by night in both directions when points are set for the straight line.',
    trap: 'Trap indicator shall show red target by day and red light by night in both directions when the derailing switch is open.',
  },
  {
    sno: '4',
    point:
      'Point indicator shall show no target by day or a green light by night in both directions when points are set for the turnout.',
    trap: 'Trap indicator shall show a knife edge of the disc by day and green light by night in both directions when the derailing switch is closed.',
  },
]

const PointTrapIndicatorPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Signpost className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Differences Between Point Indicator and Trap Indicator (S.R. 3.50.2, 3.51.3.1)
            </h1>
          </header>

          <div className="px-5 py-8 sm:px-10 sm:py-10">
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-160 border-collapse text-left">
                <thead>
                  <tr className="bg-linear-to-r from-amber-600 to-orange-600 text-white">
                    <th className="whitespace-nowrap px-3 py-3.5 text-xs font-bold uppercase tracking-wide text-white sm:px-4 sm:text-sm">
                      S.No.
                    </th>
                    <th className="px-3 py-3.5 text-xs font-bold uppercase tracking-wide text-white sm:px-4 sm:text-sm">
                      Point Indicator
                    </th>
                    <th className="px-3 py-3.5 text-xs font-bold uppercase tracking-wide text-white sm:px-4 sm:text-sm">
                      Trap Indicator
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {comparisonRows.map((row) => (
                    <tr key={row.sno} className="">
                      <td className="whitespace-nowrap border-r border-slate-200/40 px-3 py-4 text-[15px] font-semibold text-amber-800/95 sm:px-4 sm:text-base">
                        {row.sno}
                      </td>
                      <td className="border-r border-slate-200/40 px-3 py-4 text-[15px] leading-relaxed text-slate-800 sm:px-4 sm:text-base">
                        {row.point}
                      </td>
                      <td className="px-3 py-4 text-[15px] leading-relaxed text-slate-800 sm:px-4 sm:text-base">
                        {row.trap}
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

export default PointTrapIndicatorPage
