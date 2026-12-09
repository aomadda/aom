'use client'

import React from 'react'
import Link from 'next/link'
import { PackageX } from 'lucide-react'

const symptoms = [
  'Smell',
  'Splashing of oil',
  'Smoke',
  'Smell of burnt grease',
  'Whistling sound',
  'Discolourisation of paint on hot box plate',
  'Flame',
  'Red glow during night',
  'Metallic sound',
  'Skidding of wheels',
  'Tilting of springs',
]

const procedures = [
  'If hot axle box is found at a station where C&W staff are not provided, the vehicle shall be detached from the train.',
  'If hot axle is found between stations, train shall be brought to a stand immediately. Loco Pilot shall examine the axle box and attend it.',
  'In case of hot axle, Loco Pilot shall exercise his discretion with regard to the restricted speed at which it is safe.',
  'The SM receiving advice of hot axle, preferably receive the train on main line. Loco Pilot can enter station.',
  'If it is not possible to receive the train on main line, train shall be brought to a stop at FSS and received on any line.',
  'On arrival at station, hot axle wagon shall be examined by C&W staff or it has to be detached.',
  'It will be attached only after attending by TXR staff and given ‗Fit to Run‘ certificate.',
  'In case of any vehicle met with an accident and brought to a station for stabling from accident spot, it shall not be moved until DRM permits.',
]

const attachingRules = [
  'It shall be certified fit to run by TXR/SSE (Loco).',
  'It shall be attached in rear of the rear brake van of goods/mixed train during daylight hours and clear weather only.',
  'Only one such vehicle is permitted.',
  'Speed shall be as specified in the ‗Fit to Run Certificate‘.',
  'A copy of the original advice should be handed over to the Guard of the train for submission along with the CTR. When stabled, such advice should be taken over by SM and kept in his personal custody.',
  'At sunset or when view is not clear, it shall be detached at the first station and the certificate shall be handed over to the SM on duty.',
  'It shall be escorted by the staff of Mechanical department.',
]

const DefectiveVehiclesPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <PackageX className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              G.R. 4.29: Damaged or Defective Vehicles
            </h1>
          </header>

          <div className="space-y-8 px-5 py-8 sm:px-10 sm:py-10">
            <section className="space-y-4">
              <div className="space-y-2">
                <h2 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                  Symptoms of Hot Axle
                </h2>
                <h2 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                  Symptoms of Hot Box (Seizure of Roller Bearing)
                </h2>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {symptoms.map((text, index) => (
                  <li
                    key={text}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50"
                    style={{ animation: `fade-up 0.55s ease-out ${0.03 * (index + 1)}s both` }}
                  >
                    <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                      •
                    </span>
                    <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                Procedures:
              </h2>
              <ol className="space-y-3">
                {procedures.map((text, index) => (
                  <li
                    key={text}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                    style={{ animation: `fade-up 0.55s ease-out ${0.35 + 0.03 * (index + 1)}s both` }}
                  >
                    <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="space-y-3">
              <h2 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                Attaching of Damaged Vehicle/Engine (S.R. 4.24.4)
              </h2>
              <ol className="space-y-3">
                {attachingRules.map((text, index) => (
                  <li
                    key={text}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                    style={{ animation: `fade-up 0.55s ease-out ${0.55 + 0.03 * (index + 1)}s both` }}
                  >
                    <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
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

export default DefectiveVehiclesPage
