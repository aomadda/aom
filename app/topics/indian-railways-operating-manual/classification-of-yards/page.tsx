import Link from 'next/link'

export const metadata = {
  title: 'Classification of Yards | AOM Adda',
}

const heading = 'Classification of Yards'

const intro = 'Yards can be classified as:'

const classes: [string, string][] = [
  ['1', 'Terminal Yard'],
  ['2', 'Marshalling Yard.'],
]

const kindsIntro =
  'Marshalling Yard can be classified under three groups on the basis of the method of sorting out trains:-'

const kinds: [string, string][] = [
  ['1', 'Flat Yard'],
  ['2', 'Hump Yard'],
  ['3', 'Gravity Yard'],
]

export default function ClassificationOfYardsPage() {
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

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <p className="text-[15px] font-semibold leading-7 text-sky-800">{intro}</p>
          <ul className="mt-4 space-y-2">
            {classes.map(([mark, text]) => (
              <li
                key={mark}
                className="flex gap-3 rounded-xl border border-sky-100 bg-sky-50/70 px-3 py-2.5"
              >
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                  {mark}
                </span>
                <span className="text-[15px] leading-7">{text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-emerald-700">Terminal Yard</h2>
          <p className="mt-3 text-[15px] leading-7">
            Terminal Yard means the Yard attached to terminal goods sheds where large number of wagons are loaded
            and/or unloaded. This term is also used for every goods Yard, where a goods train terminates.
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-amber-700">Marshalling Yard</h2>
          <ul className="mt-4 space-y-2">
            <li className="flex gap-3 rounded-xl border border-amber-100 bg-amber-50/70 px-3 py-2.5">
              <span className="mt-2 h-3 w-3 shrink-0 rotate-45 bg-amber-600" />
              <span className="text-[15px] leading-7">
                Yards are nominated as <span className="font-semibold text-amber-800">Marshalling Yards</span> on the
                basis of the work done and wagons dealt with.
              </span>
            </li>
            <li className="flex gap-3 rounded-xl border border-amber-100 bg-amber-50/70 px-3 py-2.5">
              <span className="mt-2 h-3 w-3 shrink-0 rotate-45 bg-amber-600" />
              <span className="text-[15px] leading-7">
                The yards which receive and despatch trains without any shunting on them are classified as{' '}
                <span className="font-semibold text-amber-800">Transit Yards</span>.
              </span>
            </li>
            <li className="flex gap-3 rounded-xl border border-amber-100 bg-amber-50/70 px-3 py-2.5">
              <span className="mt-2 h-3 w-3 shrink-0 rotate-45 bg-amber-600" />
              <span className="text-[15px] leading-7">
                In such yards, generally only change of crew, engine or{' '}
                <span className="font-semibold text-amber-800">C&W examination</span> etc. takes place, in addition to
                the formation of a few loads.
              </span>
            </li>
            <li className="flex gap-3 rounded-xl border border-amber-100 bg-amber-50/70 px-3 py-2.5">
              <span className="mt-2 h-3 w-3 shrink-0 rotate-45 bg-amber-600" />
              <span className="text-[15px] leading-7">
                During the last 50 years, such yards have become anachronistic and have given way to modern freight
                terminals the world over.
              </span>
            </li>
            <li className="flex gap-3 rounded-xl border border-amber-100 bg-amber-50/70 px-3 py-2.5">
              <span className="mt-2 h-3 w-3 shrink-0 rotate-45 bg-amber-600" />
              <span className="text-[15px] leading-7">
                Therefore, this description has value:{' '}
                <span className="mx-0.5 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-amber-600 px-1.5 text-xs font-bold text-white">
                  1
                </span>{' '}
                as a historical document{'\u00A0\u00A0'}
                <span className="mx-0.5 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-amber-600 px-1.5 text-xs font-bold text-white">
                  2
                </span>{' '}
                as guidelines for efficient working of modern freight terminals, described at the end of this chapter.
              </span>
            </li>
          </ul>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-indigo-700">Kinds of Yards</h2>
          <p className="mt-3 text-[15px] leading-7">{kindsIntro}</p>
          <ul className="mt-4 space-y-2">
            {kinds.map(([mark, text]) => (
              <li
                key={mark}
                className="flex gap-3 rounded-xl border border-indigo-100 bg-indigo-50/70 px-3 py-2.5"
              >
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-indigo-600 px-2 text-xs font-bold text-white">
                  {mark}
                </span>
                <span className="text-[15px] leading-7">{text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-teal-700">Flat Yard</h2>
          <p className="mt-3 text-[15px] leading-7">
            Flat Yards are generally laid on flat or level land where shunting operations are carried out with the
            help of engine by push and pull method. Such Yard is economical in space but slow in working and wasteful
            in shunting engine hours.
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-violet-700">Hump Yard</h2>
          <div className="mt-3 space-y-3 text-[15px] leading-7">
            <p>
              Hump Yards are constructed by providing gradients between reception and the sorting and despatch lines
              and the grids.
            </p>
            <p>The gradients are created by constructing an artificial hump suitable for the purpose.</p>
            <p>
              The gradient of the hump is constructed in such a manner that the wagons roll down of their own to
              specified sorting lines from the summit (apex) of the hump after having been pushed up by the shunting
              engine.
            </p>
            <p>
              The load is pushed up by engine towards the hump from one side of the hump so that the uncoupled portion
              of the load rolls away towards another side of the hump in sorting/despatch line.
            </p>
            <p>There are generally two humps: one for &apos;Down&apos; and one for &apos;Up&apos; Yard.</p>
            <p>These Yards are economical in shunting engine hours as compared to flat Yards.</p>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-rose-700">Gravity Yard</h2>
          <div className="mt-3 space-y-3 text-[15px] leading-7">
            <p>
              Gravity Yards are constructed where the natural contour of land permits a suitable falling gradient
              stretched over a sufficient length.
            </p>
            <p>
              The falling gradient makes it possible to use the Yard to the fullest extent in marshalling
              wagons/trains, thus minimising the use of engine power.
            </p>
            <p>
              Therefore, gravity Yards are more economical than flat Yards, but the layout depends on the availability
              of plenty of land with the required topography, which is seldom possible
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
