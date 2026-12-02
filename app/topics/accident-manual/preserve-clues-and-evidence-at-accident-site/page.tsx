import Link from 'next/link'

export const metadata = {
  title: 'Preserve Clues and Evidence at Accident Site | AOM Adda',
}

const colors = [
  'bg-rose-600',
  'bg-sky-600',
  'bg-emerald-600',
  'bg-amber-600',
  'bg-violet-600',
  'bg-cyan-700',
  'bg-indigo-600',
  'bg-teal-600',
  'bg-orange-600',
  'bg-fuchsia-700',
]

type Item = { mark: string; text: string; points?: Item[] }

function Badge({ mark, color }: { mark: string; color: string }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${color}`}
    >
      {mark}
    </span>
  )
}

function Items({ items, color }: { items: Item[]; color: string }) {
  return (
    <ol className="mt-3 space-y-3">
      {items.map((item) => (
        <li key={`${item.mark}-${item.text}`} className="flex items-start gap-2">
          <Badge mark={item.mark} color={color} />
          <div className="min-w-0">
            {item.text ? <p className="text-[15px] leading-7">{item.text}</p> : null}
            {item.points ? <Items items={item.points} color={color} /> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

const causes: Item[] = [
  {
    mark: '🛤️',
    text: 'Track Defect: In derailments due to track defects, identifying the initial "point of mount" and "point of drop" is crucial.',
  },
  { mark: '💥', text: 'Rail/Weld Failure: Rail fracture or weld failure can also lead to derailments.' },
  {
    mark: '🛞',
    text: 'Axle/Component Breakage: Accidents may be caused by axle breakages or hanging parts from wagons or coaches.',
  },
  {
    mark: '🪵',
    text: 'Track Material Infringement: Unloaded track materials like sleepers or rails infringing on the track can cause accidents.',
  },
  {
    mark: '🧨',
    text: 'Sabotage: In sabotage cases, pandrol clips may be removed, rails may be taken out, or the track may be blasted.',
  },
  {
    mark: '🚦',
    text: 'Signal/Operational Error: Accidents can occur if drivers pass signals at danger or trains are received on occupied lines.',
  },
  {
    mark: '🔎',
    text: 'Detailed Examination: To determine the exact cause, the officer or senior subordinate at site must thoroughly examine the area, locate all clues, and take steps to preserve them.',
  },
  {
    mark: '🛠️',
    text: 'Other Duties: These actions are in addition to other responsibilities such as relief and restoration.',
  },
]

const siteSteps: Item[] = [
  {
    mark: '👮‍♂️',
    text: 'Presence at Site: Any officer or senior subordinate present at the accident site (regardless of duty status) must take immediate action to preserve clues and evidence.',
  },
  {
    mark: '🔍',
    text: 'Inspection: Carefully inspect the accident site to identify crucial evidence and clues that may help determine the cause of the accident.',
  },
  {
    mark: '🚧',
    text: 'Guarding Evidence: Arrange for RPF constables or available railway staff to guard the locations where clues and evidence are found.',
  },
  {
    mark: '📝',
    text: 'Handover: Once safety department officials (such as safety counsellors, DSO, Sr. DSO, etc.) arrive, formally hand over the guarded locations and evidence to them.',
  },
  { mark: '•', text: '', points: causes },
]

const panelNotes: Item[] = [
  { mark: 'a', text: 'Position of points, signals,' },
  { mark: 'b', text: 'Position of levers/ switches/ knobs/ slots in the cabins and panel.' },
  { mark: 'c', text: 'note down the indication of track circuits, axle counters, slots, point detection etc., in the panel/cabin.' },
  {
    mark: 'd',
    text: 'Readings of all counters/provided for the route, block, axle counters, route cancellation, crank handle, emergency operation of points, emergency route release, etc.,',
  },
  { mark: 'e', text: 'Block instruments, position of the handles indications available, readings on the counters, etc,' },
  { mark: 'f', text: 'Data logger print outs.' },
  {
    mark: 'g',
    text: 'Relay room should be immediately locked with a new and the key should kept in the safe custody of safety officer.',
  },
  { mark: 'h', text: 'In case of cabins having inter-cabin control, the position of levers used for slotting purpose.' },
]

const furtherSteps: Item[] = [
  {
    mark: 'i',
    text: 'In all cases of accidents, the Loco pilot, Asst. loco pilot and Guard will be subjected to breathalyzer test. If they test positive, blood samples will also to be collected.',
  },
  {
    mark: 'ii',
    text: 'However, breathalyzer test will be done and blood samples will be collected from Loco pilot, Asst. loco pilot and Guard in all cases of suspected SPAD.',
  },
  {
    mark: 'iii',
    text: 'Speed recorders and event recorders in the locomotives shall be freezed immediately post the accident. (Item No.2 of AS-6)',
  },
  {
    mark: 'iv',
    text: 'In all those accidents in which prima facie the cause appears to be human failure attributable to train passing staff, both breathalyzer and blood tests of SM/Pointsman/Leverman/ Cabinman/on duty staff be carried out immediately after the accident.',
  },
  { mark: 'v', text: 'Note the exact number and position of vehicles ie., derailed/ canting/ capsized etc,' },
  {
    mark: 'vi',
    text: "In case the accident takes place within station section, observations of SM's Panel need to be recorded. SM's control panel shall be freezed till the time position of the knobs, switches, points & crossings etc. are jointly recorded. It is the responsibility of the concerned Controlling Officer/Safety Officials to ensure freezing of the above. The team will note down the following: (Item No.3 of AS-6)",
    points: panelNotes,
  },
  { mark: 'vii', text: 'Carefully examine and record the condition of the permanent way.' },
  {
    mark: 'viii',
    text: 'Must not interfere with any clue which may be of assistance in arriving at the cause of the accident and any item of debris which may help to trace the cause of the accident, unless such interference is emergent and unavoidable and is permitted by a responsible Officer present at the spot. If it is considered absolutely necessary to remove any items of debris, which may help to trace the cause of the accident, they shall be carefully preserved by the Officer permitting the removal and a record kept of the positions from which they were taken.',
  },
  {
    mark: 'ix',
    text: 'Where statutory inquiry of CRS is mandatory, no re-railing of rolling stock or any obliteration of the clues should be resorted to without the specific permission of the CRS unless the disturbance to the clues is necessary for saving lives of entrapped passengers.',
  },
  {
    mark: 'x',
    text: 'In all cases of derailments, the marks on the wheels of engine and/or vehicles and the marks on the rails, sleepers etc., of the permanent way in respect of the wheels mounting on and dropping from the rails, the wheels riding on the ballast, etc. shall be specially looked for and recorded. Special care shall be taken to examine the wheels, before the engine and/or vehicles are worked away from the accident spot. The wheel marks, etc. on the permanent way, especially between the points of mount / drop, required for a later reconstruction of the scene shall be carefully examined, preserved and / or recorded, irrespective of whether or not the cause of the accident has been known and irrespective of whether or not photographs have been taken. The rails, sleepers, fish bolts, nuts, etc. irrespective of whether they are serviceable or not, which bear marks as a result of the accident, especially between the points of mount and drop, shall be marked and serially numbered, with either chalk or paint and carefully preserved',
  },
  {
    mark: 'xi',
    text: 'All damages to rolling stock, locomotives, permanent way etc. shall be recorded. Details of the loads ie. weight and contents of each load, whether evenly or unevenly loaded, etc., shall be recorded.',
  },
  {
    mark: 'xii',
    text: 'In case of suspected sabotage, foot prints, finger prints, etc; shall be carefully noted and preserved for examination by the Police. All the evidence should be preserved and undisturbed till the Police officials arrive and their signatures obtained and all documents authenticated by them. It is also necessary that the photographs and video of relevant clues are taken in their undisturbed state. Only then, restoration work should commence. The damaged rolling stock as well as other clues such as rails, fish plates etc., may be moved to a convenient place for further examination and should remain under the joint custody of the Police and the railway. These should not be removed from this place without the written permission of the Police Authorities. It would be preferable also to get the statements of as many independent eyewitnesses as possible and record their names and addresses. Unless the intention is to save human life, in all cases, the clearance and restoration operations should not commence until the arrival of the Police and until the Railway Officials are authorised to commence such operations. In addition, it should be promptly ascertained from the Commissioner of Railway Safety, whether he desires to inspect the site etc. before commencement of clearance and restoration work.',
  },
  {
    mark: 'xiii',
    text: 'Scrutinize as early as possible the Train Signal Register, Line Clear Enquiry and Reply Books, Private Number sheets, Station Diary, S&T failure register, Relay room key register, Route cancellation register, Caution order register and any other relevant records and initial them noting the time and date. In cases where the records are directly connected with the cause of the accident, they shall immediately be confiscated, secured and sealed.',
  },
  {
    mark: 'xiv',
    text: 'The joint measurement to be submitted by senior supervisors shall not be complete till all the measurement of rolling stock and track as per proforma have been recorded. Only completed joint measurement w.r.t. rolling stock and track shall become a document to be relied upon by the enquiry committee for drawing conclusion regarding cause of accident.',
  },
  {
    mark: 'xv',
    text: 'The photographs of the concerned sections of track and part of rolling stocks shall be taken in detail to show all the details the accident and annexed in the enquiry report. ART personnel should be trained for identifying such relevant part of track and rolling stocks involve in the accident.',
  },
  {
    mark: 'xvi',
    text: 'In case of derailment of passenger trains causing injury to passengers, video recording of the concerned part of track and rolling stock shall be carried out by nominated ART personnel, trained for the purpose.',
  },
  {
    mark: 'xvii',
    text: 'Photography & Videography of accident site shall be with great care & precision, similar to a crime scene photography/videography. ART personnel nominated for this shall be suitably trained for the purpose. The photographs, videos should be self explanatory such that relevant conclusion can be drawn.',
  },
  {
    mark: 'xviii',
    text: 'Site sketch of the derailment/accident location shall be prepared giving due care that all the relevant items are included along with the dimensions. A sample sketch is attached for the guidance.',
  },
  {
    mark: 'xix',
    text: 'Preservation of relevant clues, documents & photographs/videography of the accident scene shall be done under supervision of Safety Officials of the Division.',
  },
  {
    mark: 'xx',
    text: 'M&C report from RDSO must also be part of accident enquiry report in case accident is attributed to breakage of any component of track or rolling stock.',
  },
  {
    mark: 'xxi',
    text: 'If rail/weld failure is suspected to be cause of derailment, assessment of impact loading to which the rail/weld was subjected to prior to its failure becomes important. In such cases, WILD data for few preceding trains shall be analyzed for critical alarms and any critical alarm shall be brought out and deliberated by enquiry committee.',
  },
  {
    mark: 'xxii',
    text: 'Safety official shall take into custody of all the relevant documents, broken parts etc.(Item No.4 of AS-6)',
  },
  {
    mark: 'xxiii',
    text: 'In cases where immediate repairs to points and permanent way are necessary to pass trains, only such parts of the interlocking shall be disconnected as are necessary to carry out the repairs to the track. No alterations or repairs to interlocking gear concerned with the accident shall, on any account, be carried out without obtaining the permission of Safety and S&T Officers.',
  },
  {
    mark: 'xxiv',
    text: 'In the event of more than one Officer or Senior Subordinate being present at the site of accident or arriving first at the site of accident, the report in the prescribed form shall be signed by all the Officers or Senior Subordinates, as the case may be. If the report is made by one or more Senior Subordinates, it shall be called for and checked by the Officer or Officers who arrived first at the site of accident.',
  },
  {
    mark: 'xxv',
    text: 'The Officials of the Engineering, Mechanical, S&T, Loco and OHE Departments, before authorising the restoration shall be personally responsible for ensuring that all the evidence, of their respective departments, relating to the accident has been correctly collected and preserved. It is however to be understood that the establishment of through traffic shall not be unduly delayed, but to be continued side by side with such action as may be necessary to preserve clues, record evidence etc.',
  },
  {
    mark: 'xxvi',
    text: 'The Official of the Engineering Department shall be responsible for the preparation of the final sketch showing the site of accident, the permanent-way affected, the position of derailed vehicles and the sites at which loose fittings of track and rolling stock are found.',
  },
  {
    mark: 'xxvii',
    text: 'Detailed sketches of damage to rolling stock shall be prepared by the Officer of the Mechanical Department who arrives at the spot. If a large number of vehicles are involved, necessary photographs and video shall be taken.',
  },
]

const chargeSteps: Item[] = [
  {
    mark: '🦺',
    text: 'Action by Safety Team/Accident In-charge: Upon arrival, the safety team takes charge of all locations where evidence and clues are present.',
  },
  {
    mark: '🔍',
    text: 'Thorough Examination: The team carefully examines the site to form a tentative conclusion about the probable cause of the accident.',
  },
  {
    mark: '📋',
    text: 'Clue Observation & Records: Careful observation and comprehensive recording of all clues are essential for the accident enquiry.',
  },
  {
    mark: '🚆',
    text: 'Track & Rolling Stock Data: Detailed records of track, rolling stock parameters, and operating features are required for derailment investigations.',
  },
  { mark: '📝', text: 'Statements & Measurements: Relevant statements must be recorded and joint measurements taken.' },
  {
    mark: '➡️',
    text: 'Further Steps: The following steps should also be taken as per Item No.1 of AS-6.',
    points: furtherSteps,
  },
]

export default function PreserveCluesAndEvidenceAtAccidentSitePage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/accident-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Accident Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-lime-600 via-emerald-600 to-teal-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
            Preserve Clues and Evidence at Accident Site
          </h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="501.1" color={colors[0]} />
            <div className="min-w-0 flex-1">
              <Items items={siteSteps} color={colors[1]} />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="501.2" color={colors[2]} />
            <div className="min-w-0 flex-1">
              <Items items={chargeSteps} color={colors[3]} />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="!" color={colors[4]} />
            <p className="text-[15px] leading-7 text-amber-950">
              Note:- It shall not be deemed that the staff other than Officers and Senior Subordinates present at or
              arriving first at the site of an accident need not take any steps to examine or preserve evidence
              relating to the accident. It shall be the duty of every railway servant to look for and preserve such
              evidence which shall be made available to the Officer or Senior Subordinate for incorporating in the
              prescribed form.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
