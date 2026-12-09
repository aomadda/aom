import Link from 'next/link'
import React from 'react'

const LWISScheme = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Link href="/topics/railway-planning-schemes" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Railway planning schemes</Link>
        <article
          className="space-y-5"
          aria-label="Freight Marketing Circular LWIS"
        >

          <div className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 sm:text-xs">
              FREIGHT MARKETING CIRCULAR NO. 07 OF 2008
            </p>
            <p className="mt-4 text-center text-sm font-medium leading-snug text-white sm:text-base">
              GOVERNMENT OF INDIA MINISTRY OF RAILWAYS (RAILWAY BOARD)
            </p>
            <div className="mt-6 flex flex-col gap-3 border-t border-white/30 pt-6 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <p className="text-sm font-medium text-white sm:text-[15px]">
                No. 2008/TC (FM)/ 4/5(LWIS)
              </p>
              <p className="text-right text-sm text-white sm:whitespace-nowrap sm:text-[15px]">
                New Delhi, Dated:15.04.2008
              </p>
            </div>
          </div>

          <div className="space-y-6 mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 sm:px-5">
              <p className="text-sm leading-relaxed text-slate-800 sm:text-[15px]">
                General Managers All Indian Railways.
              </p>
            </div>

            <div className="rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-4 sm:px-5">
              <p className="text-sm font-semibold uppercase tracking-wide text-indigo-800 sm:text-[15px]">
                Sub: LIBERALIZED WAGON INVESTMENT SCHEME (LWIS)
              </p>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-slate-800 sm:text-[15px] sm:leading-[1.7]">
              <p>
                Ministry of Railways has formulated a new Liberalized Wagon Investment Scheme (LWIS). The details of the scheme are enclosed herewith. This scheme will come into force with immediate effect.
              </p>
              <p>
                This issues with the concurrence of Finance Directorate of Ministry of Railways.
              </p>
              <p>
                The receipt of this letter may please be acknowledged.
              </p>
            </div>

            <div className="flex flex-col gap-6 border-t border-slate-200 pt-6 sm:flex-row sm:items-end sm:justify-between">
              <p className="text-sm text-slate-600 sm:text-[15px]">DA. As above ( 9 pages)</p>
              <div className="text-right text-sm text-slate-800 sm:text-[15px]">
                <p className="font-medium text-slate-800">(Sanjay Goel)</p>
                <p className="mt-1 text-slate-800">Director Freight Marketing</p>
              </div>
            </div>
          </div>
        </article>
        
      </div>
    </div>
  )
}

export default LWISScheme
