import Link from 'next/link'

export const metadata = {
  title: 'Wagon Turn Round | AOM Adda',
}

const heading = 'Wagon Turn Round:'

const letters: { mark: string; text: string; badgeClassName: string; cardClassName: string }[] = [
  {
    mark: 'S',
    text: 'effective daily wagon holding or midnight wagon balance of a day (excluding sick, POH wagons in or waiting for shops, like departmental wagons, wagons lent for departmental use, and the wagons used for coaching traffic).',
    badgeClassName: 'bg-teal-600',
    cardClassName: 'border-teal-200 bg-teal-50',
  },
  {
    mark: 'L',
    text: 'total number of wagons loaded on the Division/Railways plus the wagons loaded at Transhipment Point',
    badgeClassName: 'bg-emerald-600',
    cardClassName: 'border-emerald-200 bg-emerald-50',
  },
  {
    mark: 'R',
    text: 'total number of loaded wagons received from other Railway/Divisions',
    badgeClassName: 'bg-amber-600',
    cardClassName: 'border-amber-200 bg-amber-50',
  },
]

function FormulaLetter({ mark, className }: { mark: string; className: string }) {
  return (
    <span
      className={`mx-0.5 inline-flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-sm font-bold text-white ${className}`}
    >
      {mark}
    </span>
  )
}

export default function WagonTurnRoundPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/topics/indian-railways-operating-manual"
          className="text-sm font-semibold text-sky-700 hover:text-sky-800"
        >
          Indian Railways Operating Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-blue-600 to-indigo-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">{heading}</h1>
        </header>

        <section className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-white px-5 py-5 text-[15px] leading-7 shadow-sm sm:px-6">
          <p>
            The interval between two successive loadings calculated from the time a wagon is placed for
            loading till the time it again becomes available for reloading is the actual turn round. As the
            calculations for individual wagons in the manner stated above are not practicable, the following
            statistical formula is generally used:
          </p>
          <p className="flex flex-wrap items-center justify-center gap-1 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-4 text-center font-semibold text-indigo-900">
            <span>Wagon Turn Round (</span>
            <FormulaLetter mark="T" className="bg-indigo-600" />
            <span>) =</span>
            <FormulaLetter mark="S" className="bg-teal-600" />
            <span>/ (</span>
            <FormulaLetter mark="L" className="bg-emerald-600" />
            <span>+</span>
            <FormulaLetter mark="R" className="bg-amber-600" />
            <span>)</span>
          </p>
          <ul className="space-y-2">
            {letters.map((item) => (
              <li
                key={item.mark}
                className={`flex gap-3 rounded-xl border px-3 py-3 ${item.cardClassName}`}
              >
                <span
                  className={`flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${item.badgeClassName}`}
                >
                  {item.mark}
                </span>
                <span>
                  <span className="font-semibold">= </span>
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
          <p>
            Thus, for example, if a Division loads 350 Wagons on BG (including 50 BG Wagons loaded through
            transhipment of MG Wagons), 150 inward loaded wagons are received from other Divisions and its
            effective wagon holding at the end of the day (midnight) is 2250 wagons, the Divisional Wagon turn
            round will be 4.5 days.
          </p>
          <p className="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-center font-semibold text-indigo-900">
            i.e. 2250 / (350+150) = 2250 / 500 = 4.5 days WTR (Wagon Turn Round)
          </p>
        </section>
      </div>
    </div>
  )
}
