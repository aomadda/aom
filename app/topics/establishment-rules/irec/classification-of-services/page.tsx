import Link from 'next/link'

export const metadata = {
  title: 'Classification of Services | AOM Adda',
}

const volume = 'Indian Railway Establishment Code (IREC) Volume 1'

const notes = [
  '(a) A person placed in higher Level of the Pay Matrix under in situ promotion Scheme/ MACP Schemes will continue to retain the classification of his Basic',
  '(b) The classification of Non-functional posts, Sr. and Selection Grade posts of Teaching School staff will continue to remain the same as applicable to Basic Grade post.',
  '(c) The Assistant Section Officers of Railway Board Secretariat Services (RBSS) and Personal Assistants of Railway Board Secretariat Stenographers Service (RBSSS) will continue to be classified as Group ‘B’ (Non Gazetted) as laid down in respective service rules.',
  '(d) If higher classification than that indicated above is presently prescribed for any specific post in the respective service rules, the same shall continue till further orders.',
]

const railwayBoardPosts = [
  'Advisors in Railway Board',
  'Directors, Additional directors, Joint Directors, Deputy Directors, Railway Board and Research Design and Standards Organization; Secretary, Joint Secretaries; Deputy Secretaries, Under-Secretaries, Railway Board',
  'Indian Railway Service of Engineers (IRSE)',
  'Indian Railway Accounts Services (IRAS)',
  'Indian Railway Service of Mechanical Engineers (IRSME)',
  'Indian Railway Service of Electrical Engineers (IRSEE)',
  'Indian Railway Service of Signal Engineers (IRSSE)',
  'Indian Railway Medical Services (IRMS)',
  'Indian Railway Stores Services (IRSS)',
  'Indian Railway Personnel Services (IRPS)',
  'Such posts in general Administration and Miscellaneous Departments (e.g. Chemical & Metallurgical Department, Cash & Pay Department.)',
]

const headingTones = {
  teal: 'bg-linear-to-r from-teal-600 to-cyan-500',
  emerald: 'bg-linear-to-r from-emerald-600 to-teal-500',
  indigo: 'bg-linear-to-r from-indigo-600 to-violet-500',
} as const

function RuleHeading({
  rule,
  title,
  tone,
}: {
  rule: string
  title: string
  tone: keyof typeof headingTones
}) {
  return (
    <div className={`${headingTones[tone]} px-5 py-5 sm:px-7`}>
      <p className="text-sm font-medium text-white/80">{volume}</p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h2 className="text-xl font-semibold text-white sm:text-2xl">{title}</h2>
        <span className="rounded-md bg-white/20 px-2.5 py-1 text-sm font-semibold text-white">{rule}</span>
      </div>
    </div>
  )
}

