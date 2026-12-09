'use client'

import React from 'react'
import Link from 'next/link'
import { ChevronsRight } from 'lucide-react'

const items = [
  {
    roman: 'i',
    text: 'When a train leaving a station is guided by more than one starter signal, the outermost signal is the LSS of the station and is called the Advanced Starter.',
  },
  {
    roman: 'ii',
    text: 'It is interlocked with block instruments where there is no provision of Intermediate Block (IB) signal.',
  },
  {
    roman: 'iii',
    text: 'It shall be fixed at the limit beyond which no train may pass, unless Loco Pilot is given the Authority to Proceed (ATP).',
  },
  {
    roman: 'iv',
    text: 'Normally, it shall be placed outside all connections.',
  },
  {
    roman: 'v',
    text: 'At class ‗B‘ station, it demarcates the station section and the block section.',
  },
  {
    roman: 'vi',
    text: 'On single line tokenless sections and on double line, taking off Advanced Starter is normal ATP.',
  },
  {
    roman: 'vii',
    text: 'While taking off departure signals, the Advanced Starter shall be taken off first and then the starter/starters.',
  },
  {
    roman: 'viii',
    text: 'On a double line section, it shall be placed at a distance of 180 meters from Starter.',
  },
  {
    roman: 'ix',
    text: 'On a single line section, it shall be placed from the trailing points at a distance of 120 meters on MAS.',
  },
  {
    roman: 'x',
    text: 'It shall not be taken off for shunting purposes.',
  },
]



const AdvancedStarterPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <ChevronsRight className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.5rem]">
              Advanced Starter
            </h1>
          </header>

          <ul className="space-y-3 px-5 py-8 sm:px-10 sm:py-10">
            {items.map((item, index) => (
              <li
                key={item.roman}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.05 * (index + 1)}s both` }}
              >
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  {item.roman}
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{item.text}</p>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  )
}

export default AdvancedStarterPage
