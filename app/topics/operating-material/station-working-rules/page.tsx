'use client'

import React from 'react'
import Link from 'next/link'
import { BookMarked } from 'lucide-react'

const rules = [
  'Station Working Rules (SWR) applicable to each station shall be provided under special instructions.',
  'A copy of SWR or relevant copies of extracts shall be kept at cabins.',
  'Relevant rules for working of LC gates shall be made available at gates in regional languages also.',
  'SWR shall be read in conjunction with G & SR and Block Working Manual and language shall be simple and brief.',
  'SWR shall be prepared carefully keeping in view the conditions prevailing at the station.',
  'Only relevant rule numbers of GR / SR shall be mentioned in the brackets against relevant Para.',
  'The SWR pages shall be numbered, station name, code shall be written on every page and on every page it shall be signed by either Sr.DOM or DOM, either Sr.DSTE or DSTE at Interlocked station and at Non Interlocked station by either Sr.DOM or DOM, and either Sr.DEN or DEN.',
  'Temporary working instruction for non-interlock working shall be signed by either Sr.DOM or DOM, either Sr.DSTE or DSTE and either Sr.DEN or DEN.',
  'Station diagram in the SWR shall be signed by either Sr.DOM or DOM, either Sr.DSTE or DSTE and either Sr.DEN or DEN.',
  'The SWRs of all stations including stations to be newly opened and amendment slips shall be issued by either Sr.DOM or DOM and either Sr.DSTE or DSTE who shall be responsible to ensure that these are correct, complete and current.',
  'Rules for working of trains in electrified section will be given in Appendix ‘G‘ and it shall be jointly signed by either Sr.DOM or DOM, and either Sr. DEE[TRD] or DEE[TRD].',
  'The working rules for the level crossing gates situated outside the stop signals and also the procedure to be followed by the gateman shall be issued by the Engineering branch and kept at the gate lodge.',
  'A copy of working rules shall be kept at each level crossing gate in regional language.',
  'In case of a level crossing gate provided with gate stop signal, a copy of a signalling and interlocking shall also be made available at such gate.',
  'Approval of CRS shall also be obtained where required before issuing SWR.',
  'SWR shall be issued afresh once in FIVE years or after issue of FIVE amendment slips and reviewed as and when required.',
  'The information in SWR shall be as per the format and working rules for cabins working independently shall be issued separately.',
  'The staff before taking up independent duty shall read, understand the SWR and sign in the declaration/assurance register.',
  'In case of illiterate staff, the SM shall explain the rules in vernacular language and take their acknowledgement in the register duly certifying that they understood the rules.',
  'Fresh declaration shall also be taken from the staff when a member joins or when there is a change in the SWR or staff resumes duty at a station after an absence of 15 consecutive days or more.',
  'TI / SWR before preparing the draft instructions for SWR shall compare the station diagram with actual layout and discuss with the SMR/SS/SM of the concerned station.',
  'One copy of the SWR along with signalling plan shall be sent to the CRS for approval and two copies of each station to the PCOM.',
  'The SWR contains 12 chapters and 7 appendices as given below:',
]

const chapters = [
  { label: 'I', text: 'Station working diagram' },
  { label: 'II', text: 'Description of station' },
  { label: 'III', text: 'System and means of working' },
  { label: 'IV', text: 'System of signalling and interlocking' },
  { label: 'V', text: 'Telecommunications' },
  { label: 'VI', text: 'System of train working' },
  { label: 'VII', text: 'Blocking of lines' },
  { label: 'VIII', text: 'Shunting (various precautions and authorities)' },
  { label: 'IX', text: 'Abnormal conditions' },
  { label: 'X', text: 'Visibility test object' },
  { label: 'XI', text: 'Essential equipment at stations' },
  { label: 'XII', text: 'Fog signalmen nominated to be called in case of fog' },
]

const appendices = [
  'Appendix ‗A‘ – Working of Level Crossing Gates',
  'Appendix ‗B‘ – System of signalling and Interlocking and Communication Arrangements at the station',
  'Appendix ‗C‘ – Indian Railways Automatic Train Protection System (IR-ATP) KAVACH',
  'Appendix ‗D‘ – Duties of train passing staff and staff in each shift',
  'Appendix ‗E‘ – List of Essential Equipments provided at stations',
  'Appendix ‗F‘ – Rules for working of DK station, Halts, IBH, IBS and Outlying sidings',
  'Appendix ‗G‘ – Rules for working of trains in Electrified sections',
]

const StationWorkingRulesPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <BookMarked className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Station Working Rules (G.R. 5.06 and Appendix XIV)
            </h1>
          </header>

          <ol className="space-y-3 px-5 py-8 sm:px-10 sm:py-10">
            {rules.map((text, index) => (
              <li
                key={text}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.02 * (index + 1)}s both` }}
              >
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  {index + 1}
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
              </li>
            ))}
          </ol>
        </article>

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.4s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl leading-snug">
              LIST OF CHAPTERS
            </h2>
          </header>

          <ul className="space-y-3 px-5 py-7 sm:px-8 sm:py-9">
            {chapters.map((item, index) => (
              <li
                key={item.label}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.42 + 0.02 * (index + 1)}s both` }}
              >
                <span className="mt-0.5 inline-flex h-7 min-w-10 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  {item.label}
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{item.text}</p>
              </li>
            ))}
          </ul>
        </article>

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.55s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl leading-snug">
              LIST OF APPENDICES
            </h2>
          </header>

          <ul className="space-y-3 px-5 py-7 sm:px-8 sm:py-9">
            {appendices.map((text, index) => (
              <li
                key={text}
                className="rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.58 + 0.02 * (index + 1)}s both` }}
              >
                <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  )
}

export default StationWorkingRulesPage
