'use client'

import React from 'react'
import Link from 'next/link'
import { PanelTop } from 'lucide-react'

const comparisonRows = [
  {
    sno: '1',
    slb: 'It is provided on single line ‗B‘ class station.',
    bslb: 'It is provided on double line ‗B‘ class station.',
  },
  {
    sno: '2',
    slb: 'It is provided both in TAS and MAS.',
    bslb: 'It is provided on MAS only.',
  },
  {
    sno: '3',
    slb: 'SLB is provided where advanced starter is not provided.',
    bslb: 'It shall be provided where outermost points are trailing or where there are no points.',
  },
  {
    sno: '4',
    slb: 'It shall be placed at a distance of 180 m in advance of the FSS.',
    bslb: 'It shall be placed at a distance of 180 m in advance of the FSS.',
  },
  {
    sno: '5',
    slb: 'This board bears the words ‗Shunting Limit‘.',
    bslb: 'This board bears the words ‗Block Section Limit‘.',
  },
]

const commonPoints = [
  'Both are painted yellow with black cross painted above.',
  'Both are facing towards station.',
  'Both demarcate station section and block section.',
  'Both are fitted with lamp during night time showing white light in both directions.',
]

const ShuntingLimitBoardPage = () => {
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
              Differences Between Shunting Limit Board and Block Section Limit Board (G.R. 3.32)
            </h1>
          </header>

          <div className="px-5 py-8 sm:px-10 sm:py-10">
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-2xl border-collapse text-left">
                <thead>
                  <tr className="bg-linear-to-r from-amber-600 to-orange-600 text-white">
                    <th className="whitespace-nowrap px-3 py-3.5 text-xs font-bold uppercase tracking-wide text-white sm:px-4 sm:text-sm">
                      S.No.
                    </th>
                    <th className="px-3 py-3.5 text-xs font-bold uppercase tracking-wide text-white sm:px-4 sm:text-sm">
                      SLB (Shunting Limit Board)
                    </th>
                    <th className="px-3 py-3.5 text-xs font-bold uppercase tracking-wide text-white sm:px-4 sm:text-sm">
                      BSLB (Block Section Limit Board)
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
                        {row.slb}
                      </td>
                      <td className="px-3 py-4 text-[15px] leading-relaxed text-slate-800 sm:px-4 sm:text-base">
                        {row.bslb}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </article>

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.2s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Common Points:
            </h2>
          </header>

          <ul className="space-y-3 px-5 py-7 sm:px-8 sm:py-9">
            {commonPoints.map((text) => (
              <li
                key={text}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
              >
                <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                  →
                </span>
                <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  )
}

export default ShuntingLimitBoardPage
