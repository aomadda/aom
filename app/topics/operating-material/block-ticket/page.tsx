'use client'

import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import Link from 'next/link'
import { Ticket } from 'lucide-react'

type Point =
  | { text: string; sub?: never }
  | { text: string; sub: { label: string; text: string }[] }

const points: Point[] = [
  {
    text: 'On a double line section, if for any reason other than introduction of temporary single line working, it becomes necessary to run a train against the established direction of traffic, the line shall be blocked.',
  },
  {
    text: 'The authority is in form No. T/J.602 which contains the following precautions:',
    sub: [
      {
        label: 'a',
        text: 'Speed - 15 Kmph when view is clear and 8 Kmph when view is not clear.',
      },
      { label: 'b', text: 'Ascertain the condition of the train over the adjacent line.' },
      {
        label: 'c',
        text: 'To look out for possible obstruction and take action accordingly.',
      },
      { label: 'd', text: 'Report at next station.' },
    ],
  },
  {
    text: 'The SM of the other station shall not permit any obstruction outside the outermost points.',
  },
  { text: 'LP may return to same station if unsafe to proceed.' },
  {
    text: 'The Loco Pilot shall also certify in writing whether the line is clear for introduction of TSL working or not. Then SM can introduce the TSL working.',
  },
  { text: 'Only one train will be permitted.' },
  { text: 'Passenger carrying train is not allowed on Block Ticket.' },
]

const BlockTicketPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Ticket className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Block Ticket (S.R. 6.02.5)
            </h1>
          </header>

          <ol className="space-y-3 px-5 py-8 sm:px-10 sm:py-10">
            {points.map((item, index) => (
              <li
                key={`${index}-${item.text.slice(0, 40)}`}
                className="rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.04 * (index + 1)}s both` }}
              >
                <div className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                    {item.text}
                  </p>
                </div>

                {item.sub ? (
                  <ul className="mt-3 space-y-2 border-l-2 border-sky-200 pl-4 sm:ml-12">
                    {item.sub.map((sub) => (
                      <li key={sub.label} className="flex gap-2.5">
                        <ListMark>{sub.label}</ListMark>
                        <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                          {sub.text}
                        </p>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ol>
        </article>
      </div>
    </div>
  )
}

export default BlockTicketPage
