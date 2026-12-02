import Link from 'next/link'

export const metadata = {
  title: 'OVERHEAD EQUIPMENT | AOM Adda',
}

const heading = 'OVERHEAD EQUIPMENT'

const catenaryTitle = 'Catenary and Contact Wires'

const catenaryLead = 'The overhead equipment above the tracks comprises of the following: -'

const catenaryWires = [
  {
    mark: 'a',
    text: 'A stranded cadmium copper wire of about 65 mm\u00B2 section or stranded aluminium alloy wire of about 116 mm\u00B2 section for catenary.',
  },
  {
    mark: 'b',
    text: 'A grooved hard drawn copper contact wire of 107 mm\u00B2 cross-section (when new) supported from the catenary by means of droppers of 5 mm diameter spaced not more than 9 m apart.',
  },
]

const catenarySection =
  'The catenary and contact wire together have an equivalent copper section of 157 mm\u00B2. The current normally permissible on a single track is 600 A approximately, because of equivalent cross-sectional area of OHE. This current limit is based on the temperature limit of 85\u00B0C in contact wire. Certain sections in Waltair-Kirandul section have the catenary and contact wires together having an equivalent copper section of 200 mm\u00B2.'

const tramway =
  'For loop lines, sidings, yards and spur lines excluding the main running lines and first loop or lines taking off from main running line, tramway type OHE having only grooved hard drawn copper contact wire of 107 mm\u00B2 section is provided.'

const heightTitle = 'Height of Contact Wire'

const height =
  'The normal height of contact wire for regulated OHE is 5.60 m (with 10 cm pre-sag for 72 m span) above rail level. For unregulated OHE in areas with a temperature range of 4\u00B0C to 65\u00B0 C, this figure is 5.75 m and in areas with a temperature range of 15 \u00B0C to 65 \u00B0C, it is 5.65 m. In certain cases, such as under over-line structures, the height may be as low as 4.65 m on BG and 4.02 m on MG. For passing oversize consignments on such lines, special precautions have to be taken.'

const spanTitle = 'Span of Supporting Mast/Structures'

const span =
  'The span normally used for supporting the OHE from masts/structure using the cantilever type bracket assembly varies from maximum 72 m on straight track to 27 m on curved track, the spans depending upon the degree of curvature. The catenary system is normally supported on straight tracks at maximum intervals of 72 m (63 m on MG) by cantilever type arms fixed to galvanized broad flange or I section steel masts or fabricated steel structures. On curves the catenary is supported at closer intervals, the spans adopted depending upon the degree of curvature.'

const staggerTitle = 'Stagger'

const stagger =
  'The contact wire is staggered so that as the pantograph glides along, the contact wire sweeps across the current collecting strips of the pantograph upto a distance of 200 mm on either side of the centre line on straight runs and 300 mm on one side on curves. This ensures a uniform wear of the current collecting strips of the pantographs.'

const overlapsTitle = 'Overlaps'

const overlaps = [
  'The OHE conductors are terminated at intervals of about 1.5 km with an overlap generally as shown in Fig. 2.02, the conductor height being so adjusted that the pantograph glides from one conductor to the other smoothly.',
  'There are two types of overlap spans as under:-',
]

const overlapTypes = [
  {
    mark: 'a',
    text: 'Uninsulated overlap spans where the distance of separation between two contact wires is 200 mm and the two conductors are permanently connected together electrically by suitable jumpers.',
  },
  {
    mark: 'b',
    text: 'Insulated overlaps, where the two OHE systems are kept apart at a distance of 500 mm. Normally the electrical discontinuity at insulated overlaps is bridged by interrupters or isolator except at neutral sections.',
  },
]

const regulatedTitle = 'Regulated and Unregulated OHE'

const regulated =
  "OHE with automatic tensioning called 'regulated OHE' is generally provided for all main lines, but for large isolated yard and unimportant lines, automatic tensioning is dispensed with in the interest of economy and only unregulated OHE is used."

const insulatorTitle = 'Section Insulator Assembly'

const insulators = [
  'Section insulators are provided to insulate the OHE of one elementary section from the OHE of the adjacent elementary section such as at cross-overs. When the pantograph of a locomotive passes from one track to another along a cross-over/turnout, current collection changes from one OHE to other and therefore the runners of the section insulators overlap with contact wire so that there is no arcing.',
  'On double line sections with runners trailing, the section insulator assembly using porcelain insulators are fit for speeds upto 120 km/h provided it is installed between the first one-tenth and one - third of the span. In case the runners of the section insulator assembly are in the facing direction or it is not installed within the first one third of the span, the speed should be restricted to 80 km/h.',
]

export default function OverHeadEquipmentPage() {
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
          <h2 className="text-lg font-bold leading-7 text-sky-800">{catenaryTitle}</h2>
          <div className="mt-4 flex gap-3">
            <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-xs font-bold text-white">
              1
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-7">{catenaryLead}</p>
              <ol className="mt-3 space-y-3">
                {catenaryWires.map((item) => (
                  <li key={item.mark} className="flex gap-3">
                    <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                      {item.mark}
                    </span>
                    <p className="text-[15px] leading-7">{item.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="mt-4 flex gap-3">
            <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-xs font-bold text-white">
              2
            </span>
            <p className="text-[15px] leading-7">{catenarySection}</p>
          </div>
          <div className="mt-4 flex gap-3">
            <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-sky-600 text-xs font-bold text-white">
              3
            </span>
            <p className="text-[15px] leading-7">{tramway}</p>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-teal-800">{heightTitle}</h2>
          <p className="mt-3 text-[15px] leading-7">{height}</p>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-amber-800">{spanTitle}</h2>
          <p className="mt-3 text-[15px] leading-7">{span}</p>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-violet-800">{staggerTitle}</h2>
          <p className="mt-3 text-[15px] leading-7">{stagger}</p>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-rose-800">{overlapsTitle}</h2>
          {overlaps.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-[15px] leading-7">
              {paragraph}
            </p>
          ))}
          <ol className="mt-4 space-y-3">
            {overlapTypes.map((item) => (
              <li key={item.mark} className="flex gap-3">
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-rose-600 text-xs font-bold text-white">
                  {item.mark}
                </span>
                <p className="text-[15px] leading-7">{item.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-fuchsia-800">{regulatedTitle}</h2>
          <p className="mt-3 text-[15px] leading-7">{regulated}</p>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-cyan-800">{insulatorTitle}</h2>
          {insulators.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-[15px] leading-7">
              {paragraph}
            </p>
          ))}
        </section>
      </div>
    </div>
  )
}
