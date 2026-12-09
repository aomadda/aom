'use client'

import React from 'react'
import { OperatingTopicPage } from '@/components/topics/operating-material/OperatingTopicPage'
import { Split } from 'lucide-react'


const stationSectionGroups = [
    {
      title: 'Double Line:',
      items: [
        'Between outermost facing points and LSS (Last Stop Signal).',
        'Or between BSLB (Block Section Limit Board) and LSS.',
      ],
    },
    {
      title: 'Single Line:',
      items: [
        'Between SLB/Advanced Starters (if present).',
        'Or between outermost facing points if no SLB/Advanced Starters exist.',
      ],
    },
  ]
const StationSectionPage = () => {
  return (
    <OperatingTopicPage title="Station Section (G.R. 1.02(54))" icon={Split}>
        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.45s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Station Section (G.R. 1.02(54))
            </h2>
          </header>

          <div className="space-y-5 px-5 py-7 sm:px-8 sm:py-9">
            <p className="rounded-2xl border border-sky-200 bg-amber-500/10 px-4 py-3 text-[15px] font-semibold leading-relaxed text-amber-800 ring-1 ring-amber-400/15 sm:text-base">
              Applies to Class „B‟ stations only.
            </p>

            <div className="space-y-5">
              {stationSectionGroups.map((group) => (
                <section key={group.title} className="space-y-3">
                  <h3 className="flex items-center gap-2 text-base font-bold text-amber-800 sm:text-lg">
                    <span className="text-amber-300" aria-hidden>
                      →
                    </span>
                    {group.title}
                  </h3>
                  <ul className="space-y-3">
                    {group.items.map((text) => (
                      <li
                        key={text}
                        className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50"
                      >
                        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                          ✓
                        </span>
                        <p className="text-[15px] leading-relaxed text-slate-800 sm:text-base">{text}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </article>
    </OperatingTopicPage>
  )
}

export default StationSectionPage