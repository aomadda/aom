import React from 'react'
import Link from 'next/link'

const ClosingOfBlockSectionAfterPushingBackOfTheTrainPage = () => {
    const pushBackClosing = [
        'SM X shall advise about the train pushing back.',
        'SM Y will note the advice.',
        "Put back all relevant signals to ‗ON‘ position.",
        'SM X, on complete arrival of train, ensures the conditions for closing the block section are complied, gives clearance time supported by Private Number.',
        'SM Y will repeat PN and note arrival time.',
      ]
      
      const pushBackDaido = [
        'Before pushing back, SM X shall operate S2 switch.',
        'Take off reception signals.',
        'On complete arrival of train, restore the S-2 to normal.',
        "Send ‗Train out of block section‘ signal through PB 1 and keep PB 2 also pressed for 5 seconds on the last beat.",
        "SM Y turns block handle to ‗Line closed‘ position.",
        "Acknowledge ‗Train out of block section‘ signal and press PB1 & PB2 for 5 seconds on the last beat.",
        "SM X turns the block handle to ‗Line closed‘ position.",
      ]
      
      const pushBackPodanur = [
        "SM X shall take ‗OFF‘ the reception signals.",
        "On arrival, operate the ‗Cancellation‘ button along with the Bell Code Button.",
        'Counter registers next higher number.',
        "SM X will give ‗Train out of block section‘ signal; press BCB along with ‗Line-closed‘ button.",
        "At the end of last beat, SM Y will press BCB and ‗Line closed‘ button till ‗Line closed‘ indication appears.",
        "‗Line closed‘ indication appears at station X.",
        "SM Y will acknowledge ‗Train out of block section‘ signal.",
      ]
      
      const pushBackUfsbi = [
        'SM X shall press Cancel Co-op button and SM Y shall get Co-op to light up, then SM Y shall press Bell and Cancel button at Y Station. Counter registers next higher number. On getting Bell code, SM X will release Cancel Co-op button.',
        'At Station X, TRAIN GOING TO INDICATOR starts flashing and at Station Y, TRAIN COMING INDICATOR flashes green and CANCEL Indicator flashes yellow.',
        'After 120 seconds, flashing will stop and at both stations, LINE CLOSED indicator lights up.',
      ]
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/operating-material" className="text-sm font-semibold text-sky-700 hover:text-sky-800">Operating material</Link>
        <article
          className="space-y-5"
          style={{ animation: 'fade-up 0.55s ease-out 0.4s both' }}
        >
          <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
            <h2 className="text-center text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl leading-snug">
              Closing of Block Section After Pushing Back of the Train
            </h2>
          </header>

          <div className="space-y-4 px-5 py-7 sm:px-8 sm:py-9">
            <ol className="space-y-3">
              {pushBackClosing.map((text, index) => (
                <li
                  key={text}
                  className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:p-5"
                >
                  <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                    {text}
                  </p>
                </li>
              ))}
            </ol>

            {[
              {
                title: 'i Daido Tokenless Handle Type Block Instrument',
                items: pushBackDaido,
              },
              {
                title: 'ii Podanur/Kyosan Push Button Block Instrument',
                items: pushBackPodanur,
              },
              {
                title: 'iii UFSBI & SSBPAC(D) Single Line',
                items: pushBackUfsbi,
              },
            ].map((section) => (
              <section
                key={section.title}
                className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
              >
                <h3 className="mb-3 text-sm font-semibold text-amber-800 sm:text-base">
                  {section.title}
                </h3>
                <ol className="space-y-3">
                  {section.items.map((text, index) => (
                    <li
                      key={text}
                      className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
                    >
                      <span className="mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                        {index + 1}
                      </span>
                      <p className="pt-0.5 text-[15px] leading-[1.75] text-slate-800 sm:text-base">
                        {text}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  )
}


export default ClosingOfBlockSectionAfterPushingBackOfTheTrainPage