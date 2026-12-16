import BackToOfficialLanguageAct from '@/components/official-language/BackToOfficialLanguageAct'

export const metadata = {
  title: 'Sections of Official Language | AOM Adda',
}

const colors = [
  'bg-rose-600',
  'bg-sky-600',
  'bg-emerald-600',
  'bg-amber-600',
  'bg-violet-600',
  'bg-cyan-700',
  'bg-orange-600',
  'bg-teal-700',
  'bg-fuchsia-700',
]

type Item = { mark: string; text: string }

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
          <p className="text-[15px] leading-7">{item.text}</p>
        </li>
      ))}
    </ol>
  )
}

const salientFeatures: Item[] = [
  { mark: '→', text: 'There are total 9 (nine) sections in this act.' },
  { mark: '→', text: 'This act was amended in 1967.' },
  { mark: '→', text: 'Section 6 & 7 are not applicable to erstwhile Jammu & Kashmir state.' },
]

const bilingualDocuments: Item[] = [
  { mark: '1', text: 'General orders' },
  { mark: '2', text: 'Notices' },
  { mark: '3', text: 'Resolution' },
  { mark: '4', text: 'Rules' },
  { mark: '5', text: 'Notifications' },
  { mark: '6', text: 'Administrative or other reports' },
  { mark: '7', text: 'Press Communications' },
  { mark: '8', text: 'Contracts' },
  { mark: '9', text: 'Agreements' },
  { mark: '10', text: 'Tender' },
  { mark: '11', text: 'Licenses' },
  { mark: '12', text: 'Permits' },
  {
    mark: '13',
    text: 'Papers submitted in any houses of the parliament in the form of administrative reports and other representations & official documents.',
  },
]

