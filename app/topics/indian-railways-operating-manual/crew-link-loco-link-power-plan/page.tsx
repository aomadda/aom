import Link from 'next/link'

export const metadata = {
  title: 'CREW LINKS, LOCO LINKS AND POWER PLAN | AOM Adda',
}

const heading = 'CREW LINKS, LOCO LINKS AND POWER PLAN'

const crewTitle = 'PROCEDURE FOR CALCULATING CREW REQUIREMENT OF A DIVISION'

const crewSteps = [
  'Running staff review should be carried out after every six months i.e. on 15th Jan. and 1st July by STA (Senior technical assistant) of the division.',
  "Before preparing review, loco pilot's links of all the sheds should be got prepared and vetted by personnel branch.",
  'Statement of avg. hours on road and no. of goods',
  'Trains ran during last six months for each section should be ready duly approved by Sr. DOM/DOM. A list of shunting points and DMTs running to be prepared and signed by Sr. DOM/DOM.',
  'Mail/Express/Passenger Loco pilots requirement to be worked on the basis of loco pilots/crew links.',
  'For goods crews, the requirement should be worked out as per power plan signed by Sr DME(P) and Sr. DOM. 7.67 Crews are to be demanded for one freight POL. Separate crews to be demanded for the activities which cannot been covered in power plan e.g., Light engine and Empty coaching rakes running etc.',
  '30% leave reserve and 10 % trainee reserve should be demanded for this additional requirement.',
  'Shunters should be demanded @ 1 against 8 hrs. point. Also rest giver @ 1 for 6 shunters to be demanded. Leave reserve and trainee post to be demanded separately.',
  'Requirement of DSL assistants should be same as that of loco pilots (Excluding motormen where no assistant loco pilot is required).',
  'Running staff review duly signed by Sr. DME/Sr DEE should be put up to Sr. DAO for vetting.',
  'After accounts vetting sanction of DRM be taken and Sr. DPO will issue circulars of revised sanction.',
  'Running supervisors review should also be made with staff review @ 1 loco Inspector against 25 loco pilots or 50 shunters. No rest giver allowed. Leave reserve 12.5%.',
]

const pilotTitle = "POINTS TO BE KEPT IN VIEW WHILE PREPARING LOCO PILOT'S LINKS"

const pilotSteps = [
  'Loco pilot/Crew links are prepared by CPRC/CTLC and got verified from Personnel Branch. Objective of crew links is to ensure optimum utilization of crews.',
  'Train timings to be checked from the latest timetable.',
  'Links to be prepared before promulgation of new time table.',
  'Max. duty hours in anyone trip should not exceed 10 hours.',
  'Avg. duty hours in a fortnight should not exceed 104 hours.',
  'Min. no. of rests in a month should be 5 of 22 hrs. or 4 of 30 hours including night in bed from 22 hrs. to 6 hrs. from sign off to sign on.',
  'Efforts should be made to include all the sections in the link to avoid giving learning road again and again.',
  'Min. out of station rest in case less than 8 hrs. duty in the previous trip should be 6 hrs from sign off to sign on. In case duty is 8 hrs or more than 8 hrs, then 8 hrs. rest to be given. In case of short trips of less than or equal to 5 hours then duty performed plus 1 hrs. will be sufficient.',
  'Min. home station rest should be',
  'Link having the maximum earning kilometerage should be worked by senior most loco pilots and so on.',
  'Separate links should be prepared for superfast trains such as Rajdhani/Shatabdi Exp. Chronic late running trains should be kept in view to avoid link failures.',
]

const homeRest = [
  { mark: 'a', text: 'If duty performed in the last trip is less than 8 hrs., then 12 hrs.' },
  { mark: 'b', text: 'If duty is 8 hrs. or more. then 16 hrs.' },
  {
    mark: 'c',
    text: 'If staff is required to work train less then stipulated rest then breach of rest allowance is payable to running staff.',
  },
]

