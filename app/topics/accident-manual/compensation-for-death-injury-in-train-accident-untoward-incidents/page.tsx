import Link from 'next/link'

export const metadata = {
  title: 'Compensation for Death and Injury in Train Accidents and Untoward Incidents | AOM Adda',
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

type Item = { mark: string; text: string; points?: Item[]; lines?: string[] }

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
            {item.lines?.map((line) => (
              <p key={line} className="mt-1 text-[15px] font-semibold leading-7 text-teal-800">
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

const incidentTypes = [
  'Terrorist acts',
  'Violent attack',
  'Robbery',
  'Dacoity',
  'Rioting',
  'Shoot out',
  'Arson by any person',
  'Accidental falling of passenger from train',
]

const coverage = ['In train', 'Within premises of Railway Station']

const tribunalCities = [
  'Ahmedabad',
  'Bangalore',
  'Bhopal',
  'Guwahati',
  'Nagpur',
  'Patna',
  'Bhubaneshwar',
  'Mumbai',
  'Kolkata (3 benches)',
  'Lucknow',
  'Ghaziabad',
  'Gorakhpur',
  'Chandigarh',
  'Ernakulam',
  'Delhi (2 benches)',
  'Secunderabad',
  'Jaipur',
  'Chennai',
]

const claimants: Item[] = [
  {
    mark: '✔️',
    text: 'The person who has sustained the injury or suffered any loss, or any agent duly authorized by such person.',
  },
  { mark: '👶', text: 'If the person is a minor: The application can be made by their guardian.' },
  {
    mark: '🧑‍🤝‍🧑',
    text: 'In case of death: Any dependant of the deceased, or if the dependant is a minor, by their guardian.',
  },
]

const filing: Item[] = [
  {
    mark: '📄',
    text: 'The claimant, their agent, or a duly authorized legal practitioner should submit the application in Form II (specimen enclosed) in triplicate to the Registrar of the Tribunal having jurisdiction over the place of accident/untoward incident.',
  },
  { mark: '✉️', text: 'The application can also be sent by registered post to the Registrar of the concerned Bench.' },
  { mark: '⏳', text: 'Time Limit: Application must be filed within one year from the date of the accident.' },
]

const particulars: Item[] = [
  {
    mark: '🔹',
    text: "Name and father's name of the person injured/dead (husband's name in case of married woman or widow).",
  },
  { mark: '🔹', text: 'Full address of the person injured/dead.' },
  { mark: '🔹', text: 'Age of the person injured/dead.' },
  { mark: '🔹', text: 'Occupation of the person injured/dead.' },
  { mark: '🔹', text: 'Name and address of the employer of the deceased, if any.' },
  { mark: '🔹', text: 'Brief particulars of the accident (date, place, and name of the train involved).' },
  { mark: '🔹', text: 'Class of travel and ticket/pass number, if known.' },
  { mark: '🔹', text: 'Nature of injuries sustained (attach medical certificate).' },
  {
    mark: '🔹',
    text: 'Name and address of the medical officer/practitioner who attended the injured/dead and period of treatment.',
  },
  { mark: '🔹', text: 'Disability for work, if any, caused.' },
  { mark: '🔹', text: 'Details of loss of any luggage due to the accident.' },
  { mark: '🔹', text: 'Has any claim been lodged with any other authority? If yes, provide details.' },
  { mark: '🔹', text: 'Name and permanent address of the applicant.' },
  { mark: '🔹', text: 'Local address of the applicant, if any.' },
  { mark: '🔹', text: 'Relationship with the deceased/injured.' },
  { mark: '🔹', text: 'Amount of compensation claimed.' },
  { mark: '🔹', text: 'If the application is not made within one year of the accident, state the reasons.' },
  { mark: '🔹', text: 'Any other information or documentary evidence that may be necessary or helpful for the claim.' },
  { mark: '🔹', text: 'List the documents, if any, filed along with the application.' },
]

const majorInjuries: Item[] = [
  { mark: '✨', text: 'Loss of both hands or amputation at higher sites' },
  { mark: '✨', text: 'Loss of hand and a foot' },
  {
    mark: '✨',
    text: 'Double amputation through leg or thigh, or amputation through leg/thigh on one side and loss of other foot',
  },
  {
    mark: '✨',
    text: 'Loss of sight to such an extent as to render the claimant unable to perform any work for which eyesight is essential',
  },
  { mark: '✨', text: 'Very severe facial disfigurement' },
  { mark: '✨', text: 'Absolute deafness' },
]

const otherInjuries: Item[] = [
  { mark: '🔹', text: 'Amputation through shoulder joint –', lines: ['₹7,20,000/-'] },
  { mark: '🔹', text: 'Amputation below shoulder with stump less than 8” from tip of acromion –', lines: ['₹6,40,000/-'] },
  {
    mark: '🔹',
    text: 'Amputation from 8” from tip of acromion to less than 4½” below tip of olecranon –',
    lines: ['₹5,60,000/-'],
  },
  {
    mark: '🔹',
    text: 'Loss of a hand or the thumb and four fingers of one hand or amputation from 4½” below tip of olecranon –',
    lines: ['₹4,80,000/-'],
  },
  { mark: '🔹', text: 'Loss of thumb –', lines: ['₹2,40,000/-'] },
  { mark: '🔹', text: 'Loss of thumb and its metacarpal bone –', lines: ['₹3,20,000/-'] },
  { mark: '🔹', text: 'Loss of four fingers of one hand –', lines: ['₹4,00,000/-'] },
  { mark: '🔹', text: 'Loss of three fingers of one hand –', lines: ['₹2,40,000/-'] },
  { mark: '🔹', text: 'Loss of two fingers of one hand –', lines: ['₹1,60,000/-'] },
  { mark: '🔹', text: 'Loss of terminal phalanx of thumb –', lines: ['₹1,60,000/-'] },
  { mark: '🔹', text: 'Amputation of both feet resulting in end bearing stump –', lines: ['₹7,20,000/-'] },
  {
    mark: '🔹',
    text: 'Amputation through both feet proximal to the metatarso-phalangeal joint –',
    lines: ['₹6,40,000/-'],
  },
  {
    mark: '🔹',
    text: 'Loss of all toes of both feet through the 2 metatarso-phalangeal joint –',
    lines: ['₹3,20,000/-'],
  },
  {
    mark: '🔹',
    text: 'Loss of all toes of both feet proximal to the proximal inter-phalangeal joint –',
    lines: ['₹2,40,000/-'],
  },
  {
    mark: '🔹',
    text: 'Loss of all toes of both feet distal to the proximal inter-phalangeal joint –',
    lines: ['₹1,60,000/-'],
  },
  { mark: '🔹', text: 'Amputation at hip –', lines: ['₹7,20,000/-'] },
  {
    mark: '🔹',
    text: 'Amputation below hip with stump not exceeding 5” in length measured from tip of great trochanter but not beyond middle thigh –',
    lines: ['₹6,40,000/-'],
  },
  {
    mark: '🔹',
    text: 'Amputation below hip with stump exceeding 5” in length measured from tip to great trochanter but not beyond middle thigh –',
    lines: ['₹5,60,000/-'],
  },
  { mark: '🔹', text: 'Amputation below middle thigh to 3½” below knee –', lines: ['₹4,80,000/-'] },
  { mark: '🔹', text: 'Amputation below knee with stump exceeding 3½” but not exceeding 5” –', lines: ['₹4,00,000/-'] },
  { mark: '🔹', text: 'Fracture of spine with paraplegia –', lines: ['₹4,00,000/-'] },
  { mark: '🔹', text: 'Amputation below knee with stump exceeding 5” –', lines: ['₹3,20,000/-'] },
  { mark: '🔹', text: 'Loss of one eye without complications, the other being normal –', lines: ['₹3,20,000/-'] },
  { mark: '🔹', text: 'Amputation of one foot resulting in end bearing –', lines: ['₹2,40,000/-'] },
  {
    mark: '🔹',
    text: 'Amputation through one foot proximal to the metatarso-phalangeal joint –',
    lines: ['₹2,40,000/-'],
  },
  { mark: '🔹', text: 'Fracture of spine without paraplegia –', lines: ['₹2,40,000/-'] },
  {
    mark: '🔹',
    text: 'Loss of vision of one eye without complications or disfigurement of eyeball, the other being normal –',
    lines: ['₹2,40,000/-'],
  },
  { mark: '🔹', text: 'Loss of all toes of one foot through metatarso-phalangeal joint –', lines: ['₹1,60,000/-'] },
  { mark: '🔹', text: 'Fracture of hip joint –', lines: ['₹1,60,000/-'] },
  { mark: '🔹', text: 'Fracture of major bone femur/tibia both limbs –', lines: ['₹1,60,000/-'] },
  { mark: '🔹', text: 'Fracture of major bone humerus/radius both limbs –', lines: ['₹1,20,000/-'] },
  { mark: '🔹', text: 'Fracture of pelvis not involving joint –', lines: ['₹80,000/-'] },
  { mark: '🔹', text: 'Fracture of major bone femur/tibia one limb –', lines: ['₹80,000/-'] },
  { mark: '🔹', text: 'Fracture of major bone humerus/radius/ulna one limb –', lines: ['₹64,000/-'] },
]

export default function CompensationForDeathInjuryInTrainAccidentUntowardIncidentsPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/accident-manual" className="text-sm font-semibold text-sky-700 hover:text-sky-800">
          Accident Manual
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-amber-600 via-orange-600 to-rose-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
            Compensation for Death and Injury in Train Accidents and Untoward Incidents
          </h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="⚖️" color={colors[0]} />
            <p className="text-[15px] leading-7">
              Compensation for Train Accidents: Railways are liable to pay compensation for death or injury of a
              passenger in a train accident as per Section 124 of the Railway Act, 1989.
            </p>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="🚨" color={colors[7]} />
            <p className="text-[15px] leading-7">
              Compensation for Untoward Incidents: Railways are also liable to pay compensation for death or injury to
              a passenger or platform ticket holder in untoward incidents as per Section 124-A of the Act.
            </p>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="💥" color={colors[4]} />
            <p className="text-[15px] leading-7">
              Untoward Incidents include: Terrorist acts, violent attacks, robbery, dacoity, rioting, shoot out, arson
              by any person in train or within railway station premises, or accidental falling of a passenger from
              train.
            </p>
          </div>
        </section>

        <section className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start gap-3">
              <Badge mark="📋" color={colors[1]} />
              <div>
                <p className="text-[15px] font-semibold leading-7 text-sky-800">Section 124</p>
                <p className="mt-2 text-[15px] leading-7">Train Accidents: Compensation for death/injury of passengers</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start gap-3">
              <Badge mark="⚠️" color={colors[3]} />
              <div>
                <p className="text-[15px] font-semibold leading-7 text-amber-800">Section 124-A</p>
                <p className="mt-2 text-[15px] leading-7">
                  Untoward Incidents: Compensation for passengers and platform ticket holders
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="🚨" color={colors[0]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">Types of Untoward Incidents</p>
              <Dots lines={incidentTypes} dot="bg-rose-500" />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="📍" color={colors[2]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">Coverage Areas</p>
              <Dots lines={coverage} dot="bg-emerald-500" />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-orange-800">Compensation</h2>
          <div className="mt-3 flex items-start gap-3">
            <Badge mark="⚖️" color={colors[5]} />
            <p className="text-[15px] leading-7">
              Claims for compensation for death / injury of a passenger in train accident or the Railway Claims Tribunal
              having jurisdiction over the site of the accident decides untoward incident.
            </p>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="🏛️" color={colors[6]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">Railway Claims Tribunal</p>
              <p className="mt-2 text-[15px] leading-7">
                The Tribunal has 21 benches at 18 major cities in the Country viz.
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-start gap-3">
            <Badge mark="📍" color={colors[8]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">Tribunal Locations</p>
              <Dots lines={tribunalCities} dot="bg-teal-600" />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="💰" color={colors[3]} />
            <div className="min-w-0">
              <div className="flex items-start gap-3">
                <Badge mark="803.1" color={colors[3]} />
                <p className="text-[15px] font-semibold leading-7 text-slate-900">Scale of compensation</p>
              </div>
              <p className="mt-3 text-[15px] leading-7">
                The amount of compensation in case of death and permanent disability is ₹8.00 lakhs.
              </p>
              <p className="mt-2 text-[15px] leading-7">
                In case of Injuries, the minimum amount is ₹64,000/- and the maximum is ₹7.20 lakhs.
              </p>
              <p className="mt-3 text-[15px] leading-7 text-amber-900">Reference: Item No.1 of AS-4 Dt: 05.02.2018</p>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="🧑‍⚖️" color={colors[4]} />
            <div className="min-w-0">
              <div className="flex items-start gap-3">
                <Badge mark="803.2" color={colors[4]} />
                <p className="text-[15px] font-semibold leading-7 text-slate-900">Who Can Claim Compensation?</p>
              </div>
              <Items items={claimants} color={colors[4]} />
              <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-[15px] leading-7 text-amber-950">
                Note: Every application by a dependant for compensation shall be for the benefit of every other
                dependant.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="📝" color={colors[1]} />
            <div className="min-w-0">
              <div className="flex items-start gap-3">
                <Badge mark="803.3" color={colors[1]} />
                <p className="text-[15px] font-semibold leading-7 text-slate-900">Procedure for Filing Application</p>
              </div>
              <Items items={filing} color={colors[1]} />
              <p className="mt-3 text-[15px] leading-7 text-sky-900">Reference: Item No.1 of AS-5 Dt: 05.02.2018</p>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/40 p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="📑" color={colors[7]} />
            <p className="text-[15px] font-semibold leading-7 text-slate-900">Specimen Application Form</p>
          </div>
          <div className="mt-4 rounded-2xl border border-slate-300 bg-white p-5 sm:p-6">
            <p className="text-[15px] font-semibold leading-7">Before the Railway Claims Tribunal, Secunderabad Bench</p>
            <p className="text-[15px] leading-7">South Lallaguda, Secunderabad - 500 017</p>
            <p className="mt-3 text-[15px] leading-7">
              Application under Section 16 of the Railway Tribunal Act, 1987 read with Sections 124 and 125 of Railway
              Act, 1989 for claims regarding compensation arising out of train accident.
            </p>

            <h3 className="mt-5 rounded-lg bg-linear-to-r from-amber-600 to-orange-600 px-3 py-2 text-[15px] font-semibold text-white">
              PART – I
            </h3>
            <div className="mt-3 space-y-2">
              <p className="text-[15px] leading-7">Original Accident Application No.:----------</p>
              <p className="text-[15px] leading-7">Date:----------</p>
              <p className="text-[15px] leading-7">Between:---------- Applicant/Applicants</p>
              <p className="text-[15px] leading-7">
                And:General Manager, South Central Railway, Secunderabad (Respondent)
              </p>
            </div>

            <h3 className="mt-5 rounded-lg bg-linear-to-r from-sky-600 to-cyan-600 px-3 py-2 text-[15px] font-semibold text-white">
              PART – II
            </h3>
            <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-130 border-collapse text-left">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="px-4 py-3 text-sm font-semibold">S.No.</th>
                    <th className="px-4 py-3 text-sm font-semibold">Page No.</th>
                    <th className="px-4 py-3 text-sm font-semibold">Description of Documents Attached</th>
                  </tr>
                </thead>
                <tbody>
                  {['1', '2'].map((mark) => (
                    <tr key={mark} className="border-t border-slate-200">
                      <td className="px-4 py-3">
                        <Badge mark={mark} color={colors[6]} />
                      </td>
                      <td className="px-4 py-3" />
                      <td className="px-4 py-3" />
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[15px] font-semibold leading-7">For the use in Tribunal&apos;s office</p>
            <div className="mt-2 space-y-2">
              <p className="text-[15px] leading-7">Date of filing or receipt by post: ----------</p>
              <p className="text-[15px] leading-7">Signature of the applicant: ----------</p>
              <p className="text-[15px] leading-7">Registration No.: ----------</p>
              <p className="text-[15px] leading-7">For Registrar</p>
            </div>

            <h3 className="mt-5 rounded-lg bg-linear-to-r from-emerald-600 to-teal-600 px-3 py-2 text-[15px] font-semibold text-white">
              PART – III
            </h3>
            <div className="mt-3 space-y-1">
              <p className="text-[15px] leading-7">To</p>
              <p className="mt-3 text-[15px] leading-7">The Railway Claims Tribunal, Secunderabad Bench,</p>
              <p className="text-[15px] leading-7">South Lallaguda, Secunderabad-500 017</p>
            </div>
            <p className="mt-4 text-[15px] leading-7">
              I, ---------- Son/Daughter/Wife/Widow of ---------- residing at ----------, having been injured in a
              Railway Accident, hereby apply for the grant of compensation for the injury sustained.
            </p>
            <p className="mt-3 text-[15px] leading-7">
              I, ---------- Son/Daughter/Wife/Widow of ---------- residing at ---------- hereby apply as a dependent for
              the grant of compensation on account of the Death/Injury sustained by Shri/Kumari/Shrimati ---------- who
              died/was injured in the Railway Accident referred to hereunder:
            </p>
            <p className="mt-4 text-[15px] font-semibold leading-7 text-slate-900">
              Required Particulars of the Deceased/Injured:
            </p>
            <Items items={particulars} color={colors[8]} />
            <p className="mt-5 text-[15px] font-semibold leading-7 text-slate-900">Declaration:</p>
            <p className="mt-2 text-[15px] leading-7">
              I, _____________ solemnly declare that (a) the particulars given above are true and correct to the best
              of my knowledge and (b) I have not claimed or obtained any compensation in relation to the injured/dead
              which is the subject matter of this application.
            </p>
            <p className="mt-4 text-[15px] leading-7">Signature / Left Thumb Impression of the applicant</p>
            <p className="mt-3 text-[15px] leading-7">Place: ----------</p>
            <p className="mt-2 text-[15px] leading-7">Date: ----------</p>
            <p className="mt-4 text-[15px] leading-7">
              Name and address of witness (if applicant uses left thumb impression):
            </p>
            <p className="mt-2 text-[15px] leading-7">----------</p>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="✅" color={colors[2]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">Verification</p>
              <p className="mt-2 text-[15px] leading-7">
                I, __________________________ (Name of the applicant), S/o, D/o, W/o, aged __________, hereby verify
                that the contents of paragraphs ______ to ______ are true to my personal knowledge and paragraphs ______
                to ______ are believed to be true to the best of my knowledge and as per legal advice given to me. I
                further declare that I have not suppressed any material fact.
              </p>
            </div>
          </div>
          <div className="mt-4 space-y-3">
            <div className="flex items-start gap-3">
              <Badge mark="✍️" color={colors[6]} />
              <p className="text-[15px] leading-7">Signature of the applicant:</p>
            </div>
            <div className="flex items-start gap-3">
              <Badge mark="📍" color={colors[0]} />
              <p className="text-[15px] leading-7">Place: ____________</p>
            </div>
            <div className="flex items-start gap-3">
              <Badge mark="📅" color={colors[1]} />
              <p className="text-[15px] leading-7">Date: ____________</p>
            </div>
            <div className="flex items-start gap-3">
              <Badge mark="🏠" color={colors[3]} />
              <p className="text-[15px] leading-7">Full Address: ___________</p>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="📬" color={colors[5]} />
            <div>
              <p className="text-[15px] leading-7">To</p>
              <p className="mt-2 text-[15px] leading-7">The Registrar,</p>
              <p className="text-[15px] leading-7">Railway Claims Tribunal, Secunderabad Bench,</p>
              <p className="text-[15px] leading-7">South Lallaguda,</p>
              <p className="text-[15px] leading-7">Secunderabad - 500 017</p>
              <p className="mt-3 text-[15px] leading-7">(Form to be submitted to RCT in triplicate)</p>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-start gap-3">
            <Badge mark="📜" color={colors[9]} />
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-7 text-slate-900">
                The Gazette of India: Schedule (See Rule-3)
              </p>
              <p className="mt-2 text-[15px] leading-7">
                Amount of Compensation Payable in respect of Death and Injuries
              </p>
              <p className="mt-2 text-[15px] leading-7">AS No.05 dated 05.02.2018</p>
            </div>
          </div>

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-rose-800">Part I: Death</h3>
          <Items items={[{ mark: '🔹', text: 'Death: ₹8,00,000/-' }]} color={colors[0]} />

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-violet-800">
            Part II: Major Injuries (₹8,00,000/- each)
          </h3>
          <Items items={majorInjuries} color={colors[4]} />

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-sky-800">Part III: Other Specified Injuries</h3>
          <Items items={otherInjuries} color={colors[1]} />

          <p className="mt-5 rounded-xl bg-amber-50 px-4 py-3 text-[15px] leading-7 text-amber-950">
            Note: The amount of existing compensation payable in respect of death and injuries has been doubled.
          </p>
        </section>
      </div>
    </div>
  )
}