export default function ClassificationOfServicesPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
        <Link
          href="/topics/establishment-rules/irec"
          className="inline-flex items-center text-sm font-medium text-blue-700 hover:text-blue-900"
        >
          <svg className="mr-1.5 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Indian Railway Establishment Code (IREC)
        </Link>

        <header className="mt-5 rounded-2xl bg-linear-to-r from-sky-600 via-blue-600 to-indigo-600 px-5 py-6 shadow-sm sm:px-7">
          <p className="text-sm font-medium text-sky-100">{volume}</p>
          <h1 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">Classification of Services</h1>
        </header>

        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <RuleHeading rule="Rule 106" title="Classification of Services" tone="teal" />
          <div className="space-y-5 px-5 py-5 sm:px-7">
            <p className="text-[15px] leading-7">
              For the purpose of these rules, the Railway services shall be classified as follows with effect from 01.01.2016:
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <article className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h3 className="text-[15px] font-semibold text-teal-700">(a) Gazetted:-</h3>
                <ol className="mt-3 space-y-2">
                  <li className="flex gap-3 rounded-lg bg-white px-3 py-2.5 text-[15px] leading-6 ring-1 ring-slate-200">
                    <span className="font-semibold text-blue-800">(1)</span>
                    Railway Services Group A
                  </li>
                  <li className="flex gap-3 rounded-lg bg-white px-3 py-2.5 text-[15px] leading-6 ring-1 ring-slate-200">
                    <span className="font-semibold text-blue-800">(2)</span>
                    Railway Services, Group B
                  </li>
                </ol>
              </article>
              <article className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h3 className="text-[15px] font-semibold text-violet-700">(b) Non-Gazetted:-</h3>
                <ol className="mt-3 space-y-2">
                  <li className="flex gap-3 rounded-lg bg-white px-3 py-2.5 text-[15px] leading-6 ring-1 ring-slate-200">
                    <span className="font-semibold text-blue-800">(1)</span>
                    Railway Services, Group C
                  </li>
                  <li className="flex gap-3 rounded-lg bg-white px-3 py-2.5 text-[15px] leading-6 ring-1 ring-slate-200">
                    <span className="font-semibold text-blue-800">(2)</span>
                    Railway Services, Group D
                  </li>
                  <li className="flex gap-3 rounded-lg bg-white px-3 py-2.5 text-[15px] leading-6 ring-1 ring-slate-200">
                    <span className="font-semibold text-blue-800">(3)</span>
                    Workshop Staff (Group C & D)
                  </li>
                </ol>
              </article>
            </div>
          </div>
        </section>

        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <RuleHeading rule="Rule 107" title="Classification of Services" tone="emerald" />
          <div className="space-y-5 px-5 py-5 sm:px-7">
            <p className="text-[15px] leading-7">
              With effect from 17.01.2023, subject to exceptions made in the footnotes below and also subject to such exceptions as Ministry of Railways may, by any general or special orders make from time to time, Railway Service posts shall be classified as follows:
            </p>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-170 border-collapse text-left text-[15px]">
                <thead>
                  <tr className="bg-emerald-600 text-white">
                    <th className="w-16 px-4 py-3 font-semibold">Sl.No.</th>
                    <th className="px-4 py-3 font-semibold">Description of posts</th>
                    <th className="w-40 px-4 py-3 font-semibold">Classification of Posts</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr className="align-top">
                    <td className="px-4 py-4 font-semibold text-blue-800">1</td>
                    <td className="px-4 py-4 leading-7">
                      A Railway service post carrying the pay in the Pay Matrix at the Level from 10 to 17 excluding the posts falling in Sl. Nos. (2) and (3) below.
                    </td>
                    <td className="px-4 py-4 font-semibold text-emerald-700">Group ‘A’/ Gaz.</td>
                  </tr>
                  <tr className="align-top bg-slate-50">
                    <td className="px-4 py-4 font-semibold text-blue-800">2</td>
                    <td className="space-y-3 px-4 py-4 leading-7">
                      <p>A Railway service post carrying the pay in the Pay Matrix at Level-8 & 9 excluding the posts falling in Sl. No. 3 below:</p>
                      <p>
                        The posts of Assistant Nursing Officer in Level-10 of the Pay Matrix, Principal/ Head Master/ Head Mistress (Secondary/ High School & equivalent) (Basic Grade and Sr. Grade) in Level-10 and Level-11 of the Pay Matrix and Non-functional Grade of Group ‘B’ Gaz. posts of various Organized Railway Services & RBSS/ RBSSS in Level-10 of the Pay Matrix will continue to be classified as Group ‘B’ Gaz.
                      </p>
                    </td>
                    <td className="px-4 py-4 font-semibold text-emerald-700">Group ‘B’/ Gaz.</td>
                  </tr>
                  <tr className="align-top">
                    <td className="px-4 py-4 font-semibold text-blue-800">3</td>
                    <td className="space-y-3 px-4 py-4 leading-7">
                      <p>
                        A Railway service post carrying the pay in the Pay Matrix at the Level from 1 to 7 and the posts of Sr. SO (Accounts), Sr. Travelling Inspector (Accounts), Sr. Inspector (Store Accounts) in Level-8 and Level-9 (Non-Functional) of the Pay Matrix; Sr. Nursing Superintendent in Level-8 of the Pay Matrix, Chief Nursing Superintendent in Level-10 of the Pay Matrix; Primary School Teacher/ Trained Graduate Teacher/ Post Graduate Teacher and equivalent (Basic Senior Selection Grade) working in Level-8/ 9/ 10/ 11 of the Pay Matrix; Senior Dietician in Level-8 of the Pay Matrix, will continue to be classified as Group ‘C’.
                      </p>
                      <p>
                        The Group ‘C’ Cadres upgraded to Level-8 and Level-9 (Non-Functional) in terms of Board’s letter RBE No.155/2022, dated 17.11.2022 (F.No.PC-VII/2019/RSRP/3) will continue to be classified as Group ‘C’.
                      </p>
                    </td>
                    <td className="px-4 py-4" />
                  </tr>
                </tbody>
              </table>
            </div>

            <div>
              <p className="text-[15px] font-semibold text-amber-700">Notes:</p>
              <ol className="mt-3 space-y-2">
                {notes.map((note) => (
                  <li key={note.slice(0, 4)} className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] leading-7">
                    {note}
                  </li>
                ))}
              </ol>
            </div>

            <ol className="space-y-2">
              <li className="flex gap-3 rounded-lg border border-slate-200 px-4 py-3 text-[15px] leading-7">
                <span className="font-semibold text-blue-800">2.</span>
                <span>Posts created subsequent to date of effect of these orders as specific additions to existing cadres shall have the same classification as posts in the cadre to which they are added.</span>
              </li>
              <li className="flex gap-3 rounded-lg border border-slate-200 px-4 py-3 text-[15px] leading-7">
                <span className="font-semibold text-blue-800">3.</span>
                <span>
                  For the purpose of this order, “Pay Matrix” means the Matrix specified in Part A of the Schedule to Railway Services (Revised Pay) Rules, 2016. Further, “Level” in Pay Matrix means the Level corresponding to the existing Pay Band and Grade Pay or Scale specified in Part A of Schedule to Railway Services (Revised Pay) Rules, 2016.
                </span>
              </li>
            </ol>

            <p className="rounded-lg bg-slate-100 px-4 py-3 text-sm leading-6 text-slate-600">
              [Authority: Ministry of Railways’ letter No.PC-VII/2017/RSRP/2, dated 17.01.2023 (RBE No.16/2023)]
            </p>
          </div>
        </section>

        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <RuleHeading rule="Rule 108" title="Classification of Services/Posts" tone="indigo" />
          <div className="space-y-5 px-5 py-5 sm:px-7">
            <p className="text-[15px] leading-7">
              Establishments and categories (including probationers) falling under the services mentioned in Rule-106 are shown below;
            </p>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-170 border-collapse text-left text-[15px]">
                <thead>
                  <tr className="bg-indigo-600 text-white">
                    <th className="w-16 px-4 py-3 font-semibold">S. No.</th>
                    <th className="px-4 py-3 font-semibold">Category Of Posts</th>
                    <th className="w-40 px-4 py-3 font-semibold">Classification of Posts</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr className="align-top">
                    <td className="px-4 py-4 font-semibold text-blue-800">1</td>
                    <td className="px-4 py-4">
                      <p className="font-semibold text-indigo-700">Posts in the Railway Board</p>
                      <ul className="mt-2 space-y-1.5">
                        {railwayBoardPosts.map((item) => (
                          <li key={item} className="border-l-2 border-blue-200 pl-3 leading-7 text-slate-700">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-4 py-4 font-semibold text-indigo-700">Group ‘A’ (Gaz)</td>
                  </tr>
                  <tr className="align-top bg-slate-50">
                    <td className="px-4 py-4 font-semibold text-blue-800">2</td>
                    <td className="px-4 py-4 leading-7">Gazetted posts not included in Group ‘A’</td>
                    <td className="px-4 py-4 font-semibold text-indigo-700">Group ‘B’ (Gaz)</td>
                  </tr>
                  <tr className="align-top">
                    <td className="px-4 py-4 font-semibold text-blue-800">3</td>
                    <td className="px-4 py-4 leading-7">All Posts classified as Group ‘C’ under Rule-107</td>
                    <td className="px-4 py-4 font-semibold text-indigo-700">Group ‘C’</td>
                  </tr>
                  <tr className="align-top bg-slate-50">
                    <td className="px-4 py-4 font-semibold text-blue-800">4</td>
                    <td className="px-4 py-4 leading-7">All Posts classified as Group ‘D’ under Rule-107</td>
                    <td className="px-4 py-4 font-semibold text-indigo-700">Group ‘D’</td>
                  </tr>
                  <tr className="align-top">
                    <td className="px-4 py-4 font-semibold text-blue-800">5</td>
                    <td className="px-4 py-4 leading-7">
                      All categories of Group C & D staff employed in workshops other than those employed in clerical, skilled or supervisory categories and not included in Group ‘C’ or Group ‘D’ above.
                    </td>
                    <td className="px-4 py-4 font-semibold text-indigo-700">Workshop Staff</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-[15px] leading-7">
              <span className="font-semibold text-amber-700">Note:</span> Temporary Assistant Officers will not be classified either as Group ‘A’ or Group ‘B’.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
