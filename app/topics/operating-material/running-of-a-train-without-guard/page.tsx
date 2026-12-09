'use client'

import React from 'react'
import { OperatingTopicPage } from '@/components/topics/operating-material/OperatingTopicPage'
import { PackageX } from 'lucide-react'

const points = [
  { num: 1, text: 'Only qualified Guards with valid ZRTI competency certificates issued by Principal/ZRTI shall be booked for duty, and the booking official must ensure this.' },
  { num: 2, text: 'In exceptional circumstances, only trains not carrying passengers may be run without Guard with the specific orders of Sr. DOM.' },
  { num: 3, text: 'Such trains shall have a brake van or SLR as the rearmost vehicle.' },
  {
    num: 4,
    text: 'Under exceptional circumstances, short formation trains not carrying passengers, not exceeding 10 eight-wheeler units, may be run without guard and without brake van/SLR.',
  },
  { num: 5, text: 'Some of the duties of Guard shall devolve on the Loco Pilot and Assistant Loco Pilot.' },
  { num: 6, text: 'It should be ensured that the train is provided with continuous air pressure from the engine to the rearmost vehicle.' },
  { num: 7, text: 'Loco Pilot shall ensure that the required amount of air pressure is provided in the brake van before signing BPC.' },
  {
    num: 8,
    text: 'Last vehicle indicator (Tail Board/Tail Lamp) shall be fixed to the tail end of the rear-most vehicle by Station Staff. The Loco Pilot shall ensure provision of the same.',
  },
  { num: 9, text: "SM shall issue caution order to the LP with an endorsement 'train is to run without Guard'." },
  {
    num: 10,
    text: 'SM shall advise SCOR under exchange of PNs who will inform the Station Masters en route. The SM will inform END cabins and gates/gatemen under exchange of PNs.',
  },
  {
    num: 10,
    text: 'The Station Master to inform the end cabins, where provided, and Gatemen of all the LC gates en route provided with telephonic communication under exchange of Private Numbers.',
  },
  {
    num: 11,
    text: 'Where IB signal is provided, the SM shall not dispatch a passenger carrying train up to IBS unless the train without Guard reaches the station ahead.',
  },
  {
    num: 11,
    text: 'In Automatic block system, no passenger carrying train shall be allowed to follow the goods train without Guard until it reaches to next block station. If a non-passenger carrying train with Guard and BV or Light Engine/Track machine / Towerwagon / self-propelled vehiclehas been sent, then as a next train a passenger carrying train can be sent.',
  },
  {
    num: 12,
    text: 'The SM shall ensure that the train has arrived complete and is standing clear of the fouling mark if such a train stops at a station.',
  },
  {
    num: 13,
    text: 'During tempestuous weather, total interruption of communication and TSL working, running of trains without Guard is strictly prohibited.',
  },
  { num: 14, text: 'Extra detonators should be carried by the Loco Pilot.' },
  { num: 15, text: 'While going for protection, care shall be taken that Loco is not deserted if it is on rails.' },
]

const troubleEnRoute = [
  'Assistant Loco Pilot should check and attend the trouble.',
  'Within station limits, the help of C&W staff or pointsman should be taken.',
  'The Assistant should ensure the continuity.',
  'The Loco Pilot should regulate the speed depending on the ‗feel test‘ conducted by him.',
]

const RunningOfATrainWithoutGuardPage = () => {
  return (
    <OperatingTopicPage title="Running of Trains Without Guard for not carrying passengers(S.R. 4.25.4)" icon={PackageX}>
      <ol className="space-y-3">
            {points.map((item, index) => (
              <li
                key={`${item.num}-${index}`}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                style={{ animation: `fade-up 0.55s ease-out ${0.03 * (index + 1)}s both` }}
              >
                <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  {item.num}
                </span>
                <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">{item.text}</p>
              </li>
            ))}
          </ol>

        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.3s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl leading-snug">
              When encountering trouble en-route:
            </h2>
          </header>

          <ul className="space-y-3 px-5 py-7 sm:px-8 sm:py-9">
            {troubleEnRoute.map((text) => (
              <li
                key={text}
                className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
              >
                <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden>
                  →
                </span>
                <p className="text-[15px] leading-[1.75] text-slate-800 sm:text-base">{text}</p>
              </li>
            ))}
          </ul>
        </article>
    </OperatingTopicPage>
  )
}

export default RunningOfATrainWithoutGuardPage
