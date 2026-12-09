'use client'

import React from 'react'
import Link from 'next/link'
import { CornerDownRight } from 'lucide-react'

const comparisonRows = [
  {
    sno: '1',
    slip: 'Protects the block section.',
    catch: 'It protects station section/station.',
  },
  {
    sno: '2',
    slip: 'It is provided where falling gradient towards block section is steeper than 1 in 100.',
    catch: 'It is provided where falling gradient towards station (section) is steeper than 1 in 80.',
  },
  {
    sno: '3',
    slip: 'It prevents vehicles at station escaping onto the main line.',
    catch: 'It catches vehicles from adjacent station or block section.',
  },
  {
    sno: '4',
    slip: 'It is a short siding.',
    catch: 'It is a lengthy siding.',
  },
  {
    sno: '5',
    slip: 'Outermost point of the station will be a trailing point if provided.',
    catch: 'Outermost point of the station will be a facing point if provided.',
  },
]

const commonPoints = [
  'Normal setting points is for Slip/Catch siding.',
  'Both sidings shall not be used for shunting or stabling purpose.',
  'Interlocking with block instrument is compulsory.',
  'Key can be extracted only when Block Instrument is in TCF/TGT.',
  'Operation procedure of these shall be incorporated in SWR.',
]

const CatchSlipSidingPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <CornerDownRight className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Differences Between Slip Siding and Catch Siding (G.R./S.R. 3.50)
            </h1>
          </header>

          <div className="space-y-6 px-5 py-8 sm:px-10 sm:py-10">
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-160 border-collapse text-left">
                <thead>
                  <tr className="bg-linear-to-r from-amber-600 to-orange-600 text-white">
                    <th className="whitespace-nowrap px-3 py-3.5 text-xs font-bold uppercase tracking-wide text-white sm:px-4 sm:text-sm">
                      S.No.
                    </th>
                    <th className="px-3 py-3.5 text-xs font-bold uppercase tracking-wide text-white sm:px-4 sm:text-sm">
                      Slip Siding
                    </th>
                    <th className="px-3 py-3.5 text-xs font-bold uppercase tracking-wide text-white sm:px-4 sm:text-sm">
                      Catch Siding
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
                        {row.slip}
                      </td>
                      <td className="px-3 py-4 text-[15px] leading-relaxed text-slate-800 sm:px-4 sm:text-base">
                        {row.catch}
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
              Common Points for Both Slip Siding and Catch Siding
            </h2>
          </header>

          <ol className="space-y-3 px-5 py-7 sm:px-8 sm:py-9">
            {commonPoints.map((text, index) => (
              <li
                key={index}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </div>
  )
}

export default CatchSlipSidingPage
