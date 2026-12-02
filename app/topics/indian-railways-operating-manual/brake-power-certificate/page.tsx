import Link from 'next/link'

export const metadata = {
  title: 'BRAKE POWER CERTIFICATE | AOM Adda',
}

const heading = 'BRAKE POWER CERTIFICATE'

const markColors = ['bg-sky-600', 'bg-emerald-600', 'bg-amber-600', 'bg-violet-600', 'bg-rose-600', 'bg-cyan-700']

type Step = { mark: string; text: string }

type Block = { label: string; steps: Step[] }

type Row = {
  no: string
  badge: string
  type: string[]
  validity: string[]
  origin: string[]
  enroute: string
  blocks: Block[]
}

const rows: Row[] = [
  {
    no: '1',
    badge: 'bg-sky-600',
    type: ['Ordinary End to End Rakes', 'Vacuum brake rake, Air brake rake other than Premium'],
    validity: ['Examination-Loading-Unloading-Examination, ie., one time loading'],
    origin: ['85- Vacuum brake stock', '90- Air brake stock'],
    enroute: '75',
    blocks: [
      {
        label: 'The BPC will become invalid, if \u2013',
        steps: [
          { mark: 'i', text: 'No destination mentioned on the BPC of Loaded train' },
          { mark: 'ii', text: 'Empty rake does not reach loading point within 04 days (for Vacuum brake stock)' },
          { mark: 'iii', text: 'Train composition is changed by 10FWUs or Four 8 wheeled wagons or more' },
          { mark: 'iv', text: 'Train is stabled more than 24 hours in examination yard.' },
        ],
      },
    ],
  },
  {
    no: '2',
    badge: 'bg-emerald-600',
    type: ['Premium Air brake Rakes', 'VOXN, BCN, BRN, BOBRN, etc.'],
    validity: [
      '12 days for multiple loading, i.e., loading to be done within 12 days +3 days grace period in loaded condition.',
    ],
    origin: ['Minimum 95'],
    enroute: 'Not mentioned',
    blocks: [
      {
        label: 'The BPC will become invalid, if \u2013',
        steps: [
          { mark: 'i', text: 'Rake integrity is disturbed by more than Four 8 \u2013 wheeled wagons' },
          { mark: 'ii', text: 'Train is stabled more than 24 hours in examination yard' },
        ],
      },
      {
        label: 'Instructions for Premium End to End rakes:',
        steps: [
          {
            mark: 'i',
            text: 'After lapse of 12 days, rake to be offered for examination at the first nominated intensive examination point in the direction of movement.',
          },
          {
            mark: 'ii',
            text: 'After lapse of 15 days, rake either empty or loaded shall be offered for examination at the first exam point in the direction of movement',
          },
          { mark: 'iii', text: 'Premium BPC shall be issued from the nominated "A" category depot.' },
          {
            mark: 'iv',
            text: 'Normal End to End BPC shall be issued if the rake is not offered for examination in empty condition or at nominated "A" category exam point.',
          },
          { mark: 'v', text: 'After each loading/unloading, the rake shall be subjected to GDR check' },
        ],
      },
    ],
  },
  {
    no: '3',
    badge: 'bg-violet-600',
    type: ['Close circuit rakes only Air brake stock'],
    validity: [
      'Premium CC rake \u2013 7500 kms/35 days whichever is earlier Or 6000 kms/30 days\' whichever is earlier',
      '(Some railways have CC rakes of 6000 kms/30 days whichever is earlier. C..Rly. does not have such rakes)',
    ],
    origin: ['100'],
    enroute: '90',
    blocks: [
      {
        label: 'The BPC will become invalid, if \u2013',
        steps: [
          { mark: 'i', text: 'Rake is not running in nominated circuit.' },
          { mark: 'ii', text: 'Rake is stabled more than 4 hrs at examination station.' },
          { mark: 'iii', text: 'Rake has completed either stipulated Kms or days' },
          {
            mark: 'iv',
            text: 'More than 4 wagons are replaed between two Periodical Maintenance Examination ie., PME',
          },
        ],
      },
      {
        label: 'Instructions for Premium CC rakes:',
        steps: [
          { mark: 'i', text: 'Rake shall be offered at its Nominated "A" category base depot' },
          { mark: 'ii', text: 'Rake shall be formed off POH/ROH wagons only' },
          { mark: 'iii', text: 'After each loading/unloading, the rake shall be subjected to GDR check' },
          { mark: 'iv', text: 'BPC shall be revalidated by C&W staff wherever TXR staff is provided' },
          { mark: 'v', text: 'Wagons to be attached shall be good examined wagons.' },
        ],
      },
    ],
  },
  {
    no: '4',
    badge: 'bg-amber-600',
    type: ['Container rakes', 'BLCA+BLCB'],
    validity: [
      '6000 kms/0 days',
      'Circuits \u2013 TKD \u2013 JNPTDADRI/TKDJNPT/TKD/AQ depot run on free circuit basis',
    ],
    origin: ['100'],
    enroute: '90',
    blocks: [
      {
        label: 'The BPC will become invalid, if \u2013',
        steps: [
          { mark: 'j', text: 'Rake has completed either Stipulated Kms or days.' },
          { mark: 'ii', text: 'Rake is not running in nominated circuit' },
        ],
      },
      {
        label: 'Instructions for Container rakes:',
        steps: [
          { mark: 'iii', text: 'Rake integrity is to be maintained' },
          { mark: 'iv', text: 'Revalidation of BPC by TXR staff after every unloading/loading' },
          { mark: 'v', text: 'Rake shall be formed from New wagons or Off POH/ROH wagons' },
          {
            mark: 'vi',
            text: 'Utilization of wagons in 6000 kms. Rake \u2013 New wagons up to 12 months/Off POH/ROH wagons up to 09 months.',
          },
        ],
      },
    ],
  },
]

