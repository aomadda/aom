import Link from 'next/link'

export const metadata = {
  title: 'GENERAL DESCRIPTION OF ELECTRIC ROLLING STOCK | AOM Adda',
}

const heading = 'GENERAL DESCRIPTION OF ELECTRIC ROLLING STOCK'

const classTitle = 'Classification of Electric Rolling Stock'

const classIntro = [
  'Locomotives and Multiple Unit stocks are classified by means of a three/four letter code followed by a number to indicate the individual class and a series of the same.',
  'The code letters used for AC locos and EMUs are given below:',
  "The first letter denotes the Gauge: 'W' for BG and 'Y' for MG.",
  "The second (middle) letters 'A' denotes the system of power supply for which it is suitable - A for AC & C for DC, CA for DC & AC.",
  'The third letter for locos indicates the class of service -',
]

const serviceLetters = [
  { mark: 'M', text: "'M' for mixed traffic locos suitable for both passenger and freight services," },
  { mark: 'G', text: "'G' for Freight (Goods) service locos," },
  { mark: 'P', text: "'P' for Passenger services locos, and" },
  { mark: 'S', text: "'S' for Shunting locos." },
]

const multipleUnit = "Multiple Unit Stock is denoted by the letter 'U'."

const classesLead = 'The various classes of ac locos and EMUs at present in service on Indian Railway are as under:-'

const classes = [
  { mark: 'a', text: 'AC Locos\u2014 WAG1, WAG2. WAG3, WAG4, WAG5, WAG6, WAG7, WAG9WAG9M' },
  { mark: 'b', text: 'WAP1, WAP2, WAP3, WAM1, WAM2, WAM3, WAM4, WAP4, WAP 5, YAM1' },
  { mark: 'c', text: 'AC/DC Locos\u2014 WCAM1,' },
  { mark: 'd', text: 'AC EMUs\u2014 WAU1, WAU2, WAU3, WAU4, YAU.' },
]

const eastern =
  'In addition two types of BG DC EMUs converted for AC working are in use on the Eastern Railway.'

const equipmentTitle = 'Important Equipment of Electric Loco/EMU'

const pantographTitle = 'Pantograph'

const pantograph = [
  'For collecting power from 25 kV ac contact wire pantographs are mounted on the roof of the traction vehicles. AM 12 pantograph of Faively design has been adopted by Indian Railways for 25 kV ac electric locomotives and EMUs. These pantographs are provided with steel strips for current collection. The raising and lowering of the pantograph is by means of a pneumatically operated servo motor. This pantograph is a single pan design having two o-springs mounted on it. For keeping the pantograph in the lowered condition, main springs have been used. The suspension of pan is on plungers.',
  'This pantograph is suitable for operation upto 140 km/h. For increasing the speed potential, improved pantograph with lower dynamic mass and independent pan heads have been used. Further, in order to improve the life of the contact wire, use of carbon strips has also been tried. Use of carbon strips for current collection has already been adopted in European countries.',
  'Use of carbon strips necessitates change in the design of the pantograph; the pan head which is more or less rigid in case of steel strip pantograph needs to be made more flexible in the vertical, horizontal and transverse movement for carbon strip pantographs. This is achieved by improved suspension of the pan head. The speed potential of such a pantograph is of the order of 250 km/h.',
]

const breakerTitle = 'Circuit Breaker'

const breakers = ['-- Air Blast Circuit breaker', '-- Vacuum Circuit breaker']

const breakerNotes = [
  'These breakers are designed for isolation of power to the traction vehicle in the event of faults. Vacuum Circuit Breakers were introduced on electric locomotives on Indian Rlys. in the year 1985.',
  'The VCB is a simplified design with fewer number of parts (260 Nos.), have a simplified control block and self - contained interrupting medium that is vacuum. Due to these features, the life of the main contact achievable is as high as 1 lakh electrical operations as against 20,000 operations for air blast circuit breakers. As a result, the periodicity of replacement of main contact is second POH for VCB and IOH for Air Blast Circuit Breakers. Besides, these factors, VCB also offers the advantages of reduced size, reduced weight and reduced maintenance cost as compared to these for air blast circuit breakers. The total trip-time for VCB is less than 60 milli-seconds while the same is of the order of 100 milli-seconds for air blast circuit breakers. The air blast circuit breaker is only capable of breaking the fault current with breaking capacity of 250 MVA. The VCB, besides having breaking capacity is also designed for making capacity of the same rating, i.e. 250 MVA and can handle the same level of fault current during closing also.',
]

const transformerTitle = 'Transformer'

