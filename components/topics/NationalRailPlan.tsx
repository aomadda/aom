import Link from 'next/link'
import React from 'react'

const NationalRailPlan = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Link href="/topics/railway-planning-schemes" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Railway planning schemes</Link>
        <article
          className="space-y-5"
          aria-label="National Rail Plan"
        >

          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">National Rail Plan</h1>
          </header>

          <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <p className="text-[15px] leading-7">
              Indian Railways have prepared a National Rail Plan (NRP) for India – 2030. The Plan is to create a ‘future ready’ Railway system by 2030.  The NRP is aimed to formulate strategies based on both operational capacities and commercial policy initiatives to increase modal share of the Railways in freight to 45%. The objective of the Plan is to create capacity ahead of demand, which in turn would also cater to future growth in demand right up to 2050 and also increase the modal share of Railways to 45% in freight traffic and to continue to sustain it.
            </p>
          </section>

          <div className="relative mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <p className="mb-5 text-sm font-medium text-orange-800 sm:mb-6 sm:text-[15px]">
              The key objectives of the National Rail Plan are:-
            </p>

            <ul className="space-y-3">
              <li className="text-[15px] leading-7">
                Formulate strategies based on both operational capacities and commercial policy initiatives to increase modal share of the Railways in freight to 45%.
              </li>
              <li className="text-[15px] leading-7">
                Reduce transit time of freight substantially by increasing average speed of freight trains to 50Kmph.
              </li>
              <li className="text-[15px] leading-7">
                As part of the National Rail Plan, Vision 2024 has been launched for accelerated implementation of certain critical projects by 2024 such as 100% electrification, multi-tracking of congested routes, upgradation of speed to 160 kmph on Delhi-Howrah and Delhi-Mumbai routes, upgradation of speed to 130kmph on all other Golden Quadrilateral-Golden Diagonal (GQ/GD) routes and elimination of all Level Crossings on all GQ/GD route.
              </li>
              <li className="text-[15px] leading-7">
                Identify new Dedicated Freight Corridors.
              </li>
              <li className="text-[15px] leading-7">
                Identify new High Speed Rail Corridors.
              </li>
              <li className="text-[15px] leading-7">
                Assess rolling stock requirement for passenger traffic as well as wagon requirement for freight.
              </li>
              <li className="text-[15px] leading-7">
                Assess Locomotive requirement to meet twin objectives of 100% electrification (Green Energy) and increasing freight modal share.
              </li>
              <li className="text-[15px] leading-7">
                Assess the total investment in capital that would be required along with a periodical break up.
              </li>
              <li className="text-[15px] leading-7">
                Sustained involvement of the Private Sector in areas like operations and ownership of rolling stock, development of freight and passenger terminals, development/operations of track infrastructure etc.
              </li>
              <li className="text-[15px] leading-7">
                58 Super critical Projects of a total length of 3750 kms costing ₹39,663 Crore and 68 Critical Projects of a total length of 6913 kms costing ₹75,736 Crore, have been identified for completion by 2024.
              </li>
            </ul>

            <p className="mt-8 text-sm leading-relaxed text-slate-600 sm:text-[15px] sm:leading-[1.75]">
              This information was given by the Minister of Railways, Communications and Electronic & Information Technology, Shri Ashwini Vaishnaw in a written reply to a question in Lok Sabha today.
            </p>
          </div>
        </article>
      </div>
    </div>
  )
}

export default NationalRailPlan
