import Link from 'next/link'
import type { ReactNode } from 'react'

export const metadata = {
  title: 'PUNISHMENT NORMS IN ACCIDENT CASES | AOM Adda',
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

type Item = { mark: string; text: string; title?: string; points?: Item[]; lines?: string[] }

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
        <li key={`${item.mark}-${item.title ?? ''}-${item.text}`} className="flex items-start gap-2">
          <Badge mark={item.mark} color={color} />
          <div className="min-w-0">
            {item.title ? <p className="text-[15px] font-semibold leading-7 text-slate-900">{item.title}</p> : null}
            {item.text ? <p className="text-[15px] leading-7">{item.text}</p> : null}
            {item.lines?.map((line) => (
              <p key={line} className="mt-2 text-[15px] leading-7">
                {line}
              </p>
            ))}
            {item.points ? <Items items={item.points} color={color} /> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

function Dots({ lines, dot }: { lines: string[]; dot: string }) {
  return (
    <ul className="mt-3 space-y-2">
      {lines.map((line) => (
        <li key={line} className="flex items-start gap-2">
          <span className={`mt-2.5 h-2 w-2 shrink-0 rounded-full ${dot}`} />
          <p className="text-[15px] leading-7">{line}</p>
        </li>
      ))}
    </ul>
  )
}

function Card({ children }: { children: ReactNode }) {
  return <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">{children}</section>
}

function Topic({
  emoji,
  mark,
  title,
  color,
  children,
}: {
  emoji: string
  mark: string
  title: string
  color: string
  children: ReactNode
}) {
  return (
    <div className="mt-5 border-t border-slate-100 pt-5 first:mt-0 first:border-0 first:pt-0">
      <div className="flex items-start gap-2">
        <Badge mark={emoji} color={color} />
        <Badge mark={mark} color={color} />
        <h2 className="text-[15px] font-semibold leading-7 text-slate-900">{title}</h2>
      </div>
      {children}
    </div>
  )
}

const minorPenalties: Item[] = [
  { mark: 'i', text: 'Censure;' },
  { mark: 'ii', text: 'Withholding of promotion for a specified period;' },
  {
    mark: 'iii',
    text: 'Recovery from pay of the whole or part of any pecuniary loss caused to the Government or Railway Administration by negligence or breach of orders;',
  },
  { mark: 'iii-a', text: 'Withholding of the Privilege Passes or Privilege Ticket Orders or both;' },
  {
    mark: 'iii-b',
    text: 'Reduction to a lower stage in the time scale of pay for a period not exceeding three years, without cumulative effect and not adversely affecting his pension.',
  },
  {
    mark: 'iv',
    text: 'Withholding of increments of pay for a specified period with further directions as to whether on the expiry of such period, this will or will not have the effect of postponing the future increments of pay.',
  },
]

const majorPenalties: Item[] = [
  {
    mark: 'v',
    text: 'Same as provided for in clause (iii-b), reduction to a lower stage in the time-scale of pay for a specified period, with further directions as to whether on the expiry of such period, the reduction will or will not have the effect of postponing the future increments of his pay;',
  },
  {
    mark: 'vi',
    text: 'Reduction to a lower time scale of pay, grade, post or service, with or without further directions regarding conditions of restoration to the grade or post or service from which the Railway servant was reduced and his seniority and pay on such restoration to that grade, post or service;',
  },
  { mark: 'vii', text: 'Compulsory retirement' },
  {
    mark: 'viii',
    text: 'Removal from service which shall not be a disqualification for future employment under the government or Railway Administration;',
  },
  {
    mark: 'ix',
    text: 'Dismissal from service which shall ordinarily be a disqualification for future employment under the Government or Railway Administration.',
  },
]

export default function PunishmentNormsInAccidentCasesPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/accident-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Accident Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-fuchsia-700 via-violet-700 to-indigo-700 px-6 py-7 shadow-md sm:px-8">
          <p className="text-sm font-semibold tracking-wide text-fuchsia-100">APPENDIX-V</p>
          <h1 className="mt-2 text-2xl font-bold leading-snug text-white sm:text-3xl">
            PUNISHMENT NORMS IN ACCIDENT CASES
          </h1>
        </header>

        <Card>
          <div className="flex items-start gap-3">
            <Badge mark="📋" color={colors[1]} />
            <div className="min-w-0">
              <h2 className="text-[15px] font-semibold leading-7 text-slate-900">NOTE:</h2>
              <Items
                items={[
                  {
                    mark: 'i',
                    text: "'D' Staff: Staff directly held responsible for the accident. 'S' Staff: Staff who are found to have secondary responsibility. In their case, the penalty posed will depend on the degree of their contribution to the accident/engine failure and the Disciplinary Authority will use its discretion in the matter.",
                    lines: [
                      "'WIP' – Withholding of increment with cumulative effect.",
                      "'WIT' – Withholding of increment without cumulative effect.",
                    ],
                  },
                  {
                    mark: 'ii',
                    text: "The Disciplinary Authority must impose the minimum penalty if the responsibility of staff is clear. Factors, like the employee's past record of service may be taken into account by the Appellate Authority if and when an appeal is made to it. The Disciplinary Authority should deal with the case solely with regard to the facts and circumstances of the accident itself.",
                  },
                ]}
                color={colors[1]}
              />
            </div>
          </div>
        </Card>

        <Card>
          <Topic emoji="🚂" mark="1" title="Collisions involving a train" color={colors[0]}>
            <Items
              items={[
                {
                  mark: 'a',
                  title: 'Resulting in loss of human life.',
                  text: '',
                  points: [
                    { mark: '•', text: "'D' Staff - Dismissal" },
                    { mark: '•', text: "'S' Staff – Major penalties (v), (vi) or (vii)" },
                  ],
                },
                {
                  mark: 'b',
                  title: 'Not resulting in loss of human life',
                  text: '',
                  points: [
                    { mark: '•', text: "'D' Staff – Removal from service" },
                    { mark: '•', text: "'S' Staff – Major penalty (v) or (vi)" },
                  ],
                },
              ]}
              color={colors[0]}
            />
          </Topic>

          <Topic emoji="⚠️" mark="2" title="Averted collisions involving a train" color={colors[7]}>
            <Dots
              lines={["'D' Staff – Removal from service", "'S' Staff – Major penalty (v) or (vi)"]}
              dot="bg-orange-600"
            />
          </Topic>

          <Topic emoji="🚦" mark="3" title="Train passing signal at danger" color={colors[3]}>
            <Dots
              lines={[
                'Removal or compulsory retirement where entirely due to neglect of Loco Pilot;',
                'Reduction to a lower grade if there are contributory factors like loss of brake power on the run which he could not have detected when he took charge of the engine.',
              ]}
              dot="bg-amber-600"
            />
          </Topic>

          <Topic
            emoji="💨"
            mark="4"
            title="Over speeding by Loco Pilots (in case other than collisions, averted collisions and passing signals at danger for which penalties have been prescribed in items 1 to 3 above)"
            color={colors[5]}
          >
            <Items
              items={[
                {
                  mark: 'i',
                  title: 'Resulting in derailment of passenger train involving loss of human life.',
                  text: '',
                  points: [
                    { mark: '•', text: 'Dismissal, if there are no other contributory factors like track or rolling stock defects.' },
                    { mark: '•', text: 'Removal, if there are such contributory factors.' },
                  ],
                },
                {
                  mark: 'ii',
                  title: 'Resulting in derailment of passenger train not involving loss of human life',
                  text: '',
                  points: [
                    { mark: '•', text: 'Removal, if there are no other contributory factors like track or rolling stock defects.' },
                    { mark: '•', text: "Reduction to 'C' grade for 3 years if working substantively in 'C' or 'B' grades and" },
                    {
                      mark: '•',
                      text: "Reduction to Shunter for 3 years, if working substantively in 'C' grade with loss of seniority in both cases, if there are such contributory factors.",
                    },
                  ],
                },
                {
                  mark: 'iii',
                  title: 'Resulting in derailment of goods trains on the main line in mid section or within station limits.',
                  text: '',
                  points: [
                    { mark: '•', text: 'Reduction to grade of Shunter for one to three years with loss of seniority.' },
                  ],
                },
                {
                  mark: 'iv',
                  title: 'Resulting in derailment of goods train in station yard on other than main line.',
                  text: '',
                  points: [
                    {
                      mark: '•',
                      text: "Reduction to Shunter for one to three years, depending on the extent of damage, without loss of seniority on being restored to 'C' grade Loco Pilot.",
                    },
                  ],
                },
              ]}
              color={colors[5]}
            />
          </Topic>

          <Topic
            emoji="🔥"
            mark="5"
            title="Failure to detect hot axle or other defective wagon resulting in derailment for which Loco Pilot / Guard can be held responsible, if it is within range of visibility."
            color={colors[9]}
          >
            <Dots
              lines={[
                'Reduction to next lower grade in the case of passenger train.',
                'WIP for 3 years with loss of seniority in the case of goods train.',
              ]}
              dot="bg-rose-600"
            />
          </Topic>

          <Topic
            emoji="🏢"
            mark="6"
            title="Failure to detect hot axle or other defective wagon resulting in derailment for which station staff / cabin staff can be held responsible or failure to stop the train on information regarding hot axle being given by the previous station for control."
            color={colors[6]}
          >
            <Dots
              lines={[
                'Removal in the case of passenger train',
                'Reduction to the next lower grade in the case of goods train. If working in lowest grade, WIP for 3 years.',
              ]}
              dot="bg-indigo-600"
            />
          </Topic>

          <Topic emoji="🛤️" mark="7" title="Station derailments while shunting" color={colors[8]}>
            <Items
              items={[
                {
                  mark: 'i',
                  title: "Due to Loco Pilot's fault in not obeying signals including hand signals or starting the train without authority to proceed.",
                  text: '',
                  points: [{ mark: '•', text: 'WIT for 2 years.' }],
                },
                {
                  mark: 'ii',
                  title: "Due to Loco Pilot's failure to control the train.",
                  text: '',
                  points: [{ mark: '•', text: 'WIT for 2 years.' }],
                },
              ]}
              color={colors[8]}
            />
          </Topic>

          <Topic
            emoji="🚧"
            mark="8"
            title="Breach of Block Rules: (not resulting in collision or averted collision) such as train entering the section without proper Line Clear, receiving trains on wrong line blocked for engineering work etc. Placing material trolley on line without block protection and so on."
            color={colors[3]}
          >
            <Dots lines={['Reduction to a lower stage in the time scale.']} dot="bg-amber-600" />
          </Topic>

          <Topic emoji="🚦" mark="9" title="Accidents at Manned Level crossings" color={colors[2]}>
            <Items
              items={[
                {
                  mark: 'i',
                  title: 'Failure of Gateman to close the gate.',
                  text: '',
                  points: [
                    { mark: '•', text: 'Dismissal if there is loss of human life, removal if there is no loss of human life.' },
                  ],
                },
                {
                  mark: 'ii',
                  title: 'Failure of SM / ASM to ensure closure of level crossing gates before allowing any movement where rules provide.',
                  text: '',
                  points: [
                    {
                      mark: '•',
                      text: 'Reduction to a lower grade or post with loss of seniority. (WIP 3 years in case in the lowest grade)',
                    },
                  ],
                },
                {
                  mark: 'iii',
                  title: 'Failure of Loco Pilot in observing rules before passing a gate signal in danger.',
                  text: '',
                  points: [{ mark: '•', text: 'Reduction to a lower grade with loss of seniority.' }],
                },
                {
                  mark: 'iv',
                  title: 'Where no breach of rules is proved but lack or vigilance on the part of Loco Pilot /Guard or other staff is proved.',
                  text: '',
                  points: [{ mark: '•', text: 'WIT upto 2 years 11 months.' }],
                },
              ]}
              color={colors[2]}
            />
          </Topic>

          <Topic
            emoji="🚧"
            mark="10"
            title="Accident at unmanned level crossings due to lack of vigilance on the part of Loco Pilot or failure to whistle on approaching the whistle board."
            color={colors[7]}
          >
            <Items
              items={[
                {
                  mark: 'i',
                  title: 'Accident involving loss of human life.',
                  text: '',
                  points: [{ mark: '•', text: 'Reduction to a lower grade.' }],
                },
                {
                  mark: 'ii',
                  title: 'Where no loss of human life is involved.',
                  text: '',
                  points: [{ mark: '•', text: 'WIT for 1 year.' }],
                },
              ]}
              color={colors[7]}
            />
          </Topic>

          <Topic
            emoji="🚛"
            mark="11"
            title="Carriage & Wagon defects or improper securing of loads or failure to detect improper securing of loads by TXR."
            color={colors[4]}
          >
            <Items
              items={[
                {
                  mark: 'i',
                  title: 'Resulting in derailments on the main line, mid-section or within station limits.',
                  text: '',
                  points: [
                    {
                      mark: '•',
                      text: 'For the first offence WIT for 2 years 11 months. For the second offence reduction to a lower grade for 3 years with loss of seniority (if any staff such as TXR are in the lowest grade,',
                    },
                    {
                      mark: '•',
                      text: 'reduction by three stages in the scale of pay with loss of seniority, if the staff are in the lower stages of pay where reduction by three stages is not possible WIP for three years with loss of seniority).',
                    },
                  ],
                },
                {
                  mark: 'ii',
                  title: 'Resulting in derailments in a station yard other than main line.',
                  text: '',
                  points: [
                    { mark: '•', text: 'Same as for item (i) but without permanent effect and without loss of seniority.' },
                  ],
                },
              ]}
              color={colors[4]}
            />
          </Topic>

          <Topic emoji="🔧" mark="12" title="Locomotive defects" color={colors[6]}>
            <Items
              items={[
                {
                  mark: 'i',
                  title: 'Negligence in repairs or maintenance in shops or shed resulting in accidents.',
                  text: '',
                  points: [
                    {
                      mark: '•',
                      text: 'Reduction to a lower stage in the time scale with loss of seniority for the first offence, reduction to a lower grade with loss of seniority for the second offence and removal for the third offence.',
                    },
                  ],
                },
                {
                  mark: 'ii',
                  title: 'Negligence in repairs or maintenance in shops or sheds or bad enginemanship by Loco Pilot resulting in engine failure.',
                  text: '',
                  points: [
                    {
                      mark: '•',
                      text: 'For the first offence stoppage of Passes and PTOs for 1 year, the second offence WIT 1 year and for the third offence reduction to a lower grade for one years.',
                    },
                  ],
                },
              ]}
              color={colors[6]}
            />
          </Topic>

          <Topic
            emoji="👥"
            mark="13"
            title="Traffic staff failure, resulting in accidents other than collisions or averted collisions"
            color={colors[5]}
          >
            <Items
              items={[
                {
                  mark: 'i',
                  title: 'Wrong setting / manipulation of points.',
                  text: '',
                  points: [{ mark: '•', text: 'Reduction to a lower grade with loss of seniority.' }],
                },
                {
                  mark: 'ii',
                  title: 'Incorrect marshalling.',
                  text: '',
                  points: [{ mark: '•', text: 'WIP upto three years.' }],
                },
                {
                  mark: 'iii',
                  title: 'Wrong marshalling.',
                  text: '',
                  points: [{ mark: '•', text: 'Reduction to a lower stage in time scale of pay.' }],
                },
                {
                  mark: 'iv',
                  title: 'Excessive / uneven loading or improper securing of loads.',
                  text: '',
                  points: [{ mark: '•', text: 'WIT upto three years.' }],
                },
              ]}
              color={colors[5]}
            />
          </Topic>

          <Topic
            emoji="🚦"
            mark="14"
            title="Signal & Interlocking failures, signal and inter locking defects for which maintenance staff are held responsible resulting:"
            color={colors[0]}
          >
            <Items
              items={[
                {
                  mark: 'a',
                  title: 'Accidents of passenger train involving loss of human life',
                  text: '',
                  points: [
                    {
                      mark: 'a',
                      text: "If due to causes where 'interlocking' has been short-circuted / made inoperative",
                    },
                    { mark: '•', text: "'D' staff - Dismissal" },
                    { mark: '•', text: "'S' staff - Major penalties under item (v), (vi) or (vii)" },
                  ],
                },
                {
                  mark: 'b',
                  title: 'Accidents of passenger or goods train not involving loss of human life.',
                  text: '',
                  points: [
                    {
                      mark: 'b',
                      text: "If due to causes where 'interlocking' has deteriorated due to bad maintenance repairs.",
                    },
                    { mark: '•', text: "'D' staff – Removal" },
                    { mark: '•', text: "'S' staff – Penalties under item (v) or (vi)" },
                  ],
                },
                {
                  mark: 'c',
                  title: 'Derailment of goods train on the main line in mid-section or within station limits.',
                  text: '',
                  points: [
                    { mark: '•', text: "'D' staff – Removal" },
                    { mark: '•', text: "'S' staff – Penalties under item (v) or (vi)" },
                  ],
                },
                {
                  mark: 'd',
                  title: 'Derailment of goods train within station yard other than the main line.',
                  text: '',
                  points: [
                    { mark: '•', text: "'D' staff – Penalty under item (vi)" },
                    { mark: '•', text: "'S' staff – Penalties under item (v) or (vi)" },
                    { mark: '•', text: "'D' staff – Penalty under item (v) 'S' staff – Penalties under item (iv)" },
                  ],
                },
              ]}
              color={colors[0]}
            />
          </Topic>
        </Card>

        <Card>
          <h2 className="text-lg font-bold leading-7 text-teal-800">CIVIL ENGINEERING DEPARTMENT</h2>
          <div className="mt-4 flex items-start gap-3">
            <Badge mark="📋" color={colors[8]} />
            <div className="min-w-0">
              <h3 className="text-[15px] font-semibold leading-7">NOTES:</h3>
              <Items
                items={[
                  {
                    mark: 'i',
                    text: "'D' staff – Staff directly held responsible for the accident.",
                    lines: [
                      "'S' staff – Staff who are found to have secondary responsible including that of supervisors, JE / SE / SSE (P.Way) and PWS etc., whose failure to do proper inspections and take timely remedial measures and slack supervision would have contributed to the accident.",
                      'The penalty to be imposed in these cases will depend on the degrees of the contribution to the accident. The disciplinary authority will use his discretion in this matter. While fixing responsibility for slack supervision and neglect of periodical inspections, the period for which the supervisors have been in-charge of the section is also to be taken into account.',
                    ],
                  },
                  {
                    mark: 'ii',
                    text: "The Disciplinary Authority must impose the minimum penalty if the responsibility of the staff is clear. Factors like the employee's past record of service and other extenuating circumstances as for want of materials and similar problems may be taken into account by the Appellate Authority when appeal is made to it. The Disciplinary Authority should deal with the case solely with regard to the facts and circumstances of the accident itself.",
                  },
                ]}
                color={colors[8]}
              />
            </div>
          </div>

          <Topic
            emoji="🛤️"
            mark="1"
            title="Major track defects such as buckling, worn-out switches and crossings and spread of guage."
            color={colors[8]}
          >
            <Items
              items={[
                {
                  mark: 'i',
                  title: 'Resulting in derailment of passenger trains.',
                  text: '',
                  points: [
                    { mark: '•', text: "'D' staff" },
                    { mark: 'i', text: 'Dismissal, if there is loss of life.' },
                    { mark: 'ii', text: 'Removal from service if no loss of life.' },
                    { mark: '•', text: "'S' staff – Reduction to a lower grade for a period of 3 years with loss of seniority." },
                    {
                      mark: '•',
                      text: 'If any staff such as JE (P.Way) are in the lowest grade reduction by 3 stages in the scale of pay with loss of seniority.',
                    },
                    {
                      mark: '•',
                      text: 'If the staff are in the lowest stages of pay where reduction by 3 stages is not possible, WIT for 3 years with loss of seniority.',
                    },
                  ],
                },
                {
                  mark: 'ii',
                  title: 'Resulting in derailment of goods train on the main line in mid section or within station limit.',
                  text: '',
                  points: [
                    { mark: '•', text: 'D staff – Reduction to a lower grade for a period of 3 years with loss of seniority.' },
                    {
                      mark: '•',
                      text: 'If any staff such as JE (P.Way) are in the lowest grade by 3 stages in the scale for pay with loss of seniority.',
                    },
                    {
                      mark: '•',
                      text: 'If the staff are in the lowest stage of pay where reduction by 3 stages is not possible, WIT for 3 years with loss of seniority.',
                    },
                    {
                      mark: '•',
                      text: "'S' staff – Reduction to a lower stage in time of pay for a period of 3 years with effect of postponing future increments on expiry of such period.",
                    },
                  ],
                },
                {
                  mark: 'iii',
                  title: 'Resulting in derailment of goods train in station yards on other than main line.',
                  text: '',
                  points: [
                    {
                      mark: '•',
                      text: "'D' staff – Reduction to a lower stage in time of pay for a period of 2 years without the effect of postponing future increment.",
                    },
                    {
                      mark: '•',
                      text: "'S' Staff – WIT upto 2 years 11 months or with holding of Pass / PTOs for 2 years where the staff has reached the maximum of the grade.",
                    },
                  ],
                },
              ]}
              color={colors[8]}
            />
          </Topic>

          <Topic
            emoji="🔧"
            mark="2"
            title="Other track defects like cross levels or low joints and defective alignment in curves etc."
            color={colors[6]}
          >
            <Items
              items={[
                {
                  mark: 'i',
                  title: 'Resulting in derailment of passenger trains.',
                  text: '',
                  points: [
                    { mark: '•', text: "'D' staff Removal from service if there is loss of human life." },
                    { mark: '•', text: 'Reduction to a lower grade for a period of 3 years with loss of seniority if no loss of life.' },
                    {
                      mark: '•',
                      text: 'If any staff such as JE (P.Way) are in the lowest grade, reduction by 3 stages in the scale of pay with loss of seniority.',
                    },
                    {
                      mark: '•',
                      text: 'If the staff are in the lowest stage of pay where reduction by 3 stages is not possible. WIT for 3 years, with loss of seniority.',
                    },
                    { mark: '•', text: "'S' staff" },
                    {
                      mark: '•',
                      text: 'Reduction to a lower stage in time scale of pay for a period of 3 years with effect of postponing future increments on expiry of such period.',
                    },
                  ],
                },
                {
                  mark: 'ii',
                  title: 'Resulting in derailment of goods train on the main line in mid section or within station limits.',
                  text: '',
                  points: [
                    { mark: '•', text: "'D' staff – Reduction to a lower grade for one to three years with loss of seniority." },
                    {
                      mark: '•',
                      text: "'S' staff – Reduction to a lower grade in time scale of pay for a period of one to 3 years without increments.",
                    },
                  ],
                },
                {
                  mark: 'iii',
                  title: 'Resulting in derailment of goods train in station yard or other than main line.',
                  text: '',
                  points: [
                    {
                      mark: '•',
                      text: "'D' staff – Reduction to a lower stage in time scale of pay for a period of one to 3 years without the effect of postponing future increments.",
                    },
                    {
                      mark: '•',
                      text: "'S' staff – WIT for one year or with holding of passes and PTOs for one year if at maximum of grade.",
                    },
                  ],
                },
              ]}
              color={colors[6]}
            />
          </Topic>

          <Topic
            emoji="⚠️"
            mark="3"
            title="Miscellaneous cause like infringement of track by irregular unloading of ballast, track materials etc., due to neglect of P. Way staff or failure to protect track in case of destruction, opening of track, breach etc."
            color={colors[7]}
          >
            <Dots
              lines={[
                'WIT upto 3 years or reduction to a lower grade',
                'removal from service according to the accident',
                'and damages caused.',
              ]}
              dot="bg-orange-600"
            />
          </Topic>

          <Topic
            emoji="🚂"
            mark="4"
            title="In respect of accidents during shunting operations in sidings and other non-running lines due to track defects."
            color={colors[1]}
          >
            <Dots
              lines={[
                'WIT for one year or with holding of passes and PTOs where the staff has reached the maximum should be imposed depending on the extent of neglect of maintenance and other circumstances.',
              ]}
              dot="bg-sky-600"
            />
          </Topic>
        </Card>

        <Card>
          <h2 className="text-lg font-bold leading-7 text-sky-800">STAFF OF ELECTRICAL DEPARTMENT</h2>
          <Topic emoji="🚂" mark="a" title="Accidents to passenger train involving loss of human life." color={colors[1]}>
            <Dots lines={['Removal from service.']} dot="bg-sky-600" />
          </Topic>
          <Topic emoji="🚂" mark="b" title="Accidents to passenger train not involving loss of human life" color={colors[5]}>
            <Items
              items={[
                { mark: 'i', text: 'Reduction to lower grade.' },
                { mark: 'ii', text: 'If the staff is in the lowest grade, reduction to a lower stage.' },
              ]}
              color={colors[5]}
            />
          </Topic>
          <Topic emoji="🔥" mark="c" title="Fire accidents involving loss of human life." color={colors[0]}>
            <Dots lines={['Removal from service.']} dot="bg-rose-600" />
          </Topic>
          <Topic emoji="🔥" mark="d" title="Fire accidents without loss of human life." color={colors[7]}>
            <Items
              items={[
                { mark: 'i', text: 'Reduction to lower grade.' },
                { mark: 'ii', text: 'If the staff is in the lowest grade, reduction to a lower stage.' },
              ]}
              color={colors[7]}
            />
          </Topic>
        </Card>

        <Card>
          <h2 className="text-lg font-bold leading-7 text-violet-800">PENALTIES FOR SERVING RAILWAY EMPLOYEES</h2>
          <div className="mt-4 flex items-start gap-3">
            <Badge mark="📋" color={colors[4]} />
            <p className="text-[15px] leading-7">
              The Penalties are classified into two categories - Minor and Major. There are six minor penalties and five
              major penalties, as listed below: —
            </p>
          </div>
          <div className="mt-4 flex items-start gap-3">
            <Badge mark="⚠️" color={colors[3]} />
            <div className="min-w-0">
              <h3 className="text-[15px] font-semibold leading-7">Minor Penalties:</h3>
              <Items items={minorPenalties} color={colors[3]} />
            </div>
          </div>
          <div className="mt-4 flex items-start gap-3">
            <Badge mark="🚫" color={colors[0]} />
            <div className="min-w-0">
              <h3 className="text-[15px] font-semibold leading-7">Major Penalties:</h3>
              <Items items={majorPenalties} color={colors[0]} />
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
