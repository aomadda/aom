'use client'

import React from 'react'
import Link from 'next/link'
import { CalendarClock } from 'lucide-react'

const introParagraphs = [
  'A large amount of information is required to be conveyed to the staff connected with running of trains and schedule of standard dimensions & maintenance of infrastructure on the Railways. They must not only know the timings of the trains, but also a lot of information about what maintenance/attention like fuelling, watering, engine changing or any other service to be provided.',
  'In addition, the train crew needs a lot of information about track, signals and other facilities and such information is conveyed to the staff through the Working Time Tables. These Time Tables are printed separately for Division wise on the orders of PCOM every year in the month of July/October along with Public Time Table at zonal HQRTS.',
]

const parts = [
  'PART ―A‖ – Timing Section',
  'PART ―B‖ – Non-Timing Section',
  'PART ―C‖ – Important Circulars, JPO‘s etc.',
]

const importantItems = [
  'Detailed timings of trains at each station namely arrival, departure, skip timings (advertised timings) on section, even for stations where do not stop.',
  'Maximum permissible speed for various trains on each section.',
  'Type of locomotive permitted to run on each section.',
  'Normal running time for goods, passenger, express and superfast trains.',
  'Particulars of Engineering allowance/Traffic allowance provided on each section.',
  'System of working of trains on each section.',
  'Details of system of signalling available, type of interlocking provided and number of running lines at each station with line capacity.',
  'Ruling gradients, critical block section and precautions required to be taken for running of trains across section.',
  'Details of permanent speed restrictions on each section.',
  'Details about stations where medical equipment/vans and accident relief trains are based.',
  'Details of emergency sockets location and kilometerage.',
  'Important rules about safety of train operations including the JPO‘s and other bulletins.',
  'Telephone numbers of stations, list of all revenue officials along with phone numbers and jurisdiction of various inspectors of each department.',
  'These copies are supplied to all stations, Loco Sheds/Crew Lobbies, and individual copies for Loco pilots, Asst. Loco pilots, Guards, Inspector of Track, Station Masters and other necessary staff.',
  'One copy of WTT of each division shall be sent to CRS for information.',
]

const WorkingTimeTablePage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <CalendarClock className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Working Time Table (WTT) (G.R. 4.07)
            </h1>
          </header>

          <div className="space-y-6 px-5 py-8 sm:px-10 sm:py-10">
            <p className="rounded-2xl border border-slate-200 bg-white p-4 text-[15px] leading-[1.75] text-slate-800 sm:p-5 sm:text-base">
              {introParagraphs[0]}
            </p>

            <section className="space-y-3">
              <h2 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                This book consists of four parts:
              </h2>
              <ul className="space-y-3">
                {parts.map((text) => (
                  <li
                    key={text}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                  >
                    <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                      •
                    </span>
                    <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
                  </li>
                ))}
              </ul>
            </section>

            <p className="rounded-2xl border border-slate-200 bg-white p-4 text-[15px] leading-[1.75] text-slate-800 sm:p-5 sm:text-base">
              {introParagraphs[1]}
            </p>

            <section className="space-y-3">
              <h2 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
                Important items included in these Time Tables:
              </h2>
              <ol className="space-y-3">
                {importantItems.map((text, index) => (
                  <li
                    key={text}
                    className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                    style={{ animation: `fade-up 0.55s ease-out ${0.03 * (index + 1)}s both` }}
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

export default WorkingTimeTablePage