export default function SectionsOfOfficialLanguagePage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Sections of Official Language</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-sky-800">Sections of Official Language Act 1963</h2>
          <p className="mt-3 text-[15px] leading-7">
            To ensure compliance of OL Provisions mentioned under the article number 343 and reports of OL Commission
            and OL Committee, provision under article 344, an act was passed in Parliament on 10 May, 1963, called as
            Official Language Act, 1963, under which provision for the usage of English language was made in the
            official documents of government after 26 Jan., 1965. The salient features of the act are:
          </p>
          <h3 className="mt-4 text-[15px] font-semibold leading-7 text-indigo-800">
            The salient features of this act are –
          </h3>
          <Items items={salientFeatures} color={colors[1]} />
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-sky-800">Section 1</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">Short title and commencement</h3>
          <p className="mt-3 text-[15px] leading-7">This Act may be called the Official Languages Act, 1963.</p>
          <p className="mt-3 text-[15px] leading-7">
            Section 3 shall come into force on the 26th day of January, 1965 and the remaining provisions of this Act
            shall come into force on such date1 as the Central Government may, by notification in the Official Gazette,
            appoint and different dates may be appointed for different provisions of this Act.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-indigo-800">Section 2</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">Definitions</h3>
          <p className="mt-3 text-[15px] leading-7">In this Act, unless the context otherwise requires,—</p>
          <div className="mt-3 space-y-3 border-l-4 border-indigo-500 pl-4">
            <p className="text-[15px] leading-7">
              &quot;appointed day&quot;, in relation to section 3, means the 26th day of January, 1965 and in relation
              to any other provision of this Act, means the day on which that provision comes into force;
            </p>
            <p className="text-[15px] leading-7">&quot;Hindi&quot; means Hindi in Devanagari Script.</p>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-emerald-800">Section 3</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">
            Continuation of English language for official purposes of the Union and for the use in Parliament
          </h3>
          <p className="mt-3 text-[15px] leading-7">
            English will be continued in addition to Hindi for all the official purposes of the Union and for business
            in Parliament for which it was being used earlier.
          </p>
          <p className="mt-3 text-[15px] leading-7">
            Hindi or English will be used for correspondence between Central Government offices.
          </p>
          <p className="mt-3 text-[15px] leading-7">
            Under the Section 3(iii) of the act, 13 documents were made mandatory to be issued in Hindi – English
            bilingual form means the said documents will not be issued without Hindi version.
          </p>
          <h4 className="mt-4 text-[15px] font-semibold leading-7 text-emerald-800">
            Documents covered under section 3(3) –
          </h4>
          <Items items={bilingualDocuments} color={colors[2]} />
          <p className="mt-3 text-[15px] leading-7">
            Any central government employee, having proficiency either in Hindi or in the English will not be placed at
            a disadvantage on the ground that they do not have proficiency in both the languages so that interests of
            general public is not hampered and quick and efficient disposal of official business is done.
          </p>
          <p className="mt-3 text-[15px] leading-7">
            States, whose official language is not Hindi, will continue to work in English unless they pass a
            resolution in State assembly to discontinue the use of English and further it is passed by both the houses
            of the parliament.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-amber-800">Section 4</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">Committee on Official Language</h3>
          <p className="mt-3 text-[15px] leading-7">
            After the expiration of ten years from the date on which section 3 comes into force, there shall be
            constituted a Committee on Official Language, on a resolution to that effect being moved in either House of
            Parliament with the previous sanction of the President and passed by both Houses.
          </p>
          <p className="mt-3 text-[15px] leading-7">
            The Committee shall consist of thirty members of whom twenty shall be members of the House of the People
            and ten shall be members of the Council of States, to be elected respectively by the members of the House of
            the People and the members of the Council of States in accordance with the system of proportional
            representation by means of the single transferable vote.
          </p>
          <p className="mt-3 text-[15px] leading-7">
            It shall be the duty of the Committee to review the progress made in the use of Hindi for the official
            purposes of the Union and submit a report to the President making recommendations thereon and the President
            shall cause the report to be laid before each House of Parliament, and sent to all the State Governments.
          </p>
          <p className="mt-3 text-[15px] leading-7">
            The President may, after consideration of the report referred to in sub-section (3), and the views, if any,
            expressed by the State Governments thereon, issue directions in accordance with the whole or any part of
            that report.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-violet-800">Section 5</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">
            Authorised Hindi translations of Central Acts, etc.
          </h3>
          <p className="mt-3 text-[15px] leading-7">
            A translation in Hindi published under the authority of the President in the Official Gazetteon and after
            the appointed day,—
          </p>
          <div className="mt-3 space-y-3 border-l-4 border-violet-500 pl-4">
            <p className="text-[15px] leading-7">
              of any Central Act or of any Ordinance promulgated by the President, or
            </p>
            <p className="text-[15px] leading-7">
              of any order, rule, regulation or bye-law issued under the Constitution or under any Central Act,
            </p>
          </div>
          <p className="mt-3 text-[15px] leading-7">shall be deemed to be the authoritative text thereof in Hindi.</p>
          <p className="mt-3 text-[15px] leading-7">
            As from the appointed day, the authoritative text in the English language of all Bills to be introduced or
            amendments thereto to be moved in either House of Parliament shall be accompanied by a translation of the
            same in Hindi authorised in such manner as may be prescribed by rules made under this Act.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-cyan-800">Section 6</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">
            Authorised Hindi translation of State Acts in certain cases
          </h3>
          <p className="mt-3 text-[15px] leading-7">
            Where the Legislature of a State has prescribed any language other than Hindi for use in Acts passed by the
            Legislature of the State or in Ordinances promulgated by the Governor of the State, a translation of the
            same in Hindi, in addition to a translation thereof in the English language as required by clause (3) of
            article 348 of the Constitution, may be published on or after the appointed day under the authority of the
            Governor of the State in the Official Gazette of that State and in such a case, the translation in Hindi of
            any such Act or Ordinance shall be deemed to be the authoritative text thereof in the Hindi language.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-orange-800">Section 7</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">
            Optional use of Hindi or other official language in judgments, etc., of High Courts
          </h3>
          <p className="mt-3 text-[15px] leading-7">
            As from the appointed day or any day thereafter, the Governor of a State may, with the previous consent of
            the President, authorise the use of Hindi or the official language of the State, in addition to the English
            language, for the purposes of any judgment, decree or order passed or made by the High Court for that State.
          </p>
          <p className="mt-3 text-[15px] leading-7">
            Where any judgment, decree or order is passed or made in any such language (other than the English
            language), it shall be accompanied by a translation of the same in the English language issued under the
            authority of the High Court.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-teal-800">Section 8</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">Power to make rules</h3>
          <p className="mt-3 text-[15px] leading-7">
            The Central Government may, by notification in the Official Gazette, make rules for carrying out the
            purposes of this Act.
          </p>
          <p className="mt-3 text-[15px] leading-7">
            Every rule made under this section shall be laid, as soon as may be after it is made, before each House of
            Parliament while it is in session for a total period of thirty days which may be comprised in one session
            or in two or more successive sessions, and if, before the expiry of the session immediately following the
            session or the successive sessions aforesaid, both Houses agree in making any modification in the rule or
            both Houses agree that the rule should not be made, the rule shall thereafter have effect only in such
            modified form or be of no effect, as the case may be, so, however, that any such modification or annulment
            shall be without prejudice to the validity of anything previously done under that rule.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-rose-800">Section 9</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">
            Certain provisions not to apply to Jammu and Kashmir
          </h3>
          <div className="mt-3 flex items-start gap-2 rounded-xl border-l-4 border-rose-500 bg-rose-50 px-4 py-3">
            <Badge mark="!" color={colors[0]} />
            <p className="text-[15px] leading-7">
              Section 6 (Authorized Hindi Translation of State Acts in certain cases) and Section 7 (Optional use of
              Hindi or other official language in Judgements of High Courts) of this section shall not apply to the
              State of Jammu and Kashmir.
            </p>
          </div>
        </section>
        <BackToOfficialLanguageAct />
      </div>
    </div>
  )
}
