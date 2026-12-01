import Link from 'next/link'

export const metadata = {
  title: 'Inspection Quotas | AOM Adda',
}

const heading = 'Inspection Quotas'

const intro = [
  'The minimum number of regular, surprise, safety and night inspections will be carried out by officers and inspectors as per quota fixed from time to time. The tentative schedule of inspection is attached.',
]

const scheduleHeading =
  'Schedule of Inspections by Operating/Safety Officers and Transportation Inspectors'

const columns = [
  'Sr.DOM/DOM',
  'Area Manager/Area Officer',
  'AOM(M)',
  'Sr.DSO/DSO',
  'AOM(G)',
  'TIs',
]

const rows: { sno: string; type: string; cells: string[] }[] = [
  {
    sno: '1',
    type: 'Regular Inspection - Half yearly',
    cells: [
      '2 important stations as nominated by the DRM',
      '2 important stations as nominated by the DRM',
      '2 important stations as nominated by the DRM',
      '2 important stations as nominated by the DRM',
      '2 important stations as nominated by the DRM',
      'All stations in their jurisdiction once in three months.',
    ],
  },
  {
    sno: '2',
    type: 'Safety Inspections',
    cells: [
      '--',
      '--',
      '1 station every month',
      '4 stations every month',
      '6 stations every month',
      'All stations in their jurisdiction once in a month',
    ],
  },
  {
    sno: '3',
    type: 'Surprise Inspections',
    cells: [
      'No quota',
      'No quota',
      'Minimum 2 stations per month',
      'As often as possible (minimum 2 every month)',
      'As often as possible (minimum 3 every month)',
      'As often as possible (minimum 6 every month)',
    ],
  },
  {
    sno: '4',
    type: 'Night Inspections -- i. Level crossing ii. Station iii. Footplate on goods train',
    cells: ['1 per month', '1 per month', '1 per month', '2 per month', '2 per month', '3 per month'],
  },
  {
    sno: '5',
    type: 'Level Crossings during day time',
    cells: ['1 per month', '1 per month', '1 per month', '2 per month', '2 per month', '3 per month'],
  },
  {
    sno: '6',
    type: 'Surprise road Inspections',
    cells: ['1 per month', '1 per month', '---', '1 per month', '1 per month', '1 per month'],
  },
  {
    sno: '7',
    type: 'Individual footplate inspections',
    cells: [
      '1 section per month by both i. Mail/Express/Pass. ii. Goods train',
      '1 section per month by both i.Mail/Express/Pass. ii. Goods train',
      '1 section per month by both i. Mail/Express /Pass. ii. Goods train',
      '1 section per month by both i. Mail/Express/Pass ii. 2 Goods train',
      '1 section per month by both i. Mail/Express/Pass ii. 2 Goods train',
      '1 section per month by both i. Mail/ Express/Pass ii. 3 Goods train',
    ],
  },
  {
    sno: '8',
    type: 'Joint Footplate Inspections',
    cells: [
      '---',
      '---',
      '---',
      'One section every quarter covering the entire division once a year.- Up and Dn separately by day and night.',
      'One section once a month covering the entire division once a year.- Up and Dn separately by day and night.',
      'One section once a month covering entire jurisdiction once in six months including Up/ Dn day/night separately.',
    ],
  },
  {
    sno: '9.',
    type: 'Surprise speed checks',
    cells: ['No quota', 'No quota', 'No quota', '3 per month', '3 per month', '5 per month'],
  },
  {
    sno: '10',
    type: 'Running Rooms Regular Inspections',
    cells: [
      '1 major running room as identified by DRM-once a year (alongwith Sr.DEN and Sr.DEE',
      '1 major running room as identifi- ed by DRM-once a year (alongwith Sr.DEN and Sr.DEE',
      'All running rooms under Sr./DSOs charge of Mechanical & Electrical dept. (alongwith AEN AEE & AME',
      'All running rooms under Sr./ DSOs charge of Mechanical & Electrical dept. (alongwith Sr.DEN & Sr.DEE',
      'All running rooms under Sr./ DSOs charge once a year (alongwith with AEN and AEE',
      'Each running room under their jurisdiction once in a month.',
    ],
  },
  {
    sno: '11',
    type: 'Ambush Checks in Automatic signalling territories',
    cells: [
      '--',
      'One during day and one during night',
      'One in a month',
      'One during day and one during night in a month.',
      'One during day and one during night in a month.',
      'One during day and one during night in a month.',
    ],
  },
  {
    sno: '12',
    type: 'Running Trains Inspections',
    cells: [
      'As often as possible',
      'As often as possible',
      'As often as possible',
      'As often as possible',
      'As often as possible',
      'As often as possible',
    ],
  },
  {
    sno: '13',
    type: 'Loco Shed Inspections',
    cells: ['--', '--', '--', '1 shed every 3 months', '1 shed every 3 months', '--'],
  },
  {
    sno: '14',
    type: 'Depots Inspections',
    cells: ['--', '--', '--', '1 Depots every 3 months', '1 Depots every 2 months', '--'],
  },
  {
    sno: '15',
    type: 'Accident Relief Medical Equipment Scale –I (ARMEs)',
    cells: ['--', '--', '--', '1 Medical van every quarter.', '1 Medical van every quarter.', '--'],
  },
  {
    sno: '16',
    type: 'Accident Relief Trains-(ARTs)',
    cells: ['--', '--', '--', '1 ART every quarter', '1 ART every quarter', '--'],
  },
]

