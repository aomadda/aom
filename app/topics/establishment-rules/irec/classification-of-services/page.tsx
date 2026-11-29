import Link from 'next/link'

export const metadata = {
  title: 'Classification of Services | AOM Adda',
}

const volume = 'Indian Railway Establishment Code (IREC) Volume 1'

export default function ClassificationOfServicesPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-teal-950/30 to-slate-900 text-slate-100">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <Link
          href="/topics/establishment-rules/irec"
          className="inline-flex items-center text-sm font-medium text-teal-200 transition hover:text-white"
        >
          <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Indian Railway Establishment Code (IREC)
        </Link>

        <header className="mt-6 overflow-hidden rounded-3xl border border-teal-400/20 bg-slate-900/70 shadow-2xl shadow-black/30">
          <div className="h-1.5 bg-linear-to-r from-teal-300 via-emerald-400 to-cyan-300" />
          <div className="px-5 py-7 sm:px-8">
            <p className="text-xs font-semibold tracking-[0.18em] text-teal-300 uppercase">{volume}</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">Classification of Services</h1>
          </div>
        </header>

        <section className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl">
          <div className="border-b border-white/10 px-5 py-5 sm:px-8">
            <p className="text-xs font-semibold tracking-[0.16em] text-teal-300 uppercase">{volume}</p>
            <h2 className="mt-2 text-2xl font-bold text-white">Classification of Services</h2>
            <p className="mt-2 inline-flex rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1 text-sm font-semibold text-teal-100">
              Rule 106
            </p>
          </div>
          <div className="space-y-5 px-5 py-6 sm:px-8">
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              For the purpose of these rules, the Railway services shall be classified as follows with effect from 01.01.2016:
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-2xl border border-cyan-400/25 bg-cyan-950/30 p-4">
                <h3 className="text-sm font-semibold tracking-wide text-cyan-200 uppercase">(a) Gazetted:-</h3>
                <ol className="mt-3 space-y-2">
                  <li className="flex gap-3 rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2.5 text-sm leading-relaxed text-slate-100">
                    <span className="font-semibold text-cyan-200">(1)</span>
                    Railway Services Group A
                  </li>
                  <li className="flex gap-3 rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2.5 text-sm leading-relaxed text-slate-100">
                    <span className="font-semibold text-cyan-200">(2)</span>
                    Railway Services, Group B
                  </li>
                </ol>
              </article>
              <article className="rounded-2xl border border-violet-400/25 bg-violet-950/30 p-4">
                <h3 className="text-sm font-semibold tracking-wide text-violet-200 uppercase">(b) Non-Gazetted:-</h3>
                <ol className="mt-3 space-y-2">
                  <li className="flex gap-3 rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2.5 text-sm leading-relaxed text-slate-100">
                    <span className="font-semibold text-violet-200">(1)</span>
                    Railway Services, Group C
                  </li>
                  <li className="flex gap-3 rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2.5 text-sm leading-relaxed text-slate-100">
                    <span className="font-semibold text-violet-200">(2)</span>
                    Railway Services, Group D
                  </li>
                  <li className="flex gap-3 rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2.5 text-sm leading-relaxed text-slate-100">
                    <span className="font-semibold text-violet-200">(3)</span>
                    Workshop Staff (Group C & D)
                  </li>
                </ol>
              </article>
            </div>
          </div>
        </section>

        <section className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl">
          <div className="border-b border-white/10 px-5 py-5 sm:px-8">
            <p className="text-xs font-semibold tracking-[0.16em] text-teal-300 uppercase">{volume}</p>
            <h2 className="mt-2 text-2xl font-bold text-white">Classification of Services</h2>
            <p className="mt-2 inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-100">
              Rule 107
            </p>
          </div>
          <div className="space-y-5 px-5 py-6 sm:px-8">
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              With effect from 17.01.2023, subject to exceptions made in the footnotes below and also subject to such exceptions as Ministry of Railways may, by any general or special orders make from time to time, Railway Service posts shall be classified as follows:
            </p>

            <div className="overflow-hidden rounded-2xl border border-white/10">
              <div className="hidden grid-cols-[4.5rem_1fr_9.5rem] bg-teal-500/15 text-xs font-semibold tracking-wide text-teal-100 uppercase sm:grid">
                <div className="px-4 py-3">Sl.No.</div>
                <div className="px-4 py-3">Description of posts</div>
                <div className="px-4 py-3">Classification of Posts</div>
              </div>
              <div className="divide-y divide-white/10">
                <div className="grid gap-3 bg-slate-950/30 px-4 py-4 sm:grid-cols-[4.5rem_1fr_9.5rem] sm:items-start">
                  <p className="text-sm font-bold text-teal-200">1</p>
                  <p className="text-sm leading-relaxed text-slate-100">
                    A Railway service post carrying the pay in the Pay Matrix at the Level from 10 to 17 excluding the posts falling in Sl. Nos. (2) and (3) below.
                  </p>
                  <p className="text-sm font-semibold text-cyan-100">Group ‘A’/ Gaz.</p>
                </div>
                <div className="grid gap-3 bg-slate-950/20 px-4 py-4 sm:grid-cols-[4.5rem_1fr_9.5rem] sm:items-start">
                  <p className="text-sm font-bold text-teal-200">2</p>
                  <div className="space-y-3 text-sm leading-relaxed text-slate-100">
                    <p>A Railway service post carrying the pay in the Pay Matrix at Level-8 & 9 excluding the posts falling in Sl. No. 3 below:</p>
                    <p>
                      The posts of Assistant Nursing Officer in Level-10 of the Pay Matrix, Principal/ Head Master/ Head Mistress (Secondary/ High School & equivalent) (Basic Grade and Sr. Grade) in Level-10 and Level-11 of the Pay Matrix and Non-functional Grade of Group ‘B’ Gaz. posts of various Organized Railway Services & RBSS/ RBSSS in Level-10 of the Pay Matrix will continue to be classified as Group ‘B’ Gaz.
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-cyan-100">Group ‘B’/ Gaz.</p>
                </div>
                <div className="grid gap-3 bg-slate-950/30 px-4 py-4 sm:grid-cols-[4.5rem_1fr_9.5rem] sm:items-start">
                  <p className="text-sm font-bold text-teal-200">3</p>
                  <div className="space-y-3 text-sm leading-relaxed text-slate-100">
                    <p>
                      A Railway service post carrying the pay in the Pay Matrix at the Level from 1 to 7 and the posts of Sr. SO (Accounts), Sr. Travelling Inspector (Accounts), Sr. Inspector (Store Accounts) in Level-8 and Level-9 (Non-Functional) of the Pay Matrix; Sr. Nursing Superintendent in Level-8 of the Pay Matrix, Chief Nursing Superintendent in Level-10 of the Pay Matrix; Primary School Teacher/ Trained Graduate Teacher/ Post Graduate Teacher and equivalent (Basic Senior Selection Grade) working in Level-8/ 9/ 10/ 11 of the Pay Matrix; Senior Dietician in Level-8 of the Pay Matrix, will continue to be classified as Group ‘C’.
                    </p>
                    <p>
                      The Group ‘C’ Cadres upgraded to Level-8 and Level-9 (Non-Functional) in terms of Board’s letter RBE No.155/2022, dated 17.11.2022 (F.No.PC-VII/2019/RSRP/3) will continue to be classified as Group ‘C’.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold tracking-wide text-amber-200 uppercase">Notes:</p>
              <ol className="mt-3 space-y-2.5">
                {[
                  '(a) A person placed in higher Level of the Pay Matrix under in situ promotion Scheme/ MACP Schemes will continue to retain the classification of his Basic',
                  '(b) The classification of Non-functional posts, Sr. and Selection Grade posts of Teaching School staff will continue to remain the same as applicable to Basic Grade post.',
                  '(c) The Assistant Section Officers of Railway Board Secretariat Services (RBSS) and Personal Assistants of Railway Board Secretariat Stenographers Service (RBSSS) will continue to be classified as Group ‘B’ (Non Gazetted) as laid down in respective service rules.',
                  '(d) If higher classification than that indicated above is presently prescribed for any specific post in the respective service rules, the same shall continue till further orders.',
                ].map((note) => (
                  <li key={note.slice(0, 4)} className="rounded-xl border border-amber-400/25 bg-amber-950/25 px-4 py-3 text-sm leading-relaxed text-amber-50">
                    {note}
                  </li>
                ))}
              </ol>
            </div>

            <ol className="space-y-2.5">
              <li className="flex gap-3 rounded-xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm leading-relaxed text-slate-100">
                <span className="font-semibold text-teal-200">2.</span>
                Posts created subsequent to date of effect of these orders as specific additions to existing cadres shall have the same classification as posts in the cadre to which they are added.
              </li>
              <li className="flex gap-3 rounded-xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm leading-relaxed text-slate-100">
                <span className="font-semibold text-teal-200">3.</span>
                For the purpose of this order, “Pay Matrix” means the Matrix specified in Part A of the Schedule to Railway Services (Revised Pay) Rules, 2016. Further, “Level” in Pay Matrix means the Level corresponding to the existing Pay Band and Grade Pay or Scale specified in Part A of Schedule to Railway Services (Revised Pay) Rules, 2016.
              </li>
            </ol>

            <p className="rounded-xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm leading-relaxed text-slate-300">
              [Authority: Ministry of Railways’ letter No.PC-VII/2017/RSRP/2, dated 17.01.2023 (RBE No.16/2023)]
            </p>
          </div>
        </section>

        <section className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl">
          <div className="border-b border-white/10 px-5 py-5 sm:px-8">
            <p className="text-xs font-semibold tracking-[0.16em] text-teal-300 uppercase">{volume}</p>
            <h2 className="mt-2 text-2xl font-bold text-white">Classification of Services/Posts</h2>
            <p className="mt-2 inline-flex rounded-full border border-fuchsia-400/30 bg-fuchsia-400/10 px-3 py-1 text-sm font-semibold text-fuchsia-100">
              Rule 108
            </p>
          </div>
          <div className="space-y-5 px-5 py-6 sm:px-8">
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              Establishments and categories (including probationers) falling under the services mentioned in Rule-106 are shown below;
            </p>

            <div className="overflow-hidden rounded-2xl border border-white/10">
              <div className="hidden grid-cols-[4.5rem_1fr_9.5rem] bg-fuchsia-500/15 text-xs font-semibold tracking-wide text-fuchsia-100 uppercase sm:grid">
                <div className="px-4 py-3">S. No.</div>
                <div className="px-4 py-3">Category Of Posts</div>
                <div className="px-4 py-3">Classification of Posts</div>
              </div>
              <div className="divide-y divide-white/10">
                <div className="grid gap-3 bg-slate-950/30 px-4 py-4 sm:grid-cols-[4.5rem_1fr_9.5rem] sm:items-start">
                  <p className="text-sm font-bold text-fuchsia-200">1</p>
                  <div>
                    <p className="text-sm font-semibold leading-relaxed text-slate-100">Posts in the Railway Board</p>
                    <ul className="mt-3 space-y-2">
                      {[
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
                      ].map((item) => (
                        <li key={item} className="rounded-lg border border-white/10 bg-slate-950/40 px-3 py-2 text-sm leading-relaxed text-slate-200">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-sm font-semibold text-fuchsia-100">Group ‘A’ (Gaz)</p>
                </div>
                <div className="grid gap-3 bg-slate-950/20 px-4 py-4 sm:grid-cols-[4.5rem_1fr_9.5rem] sm:items-start">
                  <p className="text-sm font-bold text-fuchsia-200">2</p>
                  <p className="text-sm leading-relaxed text-slate-100">Gazetted posts not included in Group ‘A’</p>
                  <p className="text-sm font-semibold text-fuchsia-100">Group ‘B’ (Gaz)</p>
                </div>
                <div className="grid gap-3 bg-slate-950/30 px-4 py-4 sm:grid-cols-[4.5rem_1fr_9.5rem] sm:items-start">
                  <p className="text-sm font-bold text-fuchsia-200">3</p>
                  <p className="text-sm leading-relaxed text-slate-100">All Posts classified as Group ‘C’ under Rule-107</p>
                  <p className="text-sm font-semibold text-fuchsia-100">Group ‘C’</p>
                </div>
                <div className="grid gap-3 bg-slate-950/20 px-4 py-4 sm:grid-cols-[4.5rem_1fr_9.5rem] sm:items-start">
                  <p className="text-sm font-bold text-fuchsia-200">4</p>
                  <p className="text-sm leading-relaxed text-slate-100">All Posts classified as Group ‘D’ under Rule-107</p>
                  <p className="text-sm font-semibold text-fuchsia-100">Group ‘D’</p>
                </div>
                <div className="grid gap-3 bg-slate-950/30 px-4 py-4 sm:grid-cols-[4.5rem_1fr_9.5rem] sm:items-start">
                  <p className="text-sm font-bold text-fuchsia-200">5</p>
                  <p className="text-sm leading-relaxed text-slate-100">
                    All categories of Group C & D staff employed in workshops other than those employed in clerical, skilled or supervisory categories and not included in Group ‘C’ or Group ‘D’ above.
                  </p>
                  <p className="text-sm font-semibold text-fuchsia-100">Workshop Staff</p>
                </div>
              </div>
            </div>

            <p className="rounded-xl border border-amber-400/25 bg-amber-950/25 px-4 py-3 text-sm leading-relaxed text-amber-50">
              Note: Temporary Assistant Officers will not be classified either as Group ‘A’ or Group ‘B’.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