const transformer = [
  'Power to the traction vehicles is available at 25 kV ac single phase from the contact wire. In order to step down the voltage as well as to control the same for feeding to the traction motors, the traction power transformers are provided on the traction vehicles.',
  'These transformers generally have a primary winding, a regulating winding, traction secondary windings and auxiliary windings. The regulating winding is designed for choosing appropriate voltage for the traction motors. The auxiliary winding is required for feeding the auxiliary motors on the locomotive.',
  'In order to increase the h.p. of the locomotives, the traction transformers have been uprated from time to time keeping the overall dimensions unchanged on account of space constraint. The upratings have been achieved by using increased copper section of the conductor used, improved insulation scheme and in certain cases adoption of aluminium foil wound construction for minimizing the losses. With the introduction of thyristorised converters, the design of the traction transformer has undergone simplification with the deletion of regulating winding. The transformer for thyristorised converter becomes a two limb construction and traction secondary winding split into 4 windings for two step sequence control.',
  'The traction transformer necessarily has to have forced oil circulation and forced air cooling. For this purpose oil pump, oil cooler and blower form an integral part of the traction transformer.',
]

const tapTitle = 'Tap Changer'

const tap =
  'Tap changer is provided on 25 kV (HT) regulating winding of locomotive transformer for controlling the voltage input to main transformer.'

const motorTitle = 'Traction Motor'

const motor =
  'In case of traction motor great emphasis is being given on improving power to weight ratio, keeping in view the limited space available on locomotive for mounting the same. There is continuous effort to improve the performance of traction motor by making them lighter/compact, at the same time more reliable. Indian Railways have been adopting the latest technology available for design and manufacture of traction motor. Over a period of years the traction motors have become now 2.5 times lighter specially for EMU application.'

const arnoTitle = 'Arno Converter'

const arno =
  'Arno Converter is a special duty machine for conversion of single phase in-coming supply into 3 phase out- put supply. 3 phase supply is essentially required on most of the electrical locomotives for driving certain auxiliary equipment like blowers and compressors. The function of Amo Converter is to supply 3 phase power required for these auxiliaries.'

function Letters({
  items,
  badge,
}: {
  items: { mark: string; text: string }[]
  badge: string
}) {
  return (
    <ol className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item.mark} className="flex gap-3">
          <span
            className={`flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${badge}`}
          >
            {item.mark}
          </span>
          <p className="text-[15px] leading-7">{item.text}</p>
        </li>
      ))}
    </ol>
  )
}

export default function ElectricRollingStockPage() {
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
          <h2 className="text-lg font-bold leading-7 text-sky-800">{classTitle}</h2>
          {classIntro.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-[15px] leading-7">
              {paragraph}
            </p>
          ))}
          <Letters items={serviceLetters} badge="bg-sky-600" />
          <p className="mt-4 text-[15px] leading-7">{multipleUnit}</p>
          <p className="mt-3 text-[15px] leading-7">{classesLead}</p>
          <Letters items={classes} badge="bg-emerald-600" />
          <p className="mt-4 text-[15px] leading-7">{eastern}</p>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-indigo-800">{equipmentTitle}</h2>

          <h3 className="mt-5 text-[16px] font-bold leading-7 text-teal-800">{pantographTitle}</h3>
          {pantograph.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-[15px] leading-7">
              {paragraph}
            </p>
          ))}

          <div className="mt-6 flex gap-3">
            <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-amber-600 text-xs font-bold text-white">
              2
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-[16px] font-bold leading-7 text-amber-800">{breakerTitle}</h3>
              <ul className="mt-3 space-y-2">
                {breakers.map((item) => (
                  <li key={item} className="text-[15px] leading-7">
                    {item}
                  </li>
                ))}
              </ul>
              {breakerNotes.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-[15px] leading-7">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-rose-600 text-xs font-bold text-white">
              3
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-[16px] font-bold leading-7 text-rose-800">{transformerTitle}</h3>
              {transformer.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-[15px] leading-7">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <h3 className="mt-6 text-[16px] font-bold leading-7 text-violet-800">{tapTitle}</h3>
          <p className="mt-3 text-[15px] leading-7">{tap}</p>

          <h3 className="mt-6 text-[16px] font-bold leading-7 text-fuchsia-800">{motorTitle}</h3>
          <p className="mt-3 text-[15px] leading-7">{motor}</p>

          <h3 className="mt-6 text-[16px] font-bold leading-7 text-cyan-800">{arnoTitle}</h3>
          <p className="mt-3 text-[15px] leading-7">{arno}</p>
        </section>
      </div>
    </div>
  )
}