const note =
  'Note: For S.No.10, 11 and 13 – all loco sheds, C&W Depots and Medical Vans are to be covered in a year either by DSO or AOM(G). The quotas had shown indicates the minimum inspections. Inspections in respect of above items and other items should be carried out as frequently as possible.'

function RichText({ text }: { text: string }) {
  const matches = [...text.matchAll(/(^|\s)(iii|ii|i)\./g)]
  if (!matches.length) return <>{text}</>

  const lines: { mark?: string; text: string }[] = []
  const lead = text.slice(0, matches[0].index! + matches[0][1].length)
  if (lead.trim()) lines.push({ text: lead })

  matches.forEach((match, index) => {
    const start = match.index! + match[0].length
    const end = index + 1 < matches.length ? matches[index + 1].index! : text.length
    lines.push({ mark: match[2], text: text.slice(start, end) })
  })

  return (
    <span className="flex flex-col gap-1.5">
      {lines.map((line, index) =>
        line.mark ? (
          <span key={index} className="flex gap-2">
            <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-indigo-600 px-1.5 text-[10px] font-bold text-white">
              {line.mark}
            </span>
            <span>{line.text}</span>
          </span>
        ) : (
          <span key={index}>{line.text}</span>
        ),
      )}
    </span>
  )
}

export default function ScheduleAndInspectionQuotasPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-6xl">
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
          {intro.map((paragraph) => (
            <p key={paragraph} className="text-[15px] leading-7">
              {paragraph}
            </p>
          ))}
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-4 py-5 shadow-sm sm:px-5">
          <h2 className="px-1 text-lg font-bold leading-7 text-teal-800">{scheduleHeading}</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-245 border-separate border-spacing-0 text-left text-[13px] leading-6">
              <thead>
                <tr>
                  <th className="rounded-tl-xl border border-sky-700 bg-sky-700 px-3 py-3 font-semibold text-white">
                    S.No.
                  </th>
                  <th className="border border-sky-700 bg-sky-700 px-3 py-3 font-semibold text-white">
                    Type/Nature of inspections
                  </th>
                  {columns.map((column) => (
                    <th
                      key={column}
                      className="border border-sky-700 bg-sky-700 px-3 py-3 font-semibold text-white last:rounded-tr-xl"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={row.sno} className={index % 2 === 0 ? 'bg-sky-50/60' : 'bg-white'}>
                    <td className="border border-slate-200 px-3 py-3 align-top">
                      <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-sky-600 px-2 text-xs font-bold text-white">
                        {row.sno}
                      </span>
                    </td>
                    <td className="border border-slate-200 px-3 py-3 align-top font-medium">
                      <RichText text={row.type} />
                    </td>
                    {row.cells.map((cell, cellIndex) => (
                      <td key={`${row.sno}-${cellIndex}`} className="border border-slate-200 px-3 py-3 align-top">
                        <RichText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-5 shadow-sm sm:px-6">
          <p className="text-[15px] leading-7 text-amber-950">{note}</p>
        </section>
      </div>
    </div>
  )
}
