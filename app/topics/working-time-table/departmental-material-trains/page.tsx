import Link from 'next/link'

export const metadata = {
  title: 'DEPARTMENTAL MATERIAL TRAINS (DMTs) | AOM Adda',
}

const colors = ['bg-teal-700', 'bg-sky-700', 'bg-emerald-700', 'bg-amber-600', 'bg-violet-700', 'bg-rose-600']

type Table = { caption?: string; headers: string[]; rows?: string[][] }
type Node = { mark?: string; title?: string; text?: string; items?: Node[]; table?: Table }

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${color}`}
    >
      {mark}
    </span>
  )
}

function DataTable({ table }: { table: Table }) {
  return (
    <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
      {table.caption ? <p className="border-b border-slate-200 bg-slate-50 px-3 py-2 text-[15px] font-semibold leading-7 text-slate-900">{table.caption}</p> : null}
      <table className="min-w-full border-collapse text-left text-[15px] leading-7">
        <thead className="bg-teal-50 text-slate-900">
          <tr>
            {table.headers.map((header, index) => (
              <th key={`${header}-${index}`} className="border-b border-slate-200 px-3 py-2 align-top font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        {table.rows?.length ? (
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={`${rowIndex}-${cellIndex}`} className="border-b border-slate-100 px-3 py-2 align-top">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ) : null}
      </table>
    </div>
  )
}

function Steps({ items, depth = 0 }: { items: Node[]; depth?: number }) {
  return (
    <ol className={depth === 0 ? 'space-y-4' : 'mt-3 space-y-3'}>
      {items.map((item, index) => (
        <li key={`${item.mark ?? 'line'}-${item.title ?? ''}-${index}`} className="flex items-start gap-3">
          {item.mark ? <Badge mark={item.mark} color={colors[(depth + index) % colors.length]} /> : null}
          <div className="min-w-0">
            {item.title ? <p className="text-[15px] font-semibold leading-7 text-slate-900">{item.title}</p> : null}
            {item.text ? <p className={item.title ? 'mt-1 text-[15px] leading-7' : 'text-[15px] leading-7'}>{item.text}</p> : null}
            {item.items ? <Steps items={item.items} depth={depth + 1} /> : null}
            {item.table ? <DataTable table={item.table} /> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

const reasons: Node[] = [
  { mark: 'i', text: 'Obstruction of running rails with excess ballast / heaps during unloading of ballast.' },
  { mark: 'ii', text: 'Ballast between the running rail and check rail at the locations like Points & Crossings, Level Crossings, etc.' },
  { mark: 'iii', text: 'Partial unloading of wagons leading to uneven loading.' },
  { mark: 'iv', text: 'While backing of Ballast DMT during block without ensuring clear flange way clearance towards the gauge face side.' },
]

const sections: Node[] = [
  {
    mark: '1',
    title: 'General',
    items: [
      { mark: 'i', text: "All the relevant rules given in G&SR chapter IV, GR No's. 4.62, 4.63, & 4.64 and the relevant SRs pertaining to Working of material trains and Para 806 (I) of IRPWM-2020 are to be scrupulously followed." },
      { mark: 'ii', text: 'Sr.DEN/DEN/ADEN should counsel the P.Way staff responsible for loading/unloading of ballast hopper wagons. Trackmen with sufficient experience only should be deputed for DMT working.' },
      { mark: 'iii', text: "In case Ballast is unloaded by contractual agency, ensure that contractor's supervisor is available with authorized photo identity card. Contractor's Supervisor/workmen should be trained to work on the ballast train and properly counseled about the safety measures to be followed during loading/unloading." },
      { mark: 'iv', text: 'Staff overdue for Medical/refresher course should not be deputed to undertake the DMT work.' },
      { mark: 'v', text: 'Ensure proper planning and preparation before going for block working and ensure sufficient block before going for unloading.' },
      { mark: 'vi', text: 'Any defect noticed on the wagons which may endanger the safety should be brought to the notice of C&W department i.e Control & Base depot for immediate attention by Engineering Department officials during the course of DMT (Departmental Material Trains) working.' },
    ],
  },
  {
    mark: '2',
    title: 'Duties of Train Manager/Loco Pilot/SSE/(P.Way)',
    items: [
      { mark: 'i', text: 'Respective SSE/JE/P.Way supervising the unloading shall be responsible for efficient functioning of the unloading operation of ballast train.' },
      {
        mark: 'ii',
        text: 'The Sectional P.Way Engineer, not below the rank of JE/P.Way shall be responsible for:',
        items: [
          { mark: 'a', text: 'Supervising safe unloading of ballast.' },
          { mark: 'b', text: 'Clearing of unloaded ballast, so that ballast does not infringe the Standard Moving Dimensions.' },
        ],
      },
      { mark: 'iii', text: 'The loco pilot of ballast train shall be vigilant and follow the instructions of P.Way Engineer available in loco driving cab, who shall be on constant look out for signals from sectional P.Way Engineer/Guard while unloading of ballast and follow the signals given from rear of the train or otherwise.' },
      { mark: 'iv', text: 'A continuous proceed hand signal shall be shown by the Train Manager throughout the movement of the train during unloading.' },
      { mark: 'v', text: 'During engine reversal, entire formation brakes are to be released by Train Manager/P. Way staff.' },
    ],
  },
  {
    mark: '3',
    title: 'Examination of rake before sending to ballast depot for loading',
    items: [
      { mark: 'i', text: 'All ballast wagons/sleeper carrier wagons of material trains should have a nominated Base depot and name of the nominated depot should be clearly stenciled on these wagons.' },
      { mark: 'ii', text: 'These trains should be offered for examination at the Base depot at least once in a month where they will be thoroughly examined as per prescribed maintenance instructions.' },
      { mark: 'iii', text: 'Door operating mechanism of all the ballast wagons should be maintained properly to ensure smooth and trouble free operation of doors.' },
      { mark: 'iv', text: 'The rake should be offered for checking in empty condition at the time of issue of BPC, train examination staff should ensure that all the doors are kept in working condition with door fittings & gears intact. All the doors should be properly closed. BPC should be clearly endorsed by hand or with Stamp as "All Doors Checked and kept in working condition".' },
      { mark: 'v', text: 'The originating Brake power of these trains should not be less than 90%. The validity of the BPC for DMT is 30 days.' },
      { mark: 'vi', text: 'The nominated Base depot should ensure adequate stock of maintenance spares for these wagons.' },
      { mark: 'vii', text: 'The BPC is validity for movement of the rakes over SCR jurisdiction only.' },
      { mark: 'viii', text: 'It is the responsibility of SSE/P.way in-charge of Ballast depot to move the rake to Base depot in Empty condition prior to expiry of BPC, so that running of these trains with invalid BPC is completely avoided.' },
      { mark: 'ix', text: 'After loading/unloading, TMLP check should be conducted for ensuring safe running of DMT.' },
    ],
  },
  {
    mark: '4',
    title: 'Pre-loading of the Ballast at depot',
    items: [
      { mark: 'i', text: 'SSE/P.Way In-charge of Ballast Depot must ensure oiling and greasing of door operating mechanism in all the wagons of BOBYN rakes at Ballast Depot before loading of every trip and must keep a proper record in the form of a Log Book. The sectional ADEN and Sr. DEN during their inspection at ballast Depot should check the Log Book and ensure that the same is properly maintained.' },
      { mark: 'ii', text: 'Door operation of all the wagons should be checked before offering the rake for loading of ballast.' },
      { mark: 'iii', text: 'Wagon with defective doors should not be permitted for loading and prominently marked as "Not to be loaded" and the same to be informed to C&W control for attending repairs.' },
      { mark: 'iv', text: 'Defective wagon should be examined and attended by C&W staff. If it is not possible to attend the repairs, same should be booked to Base depot for attention.' },
      {
        mark: 'v',
        text: 'SSE/P.Way/In-charge of Ballast Depot will maintain a Log Book on the following pro-forma in which deficiencies observed before loading of rake should be entered:',
        table: {
          headers: [
            'Date of Checking',
            'BOBYN Nos. in which doors are badly jammed and could not be opened',
            'BOBYN Nos. in which gap observed even in closed position of doors',
            'BOBYN Nos. in which door opening assembly is very tight and is not working smoothly and doors opened with a lot of extra effort',
            'BOBYN Nos. in which Oiling and Greasing done and doors handles have free movement',
            'Any other remark of the inspecting officials',
            'Signature of the inspecting officials',
          ],
          rows: [['1', '2', '3', '4', '5', '6', '7']],
        },
      },
      { mark: 'vi', text: 'Before entering into block section, opening of doors should be checked and if some of the doors of any BOBYN are not opening properly, unloading should not be done from that wagon and C&W staff should be booked on the next day to attend the same in the depot.' },
      { mark: 'vii', text: 'The list of deficiencies should be handed over to TXR when rake goes for issuing BPC.' },
    ],
  },
  {
    mark: '5',
    title: 'Action to be taken prior to departure of Ballast DMT from depot',
    text: 'The In-Charge of the Ballast Depot should ensure that the BOBYNs are loaded & levelled up to the pre-determined paint mark depending on the Carrying Capacity of the BOBYN.',
  },
  {
    mark: '6',
    title: 'Action to be taken prior to departure of Ballast DMT before taking the block',
    items: [
      { mark: 'i', text: 'Unloading should be done during day light hours only.' },
      { mark: 'ii', text: 'The ballast train should be accompanied by a qualified Engineering Official-in-charge not below the rank of JE(P.Way) and one efficient Blacksmith with required tools. He should be well conversant with the rules & regulations pertaining to the working of DMT. The Official-in-charge should have the details of exact location at which the ballast has to be unloaded, duly approved by SSE/P.Way or ADEN. Proper planning for unloading of ballast hoppers TP wise should be done by SSE/JE/P.Way in advance and clear signal should be shown to drivers to stop at exact required locations.' },
      { mark: 'iii', text: 'SSE/JE/P.Way should always be available during unloading of Ballast DMTs. SSE/JE should remain at site after completion of unloading and clear the track from heaps of ballast which obstruct DMT movement duly ensuring closing of the doors of empty hopper wagons.' },
      { mark: 'iv', text: 'Adequate trained/competent experienced labour shall be made available during unloading of Ballast DMT.' },
      { mark: 'v', text: 'Ballast train should not be taken in to section for unloading if any hopper is having uneven load. The unevenly loaded wagon should be adjusted before taking in to the section.' },
      { mark: 'vi', text: 'Ensure that the safety equipment and first aid boxes are available with supervisor and are in good working order and in updated condition.' },
      { mark: 'vii', text: 'In case of non-operation of doors detected after loading of ballast/movement of DMT, a message to be given to C&W control for arranging staff to attend.' },
    ],
  },
  {
    mark: '7',
    title: 'Action to be taken during unloading of Ballast DMT by SSE/JE (P.Way) for unloading',
    items: [
      { mark: 'i', text: 'Direct unloading of ballast on Platform lines should not be undertaken. Ballast may be first unloaded on the adjoining non-platform lines in phases and then taken to Platform lines.' },
      { mark: 'ii', text: 'DMT should not be moved at speeds higher than 8 to 10 KMPH while unloading ballast. Also DMT shall move only in one direction and no pushing back without clearing flange way.' },
      { mark: 'iii', text: 'While ballast train is working, it should be ensured that all the doors are opened slowly to avoid sudden discharge and uniform spreading of the ballast. On curves, inner door should be adjusted so that the required quantity of unloading is ensured on both the sides.' },
      { mark: 'iv', text: 'While unloading ballast from hoppers, care should be taken in Point and Xing Zones, so that check rails and gap between tongue rail and stock rail are clear. (Motors of points be covered with any wooden/MS sheet to avoid dropping of ballast between point rods)' },
      { mark: 'v', text: 'DMT should not be stopped while unloading is in process. If the ballast train has stopped during unloading, it should be ensured that the ballast is clear off the top table of rail and flange way before start of the train.' },
      { mark: 'vi', text: 'All TL JB (Track Lead Junction Box) should be kept clear off ballast. OHE mast should be clear off ballast so that it can be checked whether bonding of mast with rail is intact or not.' },
      { mark: 'vii', text: 'If for any reason one side door is not opened opposite door should also be closed so that uneven unloading is avoided.' },
      { mark: 'viii', text: 'Due to poor visibility at the time of unloading, if it becomes difficult to exchange signal between LP and Train Manager/SSE/JE/P.Way, Walkie-Talkie sets should be made available to the LP and Train Manager/ SSE/JE/P.Way for proper and safe working of DMTs. Walkie-Talkie sets should have particular channel for Engg. staff so that loco pilot will not get disturbed and loco pilot will be advised of movements through the person available on engine orally. Sufficient Nos. of P.Way staff should be provided to exchange signal between driver and Guard/SSE/JE/P.Way.' },
      { mark: 'ix', text: 'Wagons which cannot be opened / unloaded even with the help of Blacksmith, empty rake with such unloaded wagons shall be taken to nearest yard/stabling lines for getting the door attended by TXR. After repair of defective doors, ballast from these wagons shall be unloaded at convenient locations, ballast accounted for and empty rake dispatched to loading depot. By mistake, if unloading done unevenly those rakes should not be taken on to loop line via turnouts and also try to move such wagons on curves with restricted speed with all precautionary measures.' },
    ],
  },
  {
    mark: '8',
    title: 'Action to be taken after unloading of Ballast DMT by SSE/JE(P.Way)',
    items: [
      { mark: 'i', text: 'After unloading the ballast, it must be physically ensured that no uneven unloading of ballast exists. In case of uneven unloading in rake is noticed and the same cannot be attended to in the block, ballast in the wagon to be levelled manually duly taking care of OHE lines, the DMT must be taken to nearest station with speed restriction as considered necessary ensuring that speed is not more than 10 kmph.' },
      { mark: 'ii', text: 'SEJs should be cleared off stone ballast after unloading.' },
      { mark: 'iii', text: 'Ensure clearance of ballast heaps properly to avoid jamming of signal rods, gears and lock bars after unloading.' },
      { mark: 'iv', text: 'Ensure that unloaded ballast from train should be kept clear off moving dimensions. If required suitable SR may be imposed.' },
      { mark: 'v', text: 'SSE/JE/P.Way who is official In-charge of DMT will ensure before leaving the site that no stone is left inadvertently between the stock rails, tongue rail, Check rail & nose of crossings etc.' },
      { mark: 'vi', text: 'Ballast which has fallen between the running rail and check rail on curves & LCs should be cleared invariably before cancellation of block.' },
      { mark: 'vii', text: 'Ballast heaps should not obstruct the movement of wheel.' },
      { mark: 'viii', text: 'While giving the Memo to ASM for clearing the block of unloading of ballast, it must be ensured by SSE/JE (P.Way) supervising the work that there is no infringement to moving dimension.' },
      { mark: 'ix', text: 'Despite all precautions it is likely that some ballast may hit the foot board of the train resulting in rising of dust etc. It is therefore, recommended that a speed restriction of 45 KMPH be imposed for the first two trains which passes over the portion where the ballast had been unloaded. Caution order shall indicate the location where the ballast had been unloaded and also that the temporary engineering indicator Board are not displayed at station.' },
      { mark: 'x', text: 'SSE/JE(P.Way)/Mate with gang shall remain at site standing at gaps to cover entire unloaded length until next two trains have passed. Without ensuring unloaded ballast clear off running gears of train Track FIT certificate should not be issued.' },
      { mark: 'xi', text: 'After each unloading, SSE/P.way in-charge of Ballast depot should ensure clearing of the ballast dust from gear wheels of door operating mechanism and then oiling and greasing of door operating mechanism should be carried.' },
      {
        mark: 'xii',
        text: 'In order to ensure complete unloading of ballast, the hopper doors must be in working order after unloading of ballast hoppers (BOBYN rakes), SSE/JE (P.Way) supervising unloading must also invariably record the unloading details in the following tabular form in a register.',
        table: {
          caption: 'No. of hoppers unloaded:',
          headers: ['Empty', 'Partly unloaded', 'Fully unloaded', 'Total'],
        },
      },
    ],
  },
]

export default function DepartmentalMaterialTrains() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/working-time-table" className="text-sm font-semibold text-teal-700 hover:text-teal-800">
          Working Time Table
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-teal-600 via-cyan-600 to-emerald-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">DEPARTMENTAL MATERIAL TRAINS (DMTs)</h1>
          <p className="mt-2 text-sm font-medium leading-6 text-teal-50">No.W.506/General/Track/Ballast loading-Unloading/JPO/2023</p>
          <p className="mt-1 text-sm font-medium leading-6 text-teal-50">Date: 14.09.2023</p>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-[15px] leading-7">This JPO is issued to curb the cases of derailments involving the Departmental Material Trains.</p>
          <p className="mt-4 text-[15px] leading-7">Derailments of ballast trains occur primarily due to the following reasons:</p>
          <Steps items={reasons} />
          <div className="mt-6">
            <Steps items={sections} />
          </div>
        </section>
      </div>
    </div>
  )
}
