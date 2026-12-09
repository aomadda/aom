import { ListMark } from '@/components/topics/operating-material/ListMark'
import React from 'react'
import Link from 'next/link'

const ConditionsForClosingOfBlockSectionPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.25s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Conditions for Closing Block Section (G.R. 14.10)
            </h2>
          </header>

          <ol className="space-y-3 px-5 py-7 sm:px-8 sm:py-9">
            {[
              'The block section shall be cleared only after complete arrival of the train or the obstruction has been removed.',
              'Before giving train out of block section signal, SM shall ensure the train has arrived completely or the cause for blocking has been removed and conditions for granting Line Clear have been fulfilled.',
              'SM is responsible to ensure complete arrival of train by:',
              'Tail Board / Tail lamp of run-through train, or',
              'Tail board / Tail lamp of stopping train which can be conveniently observed by SM.',
              'Where SM cannot see Tail board / Tail lamp:',
              'Whenever block proving axle counter and complete track circuiting of station section is available and functioning and there is clear indication of the clearance of block section and complete arrival of the train, it would be taken as assurance for complete arrival of the train.',
              'Where BPAC is not provided or not functioning:',
            ].map((text, index) => (
              <li
                key={`${index}-${text.slice(0, 40)}`}
                className="rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
              >
                <div className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                    {text}
                  </p>
                </div>

                {index === 7 ? (
                  <ul className="mt-3 space-y-2.5 border-l-2 border-sky-200 pl-4 sm:ml-12">
                    {[
                      'Private Number receiving from cabinmen / levermen who can ensure complete arrival, or',
                      'Exchanging Private Number with Guard of a stopping train on Walkie-Talkie or Private Number recorded by the Guard in T.1410 register ―Train Intact Register‖ when walkie-talkie or BPAC fail, or',
                      'Private Number exchanged by the Guard, who shall proceed in rear and ensure the train arrived within fouling mark by verifying last vehicle number.',
                      'When train is running without BV or guard, Private Number received from Pointsman who shall be deputed to ensure complete arrival of the train in case of train running without Guard.',
                    ].map((sub) => (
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
        </article>
      </div>
    </div>
  )
}


export default ConditionsForClosingOfBlockSectionPage