const locoTitle = 'POINTS TO BE KEPT IN VIEW WHILE PREPARING LOCOMOTIVE LINKS'

const locoSteps = [
  "Loco/Power links are prepared by HQ.'s office and circulated to the divisions. The objective of power links is to ensure optimum utilization of powers.",
  'Train timings should be checked from latest time table.',
  'Links to be prepared before commencement of new time table.',
  'Efforts should be made to send the loco to home shed for servicing within the stipulated schedule time',
  'Minimum possible out station halt should be provided.',
  'Ensure loco is permitted to run on the sections at the max. permissible speed of the train.',
]

const powerTitle = 'POWER REQUIREMENT (POWER PLAN)'

const powerSteps = [
  'To be prepared once in six months.',
  'Avg. No. of trains run on each section per day and Avg. hours on road for last six months duly signed by Sr.DME(P) and Sr.DOM to be prepared.',
  'Formula: Section wise average freight POL for the last six months to be calculated as under:',
  '3.5 % further growth and 10% Bunching allowance to be demanded on Bare POL',
  "Loco's requirement. for DMT. ART. and other loco's which remain in outage but not added in POL for the purpose of calculation of average kilometers to be added in the bare requirement.",
  'To arrive total POL. last six month average POL of shunting loco link WDS-4, WDS-5 pilots and Mail lie over to be added in the POL calculated above.',
  'Mail/Exp./Pass. Loco requirement to be worked out on the basis of loco link. Add 10% for major repair allowance.',
  'For shunting services, work out number of points for 8 hours shunting, demand 0.33 POL. Add 1 loco as overlap against 06 loco. Add 10% for major repairs.',
  'Kms formula: Total kms earned on the Avg. per day during last six months divided by average loco utilization.',
]

const formula = 'Bare POL = PDD + HOR + PAD'

const formulaNote =
  '(POL=Power on line ; PDD = Pre departure detention; HOR=Hours on road; PAD=Post arrival detention)'

function Steps({
  items,
  badge,
  nestAt,
}: {
  items: string[]
  badge: string
  nestAt?: number
}) {
  return (
    <ol className="mt-4 space-y-3">
      {items.map((text, index) => (
        <li key={`${index + 1}-${text}`} className="flex gap-3">
          <span
            className={`flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${badge}`}
          >
            {index + 1}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] leading-7">{text}</p>
            {nestAt === index + 1 ? (
              <ol className="mt-3 space-y-3">
                {homeRest.map((item) => (
                  <li key={item.mark} className="flex gap-3">
                    <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-amber-600 text-xs font-bold text-white">
                      {item.mark}
                    </span>
                    <p className="text-[15px] leading-7">{item.text}</p>
                  </li>
                ))}
              </ol>
            ) : null}
            {text.startsWith('Formula:') ? (
              <div className="mt-3 rounded-xl border border-indigo-100 bg-indigo-50/70 px-4 py-4">
                <p className="text-[15px] font-semibold leading-7 text-indigo-950">{formula}</p>
                <p className="mt-2 text-[15px] leading-7">{formulaNote}</p>
              </div>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

export default function CrewLinkLocoLinkPowerPlanPage() {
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
          <h2 className="text-lg font-bold leading-7 text-sky-800">{crewTitle}</h2>
          <Steps items={crewSteps} badge="bg-sky-600" />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-emerald-800">{pilotTitle}</h2>
          <Steps items={pilotSteps} badge="bg-emerald-600" nestAt={9} />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-violet-800">{locoTitle}</h2>
          <Steps items={locoSteps} badge="bg-violet-600" />
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold leading-7 text-rose-800">{powerTitle}</h2>
          <div className="mt-4 flex gap-3">
            <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-rose-600 text-xs font-bold text-white">
              A
            </span>
            <div className="min-w-0 flex-1">
              <Steps items={powerSteps} badge="bg-rose-600" />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
