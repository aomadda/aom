import Link from 'next/link'

export const metadata = {
  title: 'BLOCK INSTRUMENTS | AOM Adda',
}

const colors = [
  'bg-rose-600',
  'bg-sky-600',
  'bg-emerald-600',
  'bg-amber-600',
  'bg-violet-600',
  'bg-cyan-700',
  'bg-indigo-600',
  'bg-orange-600',
  'bg-teal-700',
  'bg-fuchsia-700',
]

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${color}`}
    >
      {mark}
    </span>
  )
}

const points = [
  "Block Instrument is an appliance which shall be kept in the SM‘s office at every block station.",
  'It is used in the absolute block system to grant or to take line clear.',
  'It ensures that no train is dispatched into an occupied block section.',
  'It works like a visual reminder to the SM to ensure the presence of a train in the block section.',
  'At present on this railway, token and tokenless block instruments are in use.',
  'On single line, token and tokenless block instruments are in use, but on double line only tokenless instrument is in use.',
  "On double line, ‗SGE‘ (Siemens General Electric), SSBPAC (D) and UFSBI block instruments are in use.",
  "On single line, tokenless ‗DAIDO‘ handle type, ‗KYOSAN‘ push button UFSBI, SSBPAC and ‗PODANUR‘ push button type instruments are available.",
  'Dispatch signals like Advanced starter/starter/IB, will be interlocked with the block instrument.',
  'When the block instrument is defective, signals will not obey which are interlocked with the block instrument.',
  'When the block instrument or the signals interlocked with the block instrument are defective, the authority to proceed given to the driver shall be PLCT (Paper Line Clear Ticket).',
  "The ‗ON‘ position of the FSS and LSS proves in the block instrument. ‗SNR‘ (Signal Normal Relay) indication is provided in the Podanur push button type and Daido handle type block instruments.",
  'In UFSBI/SSBPAC SNK/SNOEK.',
]

const testingSignal = [
  "The ‗Testing‘ signal shall be used for the purpose of testing the block instruments.",
  'Authorised persons to test the block instrument are SI and ESM.',
  'The instruments and apparatus connected with them may only be tested.',
  'Whenever no authorised person is present at one end, he may request the Station Master to test the block instrument on his behalf.',
  "The block instrument and apparatus connected with them shall be tested only when the block instrument is displaying ‗Line closed‘ condition.",
  "Assuming that the SI/ESM is at ‗X‘, he shall first exchange testing signals (16) with ‗Y‘ (Station Master).",
  "The SI/ESM shall obtain line clear and shall take ‗OFF‘ the Last Stop Signal at ‗X‘.",
  "The SI/ESM shall then cancel ‗Line clear‘ and again attempt to take ‗OFF‘ Last Stop Signal at ‗X‘ to see that it cannot be taken ‗OFF‘.",
  "This operation shall be repeated in the reverse direction, the Station Master at ‗Y‘ commencing with the ‗Testing‘ signal.",
  'Whenever the SI/ESM opens the instrument or for maintenance work or when fixing a new instrument, he shall test the block instrument.',
  "After the ‗Testing signals‘ are exchanged, the Station Master shall ensure that the block instrument and other appliances are restored to normal and locked and sealed, whenever required.",
  'Entries in red ink shall be made in the Train Signal Register immediately below the entries for last train and signed by both the SI/ESM and the Station Master.',
  "The time given shall be the time when the ‗Testing‘ signals were completed.",
]

const ssbpacUfsbi: { text: string; subs?: string[] }[] = [
  {
    text: 'It is a non-co-operative, user-friendly push button type Block Instrument capable of providing the last vehicle detection in both single- & double-line sections.',
  },
  {
    text: 'The block section is provided with Block Proven Axle Counters (BPAC) to verify the occupation or clearance of block section and indicated on Block Panel.',
  },
  {
    text: 'Train entry/exit buzzer to/from block section is provided at both stations and to be acknowledged.',
  },
  {
    text: 'When SNK is lit, it indicates LSS, FSS, controls are normal and TCF indication is not available at station.',
  },
  {
    text: 'When SNOEK is lit, it indicates LSS, FSS, controls are normal and TCF indication is not available at station on other end of block section.',
  },
  {
    text: 'For cancellation of line clear:',
    subs: [
      'Despatching end SM gives cooperation by pressing cancel co-op button.',
      'Receiving end SM shall press Cancel and Bell code buttons simultaneously after observing co-op button indication.',
      'Counter registers next higher number at the receiving end station where block instrument is in TCF position.',
    ],
  },
  {
    text: 'Block Instrument automatically goes to Line closed position without any operation, after complete arrival of train at the receiving station.',
  },
  {
    text: 'Due to any reason if any vehicle enters block section, section buzzer starts along with line occupied and to be acknowledged by both.',
  },
]

const comparisonRows = [
  [
    'Type of block instrument are Single Line: Podanur & Daido, Double Line: SGE',
    'Type of block instrument are UFSBI & SSBPAC',
  ],
  [
    'These block instruments specifically work on single/double/non-electrified/electrified sections',
    'These block instruments can work either in single/double/electrified/non-electrified areas',
  ],
  [
    'Provision of axle counters for detecting vehicles in block section is not compulsory',
    'Provision of axle counters for detecting vehicles in block section is compulsory',
  ],
  [
    'Block instruments work based on the relays',
    'Block instruments work based on the axle counters and SSI',
  ],
  [
    'Track circuits FVT & LVT are provided after LSS & FSS for detecting the entry and exit of the block section',
    'Axle counters are provided for detecting the entry and exit of the block section',
  ],
  [
    'Block instruments can be operated to line closed position even when portion of the train is left in the block section',
    'Block instruments will be operated to line closed position only after arrival of the complete train',
  ],
  [
    'SM of either station has to operate for bringing block instrument to Line close position',
    'Block instruments automatically indicate line close position on arrival of the complete train',
  ],
  [
    'Buzzers are available at either stations for informing train entering or clearing the block section',
    'Buzzers are available at both stations for informing train entering or clearing the block section',
  ],
  [
    'Cancellation of Line clear counters increments at the station where line clear is granted in case of single line',
    'Cancellation of Line clear counters increments at the station where line clear is obtained',
  ],
  [
    'FVT/LVT relays activate only when LSS/FSS signals are taken off',
    'Occupation of block section is indicated irrespective of signals being taken off',
  ],
  [
    'On single line when FSS fails, its knob to be placed in reverse position in order to receive Train arrival buzzer and avoid failure of block instrument',
    'On single line when FSS fails, its knob need not be kept in reverse position in order to receive Train arrival buzzer and avoid failure of block instrument',
  ],
]

const subMarks = ['a', 'b', 'c']

export default function BlockInstrumentsPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/block-working-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Block Working Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">BLOCK INSTRUMENTS</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <ol className="space-y-3">
            {points.map((text, index) => (
              <li key={text} className="flex items-start gap-2">
                <Badge mark={String(index + 1)} color={colors[index % colors.length]} />
                <p className="text-[15px] leading-7">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-sky-800">
            Testing Signal (Testing Block Instrument by S&T Staff)
          </h2>
          <ol className="mt-3 space-y-3">
            {testingSignal.map((text, index) => (
              <li key={text} className="flex items-start gap-2">
                <Badge mark={String(index + 1)} color={colors[(index + 1) % colors.length]} />
                <p className="text-[15px] leading-7">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-emerald-800">
            Salient Features of SSBPAC (Solid State Block Proving by Axle Counter) and UFSBI (Universal Fail Safe Block
            Interface)
          </h2>
          <ol className="mt-3 space-y-3">
            {ssbpacUfsbi.map((item, index) => (
              <li key={item.text} className="flex items-start gap-2">
                <Badge mark={String(index + 1)} color={colors[(index + 2) % colors.length]} />
                <div className="min-w-0">
                  <p className="text-[15px] leading-7">{item.text}</p>
                  {item.subs ? (
                    <ol className="mt-3 space-y-3">
                      {item.subs.map((sub, subIndex) => (
                        <li key={sub} className="flex items-start gap-2">
                          <Badge mark={subMarks[subIndex]} color={colors[3]} />
                          <p className="text-[15px] leading-7">{sub}</p>
                        </li>
                      ))}
                    </ol>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-amber-800">
            Difference between Normal (Relay Based) Block Instrument and Axle Counter Based Block Instrument
          </h2>
          <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-160 border-collapse text-left">
              <thead>
                <tr className="bg-linear-to-r from-amber-600 to-orange-600 text-white">
                  <th className="px-4 py-3 text-sm font-semibold">S.No</th>
                  <th className="px-4 py-3 text-sm font-semibold">Normal (Relay Based) Block Instrument</th>
                  <th className="px-4 py-3 text-sm font-semibold">Axle Counter Based Block Instrument</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map(([relay, axle], index) => (
                  <tr key={relay} className="border-t border-slate-200">
                    <td className="px-4 py-3 align-top">
                      <Badge mark={String(index + 1)} color={colors[7]} />
                    </td>
                    <td className="px-4 py-3 text-[15px] leading-7">{relay}</td>
                    <td className="px-4 py-3 text-[15px] leading-7">{axle}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}
