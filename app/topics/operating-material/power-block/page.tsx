'use client'

import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import Link from 'next/link'
import { Zap } from 'lucide-react'

type Point = {
  text: string
  sub?: string[]
}

const points: Point[] = [
  {
    text: "All Departments requiring traffic block, power block or ‗permit to work‘ in the danger zone shall give advance notice to DEE/Tr.D before 10.00 hours on Monday.",
  },
  {
    text: 'The applications contain:',
    sub: [
      'Nature of work',
      'Persons carrying out the work',
      'Location of work and section & line to be blocked',
      'Train between which block required',
      'Whether Diesel traffic may be permitted during the block.',
    ],
  },
  { text: 'DEE/Tr.D with DOM issue weekly programme by 12 hours on every Wednesday.' },
  {
    text: 'Weekly programme sent by DOM by Friday evening to be commenced from Monday.',
  },
  { text: 'Works of urgent nature taken up by obtaining emergency blocks from TPC.' },
  {
    text: 'When Power Block is sanctioned, TPC issues to SCOR Power Block message either through messenger or through telephone under exchange of PN.',
  },
  {
    text: 'SCOR with consultation of SM acknowledge and permit indicating the exact time of permission supported by PN.',
  },
  {
    text: "TPC will arrange to isolate and make dead the portion of Electrical equipment and issue ‗Permit to Work‘ to concerned officials.",
  },
  { text: 'In case of emergency TPC will isolate and advise SCOR.' },
  {
    text: "When more than one working party is issued ‗Permit to Work‘ TPC will issue to one authorized person who is responsible that all have completed the works and then issue cancellation message.",
  },
  { text: 'Cancellation of Block advised by TPC to SCOR under exchange of PN.' },
  {
    text: "In order to prevent electric rolling stock from being admitted into tracks where working carried out, the SM shall use ‗Power Block Collars‘.",
  },
  {
    text: 'Points and Signals to the concerned lines should be locked and keys kept with SM.',
  },
  {
    text: 'SCOR on receipt of Power Block message from TPC repeat it to SM concerned.',
  },
  {
    text: 'SM to record and acknowledge with PN and then block the electric traffic from time indicated and place Power Block collars on the concerned levers.',
  },
  { text: 'Power Block collars removed only on receipt of message from SCOR.' },
  { text: 'Information of Power Block mentioned in the Station Diary.' },
]

const forms = [
  'E/Tr.D/2 – Exchange of messages between TPC & SCOR when Power Block is imposed.',
  'E/Tr.D/3 – Used by TPC to SCOR for cancellation of Power Block.',
  'E/Tr.D/4 – Used by TPC and SCOR for cancellation of CO imposed by TPC.',
  'E/Tr.D/5 – Used by TPC for imposing speed restriction for OHE defective.',
  'E/Tr.D/6 – Used by field staff to permit other department to work on adjacent to electrical equipment.',
]

const PowerBlockPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Zap className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Power Block (S.R. 17.04.3, 4)
            </h1>
          </header>

          <div className="space-y-4 px-5 py-8 sm:px-10 sm:py-10">
            <p className="rounded-2xl border border-slate-200 bg-white p-4 text-[15px] leading-[1.75] text-slate-800 sm:p-5 sm:text-base">
              Power Block – means blocking of a section of line against movement of electric
              traffic. This block is exclusively used for OHE maintenance purposes.
            </p>

            <ol className="space-y-3">
              {points.map((item, index) => (
                <li
                  key={`${index}-${item.text.slice(0, 40)}`}
                  className="rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                  style={{ animation: `fade-up 0.55s ease-out ${0.03 * (index + 1)}s both` }}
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
                        <li key={sub} className="flex gap-2.5">
                          <ListMark></ListMark>
                          <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                            {sub}
                          </p>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </article>

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.2s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl leading-snug">
              Forms to Be Used
            </h2>
          </header>

          <ul className="space-y-3 px-5 py-7 sm:px-8 sm:py-9">
            {forms.map((text) => (
              <li
                key={text}
                className="flex gap-2.5 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
              >
                <ListMark></ListMark>
                <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  )
}

export default PowerBlockPage
