'use client'

import React from 'react'
import Link from 'next/link'
import { Waves } from 'lucide-react'

const intro =
  'If a Loco Pilot experiences any unsafe condition of track including lurch, he shall:'

const points = [
  'Note the KM.',
  'In case of IBS territories, he must inform the SM and LPs of trains already left station in rear, to stop movement of trains.',
  'In case of Automatic block territory, stop the train, inform SM of rear station and take steps to protect that spot as per SR 9.10 without clearing automatic signaling section.',
  'Stop his train at the Home signal of the next block station and inform SM through available means of communication.',
  'Proceed further only after ensuring that SM understood the situation.',
  'Stop his train at station at a convenient place and issue a written memo to SM.',
  'SM shall issue message to SM in rear, JE/SE (P-way), AEN, DEN, DOM and SCOR.',
  'The SM shall then arrange to dispatch by Rail, Maintenance Machine/Tower wagon/Light Engine or in their absence a train accompanied by Engg Official.',
  'LP shall be given a caution order to stop sufficiently short of the expected portion of the track.',
  'The Engg official will inspect the track and shall allow the train to pass only after satisfying that the track is safe for the passage of train.',
  'Advise the condition of the track either personally or through LP by a written memo and speed restrictions if any to SM.',
  'In the absence of Engg official, train may be sent into the section with a caution order to the LP to stop dead before the affected KM and to pass at 10 KMPH only after satisfying himself that it is safe for him to pass.',
  'If he finds the line unsafe to pass, return to the station in rear.',
  'If the LP is not able to detect anything doubtful, subsequent trains shall be dispatched with a speed restriction of 10 Kmph till the track is certified to be safe by Engg officials.',
  'If LP reports same unsafe condition, no train movement shall be allowed till certified to be safe by Engg officials.',
  'If guard experiences any of the unsafe conditions, he shall inform LP and same procedure shall be followed.',
  'If LP/Guard experience any obstruction or any other unsafe condition on or near the track adjacent to the line over which his train has passed, and if in his opinion it is unsafe for train running, will take the following action:',
  'Immediately switch on the flasher light of his Loco.',
  'Inform SM/Control through available means of communications.',
  'Stop his train and proceed with danger hand signals and protect the line.',
  'LP will continue his journey to the next station cautiously keeping flasher light ON and',
  'Be prepared to stop any incoming train by communicating on available means of communications and exhibiting stop hand signal.',
  'If information of sabotage or likely sabotage, bomb blast, explosion etc., is received, SM shall stop movement of trains into the affected block section as well as adjacent lines on Double/Multiple lines sections.',
  'SM to consult SCOR and may dispatch only Rail Maintenance Machine/Tower Wagon/Light Engine accompanied by Engg official.',
]

const LurchPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">

      <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-16">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article className="space-y-5">
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-amber-400/25 to-orange-600/30 ring-1 ring-amber-400/40 shadow-lg shadow-amber-950/40 animate-[soft-pulse_3.5s_ease-in-out_infinite]">
              <Waves className="h-7 w-7 text-white" strokeWidth={1.75} />
            </div>

            <h1 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              LURCH / Conditions Likely to Affect Running of Trains (S.R. 6.07)
            </h1>
          </header>

          <div className="space-y-5 px-5 py-8 sm:px-10 sm:py-10">
            <p className="rounded-2xl border border-slate-200 bg-white p-4 text-[15px] leading-[1.75] text-slate-800 sm:p-5 sm:text-base">
              {intro}
            </p>

            <ol className="space-y-3">
              {points.map((text, index) => (
                <li
                  key={`${index}-${text.slice(0, 40)}`}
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
          </div>
        </article>
      </div>
    </div>
  )
}

export default LurchPage
