'use client'

import React from 'react'
import Link from 'next/link'
import { TriangleAlert } from 'lucide-react'

type DescriptionItem =
  | { number: string; text: string; children?: undefined }
  | { number: string; text: string; children: { letter: string; text: string }[] }

const descriptionItems: DescriptionItem[] = [
  {
    number: '1',
    text: 'A semaphore Warner signal has a fish-tailed arm.',
  },
  {
    number: '2',
    text: 'A Warner signal is intended to warn a Loco Pilot -',
    children: [
      { letter: 'a', text: 'of the condition of the block section ahead, or' },
      { letter: 'b', text: 'that he is approaching a Stop signal.' },
    ],
  },
  {
    number: '3',
    text: 'A Warner signal may be placed either-',
    children: [
      {
        letter: 'a',
        text: 'on a post by itself with a fixed green light 1.5 to 2 metres above it by night, or',
      },
      {
        letter: 'b',
        text: 'on the same post below the first Stop signal or the last Stopsignal.',
      },
    ],
  },
  {
    number: '4',
    text: "When placed in accordance with clause (b) of sub-rule (3), the variable light of the Stop signal shall take the place of the fixed green light of the Warner signal and the mechanical arrangement shall be such that the Warner signal cannot be taken ‘off’ while the Stop signal above it is ‘on’.",
  },
  {
    number: '5',
    text: 'The aspects and indications of a semaphore Warner signal are shown below:',
  },
  {
    number: '6',
    text: 'The aspects and indications of a colour light Warner signal are shown below:',
  },
  {
    number: '7',
    text: "A Warner signal with a fixed green light above it by night, on a post by itself, shall be located at an adequate distance in rear of the Stop signal, the aspect of which it pre-warns: Provided that when such a Warner signal applies to a gate Stop signal, itshall not display the ‘Proceed’ aspect unless there is adequate distance between the gate Stop signal and the first Stop signal of the station ahead. The adequate distance in such a case shall never be less than 1200 metres.",
  },
  {
    number: '8',
    text: "Where special circumstances justify the use of an unworked Warner, it shall be secured in the ‘on’ position and not be coupled or duplicated for directing purposes.",
  },
]

const WarnerSignalPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <TriangleAlert className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-[2.25rem] leading-snug">
              Description of Warner signals and their indications
            </h1>
          </header>

          <div className="space-y-6 px-5 py-8 sm:px-10 sm:py-10">
            <section className="space-y-3">
              <h2 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                Rule
              </h2>
              <p className="rounded-2xl border border-sky-200 bg-amber-500/10 px-4 py-3 text-[15px] font-semibold leading-relaxed text-amber-800 ring-1 ring-amber-400/15 sm:text-base">
                GR 3.06
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                Description
              </h2>

              <ol className="space-y-4">
                {descriptionItems.map((item, index) => (
                  <li
                    key={item.number}
                    className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                    style={{ animation: `fade-up 0.55s ease-out ${0.06 * (index + 1)}s both` }}
                  >
                    <p className="flex gap-3 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                        {item.number}
                      </span>
                      <span>{item.text}</span>
                    </p>

                    {item.children ? (
                      <ul className="ml-2 space-y-3 border-l border-sky-200 pl-4 sm:ml-8 sm:pl-5">
                        {item.children.map((child) => (
                          <li
                            key={`${item.number}-${child.letter}`}
                            className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4"
                          >
                            <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-amber-400/20 to-orange-600/20 text-xs font-bold text-amber-800 ring-1 ring-amber-400/30">
                              {child.letter}
                            </span>
                            <p className="text-[15px] leading-relaxed text-slate-800 sm:text-base">
                              {child.text}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </article>
      </div>
    </div>
  )
}

export default WarnerSignalPage
