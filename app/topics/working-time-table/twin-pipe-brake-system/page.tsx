import Link from 'next/link'

export const metadata = {
  title: 'Twin Pipe Brake System | AOM Adda',
}

const colors = ['bg-teal-700', 'bg-sky-700', 'bg-emerald-700', 'bg-amber-600', 'bg-violet-700', 'bg-rose-600']

type Node = { mark?: string; title?: string; text?: string; items?: Node[] }

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${color}`}
    >
      {mark}
    </span>
  )
}

function Steps({ items, depth = 0 }: { items: Node[]; depth?: number }) {
  return (
    <ol className={depth === 0 ? 'space-y-4' : 'mt-3 space-y-3'}>
      {items.map((item, index) => (
        <li key={`${item.mark ?? 'line'}-${index}`} className="flex items-start gap-3">
          {item.mark ? <Badge mark={item.mark} color={colors[(depth + index) % colors.length]} /> : null}
          <div className="min-w-0">
            {item.title ? <p className="text-[15px] font-semibold leading-7 text-slate-900">{item.title}</p> : null}
            {item.text ? <p className={item.title ? 'mt-1 text-[15px] leading-7' : 'text-[15px] leading-7'}>{item.text}</p> : null}
            {item.items ? <Steps items={item.items} depth={depth + 1} /> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

const references: Node[] = [
  { mark: '1', text: 'Railway Board Lr No. 2010/M(N)/60/10 Pt.II dt: 25.08.15' },
  { mark: '2', text: "RDSO's letter No. MW/APB/TPM dt: 29.07.15." },
]

const procedure: Node[] = [
  { mark: '1', text: 'The following to be stamped on the BPC of twin pipe rakes at the time of issuance of BPC by TXR duly endorsing FP pressure of locomotive and brake van.' },
  { mark: '2', text: `An item should be added to the list of items to be checked during GDR checks circulated vide Railway Board's letter No. 2005/M(N)/95/1/13 dated 08.02.06 as follows: " the rake should be cleared with twin pipe brake system if BPC has endorsement as twin pipe, subject to a compatible loco being attached to the train.` },
  { mark: '3', text: 'Whenever the rake is maintained by TXR as a twin pipe rake, the Pool ID of the rake in FOIS shall be entered with a suffix of "TP" so that the users of FOIS are aware that the rake is twin pipe. The suffix of "TP" shall be entered into FOIS based on a certificate issued by TXR.' },
  { mark: '4', text: 'The field operating staff may be directed to ensure that the twin pipe rakes should work on twin pipe brake system and the FP hoses should be reconnected, if they were disconnected for loading/ unloading.' },
  { mark: '5', text: 'In case of defective/deficient feed pipe noticed during GDR they should replace using spare feed pipe available in the loco. In case this does not solve the problem, assistance of TXR staff should be sought at the first available opportunity to connect the rake to twin pipe and an endorsement should be made on the BPC to that effect.' },
  { mark: '6', text: 'Frequent counselling of Guards and Driver in the crew lobby and on foot plate to be done by LI, TI and other officials advising them to clear such rakes as twin pipe to improve the running. These instructions to be passed to LPs, ALPs, and Guards through shed order book maintained in the crew lobbies.' },
  { mark: '7', text: 'All cases, wherein twin pipe rakes have to be operated in single pipe shall be flagged on FOIS by control based on message conveyed by train crew. The report should be perused by operating and mechanical officers in the Divisional and Zonal Headquarters for taking suitable corrective action.' },
  { mark: '8', text: 'Frequent surprise checks should be carried out by Traffic, Mechanical and Electrical department supervisors and officials and the Flying Squads of IRCA so as to ensure that the twin pipe brake rakes are actually working on twin pipe in the field.' },
  { mark: '9', text: 'The FP gauge along with the adopter shall be provided to the Guards as a personal store by operating department.' },
  { mark: '10', text: 'Locos having twin pipe air brake system in operational condition should be provided for working the twin pipe rakes.' },
  {
    mark: '11',
    text: 'Non-availability of twin pipe Brake Van: As far as possible, the Brake Vans having the provision of twin pipe air brake system should be provided for working the twin pipe rakes. However, in case of non-availability of twin pipe BVs, the train should work with twin pipe brake system up to the last wagon ahead of the BV and the BV may be with single pipe brake system. Such rakes shall be treated as twin pipe rakes for the purpose of entry of Pool ID in FOIS. However, it shall be ensured that the Feed Pipe (F.P) hose couplings are connected to form a continuous air passage from locomotive to last wagon ahead of the single pipe BV. The following point shall be ensured at the originating station / C&W examination point:',
    items: [
      { mark: 'i', text: 'Suitable arrangement shall be used by SSE/C&W for checking of Feed Pipe Pressure at the tail end of the last wagon (before single pipe BV) and to ensure that the FP Pressure is not less than 5.8 kg/cm2.' },
      { mark: 'ii', text: 'After checking of Feed Pipe Pressure, it is to be ensured that the cut-off-angle cock of Feed Pipe of last wagon is in closed condition.' },
      { mark: 'iii', text: 'Other general guidelines for operation and examination of twin pipe air brake system of complete train as per Amendment No.3 of January 2010 of G-97 are to be followed.' },
    ],
  },
]

