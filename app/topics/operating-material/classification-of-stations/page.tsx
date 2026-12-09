'use client'

import React from 'react'
import { OperatingTopicPage } from '@/components/topics/operating-material/OperatingTopicPage'
import { Building2 } from 'lucide-react'

const broadCategories = [
    'Block Stations: Stations where the Loco Pilot must obtain an Authority to Proceed to enter the block section.',
    'Non-Block Stations (Class „D‟): Stopping places between two consecutive block stations, not forming the boundary of any block section.',
  ]
  
  const blockSubclasses = [
    {
      className: 'Class „A‟',
      description:
        'Line Clear cannot be given unless the reception line is clear for ≥400 meters beyond the Home Signal (or up to the Starter).',
    },
    {
      className: 'Class „B‟',
      description: 'Line Clear can be given before clearing the station section for the train.',
    },
    {
      className: 'Class „C‟',
      description:
        'Line Clear cannot be given unless the entire preceding train has passed ≥400 meters beyond the Home Signal (includes Intermediate Block Posts).',
    },
    {
      className: 'Special Class',
      description: 'Stations that cannot be classified as A/B/C.',
    },
  ]
  
  const subclassNotes = [
    'Non-Block Stations (Class „D‟) are identified by an “H” board for Loco Pilots.',
    'Classification details must be mentioned in the Station Working Rules (SWR) and Working Time Table (WTT).',
  ]
  
  const signalEquipment = [
    'Class „B‟ Stations: -Distant, Home, and Starter signals (for single/double lines).',
    'Class „C‟ Stations: -Distant and Home signals (for single/double lines).',
    'Additional signals may be provided as needed.',
  ]

const ClassificationOfStationsPage = () => {
  return (
    <OperatingTopicPage title="Classification of Stations (G.R./S.R. 1.03)" icon={Building2}>
        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.35s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Classification of Stations (G.R./S.R. 1.03)
            </h2>
          </header>

          <div className="space-y-8 px-5 py-7 sm:px-8 sm:py-9">
            <section className="space-y-4">
              <h3 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                1 Broad Categories
              </h3>
              <p className="text-[15px] leading-relaxed text-slate-800 sm:text-base">
                Stations are classified into Block Stations and Non-Block Stations:
              </p>
              <ul className="space-y-3">
                {broadCategories.map((text, index) => (
                  <li
                    key={index}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                      →
                    </span>
                    <p className="text-[15px] leading-relaxed text-slate-800 sm:text-base">{text}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h3 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                2 Block Station Subclasses (Absolute Block System)
              </h3>
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-xl border-collapse text-left">
                  <thead>
                    <tr className="bg-linear-to-r from-amber-600 to-orange-600 text-white">
                      <th className="px-4 py-3.5 text-sm font-bold uppercase tracking-wide text-white sm:px-5 sm:text-base">
                        Class
                      </th>
                      <th className="px-4 py-3.5 text-sm font-bold uppercase tracking-wide text-white sm:px-5 sm:text-base">
                        Description
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {blockSubclasses.map((row) => (
                      <tr
                        key={row.className}
                        className=""
                      >
                        <td className="whitespace-nowrap border-r border-slate-200/40 px-4 py-4 text-[15px] font-semibold text-amber-800/95 sm:px-5 sm:text-base">
                          {row.className}
                        </td>
                        <td className="px-4 py-4 text-[15px] leading-relaxed text-slate-800 sm:px-5 sm:text-base">
                          {row.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="space-y-3">
                {subclassNotes.map((text, index) => (
                  <li
                    key={index}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                      →
                    </span>
                    <p className="text-[15px] leading-relaxed text-slate-800 sm:text-base">{text}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h3 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                3 Minimum Fixed Signal Equipment
              </h3>
              <ul className="space-y-3">
                {signalEquipment.map((text, index) => (
                  <li
                    key={index}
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
          </div>
        </article>
    </OperatingTopicPage>
  )
}

export default ClassificationOfStationsPage