'use client'

import React from 'react'
import Link from 'next/link'
import { ClipboardCheck } from 'lucide-react'

const circumstances = [
  'CC and Premium rake after loading/unloading or tippling (where there is no TXR) or in case of invalid BPC, the GLP check shall be conducted.',
  'After the rake is stabled for more than 24 hrs at wayside stations.',
  'At every loading point, BPC revalidation should be done by GLP check for all type stock except steel consignment (TXR examination).',
  'For end-to-end rakes, if the unloading point is not a TXR point.',
  'If back loading is done at Non-TXR point.',
  'When the due CC rake is detected in loaded condition, it shall be subjected to GLP check and pushed to destination. From there it shall be offered for examination.',
  'Detected in empty condition, it shall be pushed to nearest TXR point.',
  'PME due CC rake in empty condition: On GLP check up to TXR point, and rake is required for one cycle of loading/unloading. TXR to conduct intensive examination and endorsement on original BPC ―BPC revalidated for one cycle of loading/unloading to specified destinations and onward movement as empty to original base depot---―.',
  'PME due CC rake in empty condition: On GLP check up to TXR point. TXR to conduct STR examination and endorsement on the BPC (―safe to run conducted‖ (STR)) and BPC revalidated for onward movement as empty to original base depot – for PME. Running of trains on GLP check will be permitted only up to first train examination point in the direction of movement. The distance does not exceed 400 km.',
]

const checkList = [
  'Rake integrity is not disturbed by 4 or more than 4 wagons. Only intensively examined wagons given fitness by TXR may be attached.',
  'All CBCs and Air hoses are properly coupled and locked.',
  'All the cutoff angle cocks are in open condition.',
  'The last cutoff angle cock in closed condition.',
  'Empty/load device handle is in proper position.',
  'There are no loose fittings/hanging parts like push rod, pull rods, brake beam, safety brackets, brake blocks and CBC operating handle etc. which may endanger safe running of the train.',
  'There are no broken or displaced springs.',
  'There are no displaced Elastomeric pads.',
  'Hand brakes are released.',
  'Doors of wagons are closed and locked/secured.',
  'Ensure visually that there is no excessive body bulging, which is dangerous.',
  'Any symptoms of hot axle like de-colourisation of bearing, heavy grease oozing, breakage of axle box cover plate, end plate etc.',
  'Any other abnormality noticed which may endanger the safety and action taken.',
  'Continuity of the brake pipe pressure is confirmed through VHF/Whistle code before starting the train.',
  'Efficiency of brake power.',
]

const documentation = [
  'Guard and Loco Pilot shall prepare a memo jointly on a plain sheet in triplicate indicating the brake power and deficiency, if any, and shall append their signatures. Both of them shall retain a copy of the same. Guard should obtain SM/YM‘s endorsement on two copies of joint memo and hand over the third for SM/YM‘s record. SM/YM will inform the section controller and obtain clearance for the train to move.',
  'When a train is ordered without guard and GLP check is necessary, the LP has to conduct GLP check. Pointsman shall be deputed to assist the LP in conducting GLP check. Shall prepare a GLP proforma in duplicate duly signing and obtain SM endorsement & hand over one copy to SM/YM.',
  'The rake should be cleared with twin pipe brake system if BPC has endorsement as twin pipe, subject to a compatible loco being attached to the train.',
]

const proformaRows = [
  { sno: '1', field: 'Date', details: '' },
  { sno: '2', field: 'Train & Loco No.', details: '' },
  { sno: '3', field: 'From ….. To', details: '' },
  { sno: '4', field: 'BPC No., Date & Station of issue', details: '' },
  { sno: '5', field: 'Loaded or tippled at …… or', details: '' },
  { sno: '6', field: 'Time of locomotive attached', details: '' },
  { sno: '7', field: 'Total Load', details: '' },
  { sno: '8', field: 'Brake power percentage', details: '' },
  { sno: '9', field: 'Deficiencies', details: '' },
]

const GLPCheckPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <ClipboardCheck className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
              GLP Check
            </h1>
          </header>

          <div className="space-y-4 px-5 py-8 sm:px-10 sm:py-10">
            <h2 className="border-l-4 border-amber-500/70 pl-3 text-lg font-bold text-amber-800 sm:text-xl">
              Circumstances:
            </h2>
            <ul className="space-y-3">
              {circumstances.map((text, index) => (
                <li
                  key={text}
                  className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                  style={{ animation: `fade-up 0.55s ease-out ${0.03 * (index + 1)}s both` }}
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                    
                  </span>
                  <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </article>

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.25s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl leading-snug">
              GLP Check List
            </h2>
          </header>

          <ol className="space-y-3 px-5 py-7 sm:px-8 sm:py-9">
            {checkList.map((text, index) => (
              <li
                key={text}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.28 + 0.02 * (index + 1)}s both` }}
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
          style={{ animation: 'fade-up 0.55s ease-out 0.45s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl leading-snug">
              Documentation
            </h2>
          </header>

          <ol className="space-y-3 px-5 py-7 sm:px-8 sm:py-9">
            {documentation.map((text, index) => (
              <li
                key={text}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.48 + 0.03 * (index + 1)}s both` }}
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
          style={{ animation: 'fade-up 0.55s ease-out 0.55s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl leading-snug">
              Proforma for GLP Check
            </h2>
          </header>

          <div className="overflow-x-auto px-5 py-7 sm:px-8 sm:py-9">
            <table className="w-full min-w-130 border-collapse overflow-hidden rounded-2xl border border-slate-200 text-left text-[15px] text-slate-800">
              <thead>
                <tr className="bg-linear-to-r from-amber-600 to-orange-600 text-white">
                  <th className="border-b border-slate-200 px-4 py-3 font-bold">S. No.</th>
                  <th className="border-b border-slate-200 px-4 py-3 font-bold">Field</th>
                  <th className="border-b border-slate-200 px-4 py-3 font-bold">Details</th>
                </tr>
              </thead>
              <tbody>
                {proformaRows.map((row) => (
                  <tr key={row.sno} className="border-b border-slate-200/50 last:border-b-0">
                    <td className="px-4 py-3 align-top font-semibold text-amber-800">{row.sno}</td>
                    <td className="px-4 py-3 align-top">{row.field}</td>
                    <td className="px-4 py-3 align-top text-slate-500">{row.details || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-[15px] leading-[1.75] text-slate-800">(Signature of LP)</p>
                <p className="mt-2 text-[15px] leading-[1.75] text-slate-800">Name …………….</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-[15px] leading-[1.75] text-slate-800">(Signature of Guard)</p>
                <p className="mt-2 text-[15px] leading-[1.75] text-slate-800">Name ……………..</p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}

export default GLPCheckPage