function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol className="space-y-2">
      {steps.map((step, index) => (
        <li key={`${step.mark}-${step.text}`} className="flex items-start gap-2">
          <span
            className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${markColors[index % markColors.length]}`}
          >
            {step.mark}
          </span>
          <span className="text-[15px] leading-7">{step.text}</span>
        </li>
      ))}
    </ol>
  )
}

export default function BrakePowerCertificatePage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/topics/indian-railways-operating-manual"
          className="text-sm font-semibold text-sky-700 hover:text-sky-800"
        >
          Indian Railways Operating Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-sky-600 via-blue-600 to-indigo-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">{heading}</h1>
        </header>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-280 border-collapse text-left text-[15px] leading-7">
            <thead>
              <tr className="bg-slate-800 text-white">
                <th rowSpan={2} className="border border-slate-700 px-3 py-3 font-semibold">
                  S.No
                </th>
                <th rowSpan={2} className="border border-slate-700 px-3 py-3 font-semibold">
                  Type of train
                </th>
                <th rowSpan={2} className="border border-slate-700 px-3 py-3 font-semibold">
                  Validity
                </th>
                <th colSpan={2} className="border border-slate-700 px-3 py-3 text-center font-semibold">
                  Brake Power%
                </th>
                <th rowSpan={2} className="border border-slate-700 px-3 py-3 font-semibold">
                  Conditions for invalid BPC & Other instructions
                </th>
              </tr>
              <tr className="bg-slate-700 text-white">
                <th className="border border-slate-600 px-3 py-3 font-semibold">Originating station</th>
                <th className="border border-slate-600 px-3 py-3 font-semibold">En-route station</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={row.no} className={`align-top ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                  <td className="border border-slate-200 px-3 py-3">
                    <span
                      className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${row.badge}`}
                    >
                      {row.no}
                    </span>
                  </td>
                  <td className="min-w-52 border border-slate-200 px-3 py-3">
                    {row.type.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </td>
                  <td className="min-w-64 border border-slate-200 px-3 py-3">
                    {row.validity.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </td>
                  <td className="min-w-44 border border-slate-200 px-3 py-3">
                    {row.origin.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </td>
                  <td className="min-w-36 border border-slate-200 px-3 py-3">{row.enroute}</td>
                  <td className="min-w-md border border-slate-200 px-3 py-3">
                    {row.blocks.map((block) => (
                      <div key={block.label} className="mt-4 first:mt-0">
                        <p className="mb-2 font-semibold text-sky-800">{block.label}</p>
                        <Steps steps={block.steps} />
                      </div>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
