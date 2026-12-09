'use client'

import React from 'react'
import Link from 'next/link'
import { LightbulbOff } from 'lucide-react'

type Rule =
  | { type: 'text'; text: string }
  | {
      type: 'nested'
      intro: string
      items: string[]
    }

const rules: Rule[] = [
  {
    type: 'text',
    text: 'SM shall observe and ensure that all trains passing through the station are provided with tail board/tail light.',
  },
  {
    type: 'text',
    text: 'When SM notices train without tail board/tail lamp he must intimate to the SM in advance by bell code (six pause two) that train is without last vehicle indicator and SM in rear that the train has arrived incomplete (six pause three) and shall not clear the block section.',
  },
  {
    type: 'text',
    text: 'Where block proving axle counters are provided and functioning, SM may clear the block section. The Station Master shall still advise the station in advance to stop the train to see that the defect is remedied.',
  },
  {
    type: 'nested',
    intro:
      'On double line SM shall give caution order to LP of the train which is to enter adjacent block section to observe special caution.If train has already left, SM shall:',
    items: [
      'Intimate gateman to stop and advise the LP and Guard of the circumstances,',
      'Keep the IB signal at ON.',
      'In OHE area, power supply shall be switched off and advise TPC to inform LP.',
    ],
  },
]

const WithoutTailLampPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <LightbulbOff className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Responsibility of SM When He Notices Train Passing Without Tail Board/Tail Lamp (S.R. 4.17)
            </h1>
          </header>

          <ol className="space-y-3 px-5 py-8 sm:px-10 sm:py-10">
            {rules.map((rule, index) => (
              <li
                key={index}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.05 * (index + 1)}s both` }}
              >
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  {index + 1}
                </span>

                {rule.type === 'text' ? (
                  <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{rule.text}</p>
                ) : (
                  <div className="min-w-0 flex-1 space-y-3 pt-0.5">
                    <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{rule.intro}</p>
                    <ul className="space-y-2.5">
                      {rule.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4"
                        >
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                            
                          </span>
                          <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{item}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </article>
      </div>
    </div>
  )
}

export default WithoutTailLampPage