const postChecks: Node[] = [
  { mark: '1', text: 'All CBCs and Air Hoses are properly coupled and looked.' },
  { mark: '2', text: 'All the angle cocks are in open condition.' },
  { mark: '3', text: 'The last Angle cock in closed condition.' },
  { mark: '4', text: 'Empty / Load device handle is in proper condition.' },
  { mark: '5', text: 'There are no loose fittings / hanging parts like springs, Push pull rod, Brake Beam, Safety Brackets, Brake blocks etc., which may endanger safe running of the train.' },
  { mark: '6', text: 'Hand brakes are released.' },
  { mark: '7', text: 'Doors of wagons are closed and looked / secured.' },
  { mark: '8', text: 'Check continuity of the air pressure / vacuum before starting.' },
  { mark: '9', text: 'The rake should be cleared with twin pipe brake system if BPC has endorsement as twin pipe, subject to a compatible loco being attached to the train.' },
]

export default function TwinPipeBrakeSystem() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/working-time-table" className="text-sm font-semibold text-teal-700 hover:text-teal-800">
          Working Time Table
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-teal-600 via-cyan-600 to-emerald-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Twin Pipe Brake System</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-[15px] font-semibold leading-7 text-slate-900">Ref:</p>
          <Steps items={references} />

          <p className="mt-5 text-[15px] leading-7">
            Working of freight trains on twin pipe brake system improves the operational efficiency and the average speed of freight trains, as the brake releasing time is lesser. Data reveals that twin pipe brake system also results in a reduction in train parting cases.
          </p>
          <p className="mt-3 text-[15px] leading-7">
            However, a large number of twin pipe rakes are returned with single pipe working, the main reason for which are non-coupling of feed pipe (FP) hoses at loading / unloading points, non-availability of brake vans and locomotives with twin pipe. In view of above JPO is issued in order to provide instructions and guidance to facilitate twin pipe working to concerned staff.
          </p>

          <h2 className="mt-6 text-lg font-bold leading-7 text-slate-900">Procedure Points</h2>
          <Steps items={procedure} />

          <h2 className="mt-6 text-lg font-bold leading-7 text-slate-900">Revised Post loading / Post tippling checks by the Guard and the Driver</h2>
          <p className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">Items to be checked by Guard and Driver:</p>
          <p className="mt-1 text-[15px] leading-7">Post loading /Post tippling and rakes clearing from Non train examination point</p>
          <Steps items={postChecks} />
        </section>
      </div>
    </div>
  )
}
