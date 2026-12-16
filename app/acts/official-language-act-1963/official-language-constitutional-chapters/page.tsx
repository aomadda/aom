import BackToOfficialLanguageAct from '@/components/official-language/BackToOfficialLanguageAct'

export const metadata = {
  title: 'Constitutional Chapters | AOM Adda',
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

const article343: Item[] = [
  {
    mark: '1',
    text: 'The official language of the Union shall be Hindi, script will be Devnagari script and the form of numerals shall be the international form of Indian numerals.',
  },
  {
    mark: '2',
    text: 'English language shall continue to be used for all the official purposes for a period of fifteen years.',
  },
]

const article343Use: Item[] = [
  { mark: 'a', text: 'the English language,' },
  { mark: 'b', text: 'the Devnagari form of numerals for such purposes as may be specified in the law.' },
]

const article344Use: Item[] = [
  { mark: 'a', text: 'the progressive use of Hindi Language for the official purpose of the union and' },
  {
    mark: 'b',
    text: 'restrictions on the use of the English language for all or any of the official purposes of the Union;',
  },
]

const firstCommissionNotes: Item[] = [
  {
    mark: '→',
    text: 'To study the report of OL Commission, a Committee was constituted in September, 1957 under the Chairmanship of Shri Govind Ballabh Pant, the then Home Minister and submitted its report on 08.02.1959.',
  },
  { mark: '!', text: 'Second OL Commission was not constituted.' },
  {
    mark: '⚡',
    text: 'On the recommendations of Official Language Committee, orders were issued in 1960 which are known as the President Orders, 1960.',
  },
]

const article348Points: Item[] = [
  { mark: 'a', text: 'All proceedings in the Supreme Court and in every High Court,' },
  {
    mark: 'b',
    text: 'the authoritative texts Bills or their amendments, all Acts passed by Parliament or the Legislature of a State, all Ordinances promulgated by the President or the Governor of a State, all orders, rules, regulations and bye-laws issued under this Constitution or under any law made by Parliament or the Legislature of a State.',
  },
]

export default function OfficialLanguageConstitutionalChaptersPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Constitutional Chapters</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-sky-800">Chapter I - Language of the Union</h2>

          <h3 className="mt-4 text-[15px] font-semibold leading-7 text-slate-900">
            Article 343- Official language of the Union
          </h3>
          <Items items={article343} color={colors[1]} />
          <div className="mt-3 flex items-start gap-2">
            <Badge mark="3" color={colors[1]} />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-7">
                After the said period, Parliament may by law provide for the use of
              </p>
              <div className="border-l-4 border-sky-500 pl-4">
                <Items items={article343Use} color={colors[5]} />
              </div>
            </div>
          </div>

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-indigo-800">
            Article 344- Commission and Committee of Parliament on official language
          </h3>
          <div className="mt-3 flex items-start gap-2">
            <Badge mark="1" color={colors[4]} />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-7">
                The President shall constitute a commission after five years from the commencement of the constitution
                i.e. 1955 and thereafter ten years i.e. 1960 to make recommendations to the president about -
              </p>
              <div className="border-l-4 border-violet-500 pl-4">
                <Items items={article344Use} color={colors[8]} />
              </div>
            </div>
          </div>
          <Items
            items={[
              {
                mark: '2',
                text: 'There shall be constituted a Committee consisting of thirty members, of whom 20 shall be from Lok Sabha and 10 from Rajya Sabha to examine the recommendations of the OL Commission and to report to the President their opinion thereon.',
              },
            ]}
            color={colors[4]}
          />

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-amber-800">First Commission</h3>
          <p className="mt-3 text-[15px] leading-7">
            First Commission was constituted on 07.06.1955 under the Chairmanship of Shri Bal Gangadhar Kher, famous
            politician of Maharashtra. The commission is also known as KHER COMMISSION. The commission submitted
            it&apos;s report on - 31.07.1956.
          </p>
          <Items items={firstCommissionNotes} color={colors[3]} />
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-emerald-800">Chapter II - Regional Languages</h2>

          <h3 className="mt-4 text-[15px] font-semibold leading-7 text-slate-900">
            Article 345 - Official language or languages of a State
          </h3>
          <p className="mt-3 text-[15px] leading-7">
            The legislature of a State may by law adopt any one or more of the languages in use in the State or Hindi as
            the Language or Languages to be used for all or any of the official purposes of that State. Until the State
            do so, the English language shall continue to be used for those official purposes within the State.
          </p>

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-slate-900">
            Article 346 - Official languages for Communication between one State and another or between a State and the
            Union
          </h3>
          <p className="mt-3 text-[15px] leading-7">
            The language for the time being authorized for use in the Union for official purposes shall be the official
            language for communication between one State and another State and between a State and the Union. If two or
            more States agree that the Hindi language should be the official language for communication between such
            States, that language may be used for such communication.
          </p>

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-slate-900">
            Article 347 - Special provision relating to language spoken by a section of the population of a State
          </h3>
          <p className="mt-3 text-[15px] leading-7">
            If a substantial proportion of the population of a State desire the use of any language spoken by them to be
            recognized by that state shall also be officially recognized with the consent of the President.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-teal-800">Chapter III - Language of Courts</h2>

          <h3 className="mt-4 text-[15px] font-semibold leading-7 text-slate-900">
            Article 348 - Language to be used in the Supreme Court and in the High Courts and for Acts, Bills, etc.
          </h3>
          <p className="mt-3 text-[15px] leading-7">
            The following will be continued in English until a law is provided by the Parliament -
          </p>
          <div className="border-l-4 border-teal-500 pl-4">
            <Items items={article348Points} color={colors[7]} />
          </div>

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-slate-900">
            Article 349 - Special procedure for enactment of certain laws relating to language
          </h3>
          <p className="mt-3 text-[15px] leading-7">
            During the period of fifteen years from the commencement of this Constitution, no Bill or amendment for the
            language mentioned under article 348 (1)) shall be introduced or moved in the Parliament unless president
            gives sanction after considering the recommendations of the commission and the committee constituted under
            article 344 and the report of the Committee constituted under that article.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-orange-800">Chapter IV - Special Directives</h2>

          <h3 className="mt-4 text-[15px] font-semibold leading-7 text-slate-900">
            Article 350- Language to be used in representations for redress of grievances
          </h3>
          <p className="mt-3 text-[15px] leading-7">
            Every person shall be entitled to submit a representation for the redress of any grievance to any officer or
            authority of the Union or a State in any of the languages used in the Union or in the State.
          </p>

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-slate-900">
            Article 350A- Facilities for instruction in mother-tongue at the primary stage
          </h3>
          <p className="mt-3 text-[15px] leading-7">
            Every State to provide adequate facilities for instruction in the mother-tongue at the primary stage of
            education to children belonging to linguistic minority groups; and the President may issue such directions
            to any State as he considers necessary or proper for securing the provision of such facilities.
          </p>

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-slate-900">
            Article 350B- Special Officer for linguistic minorities
          </h3>
          <p className="mt-3 text-[15px] leading-7">
            There shall be a Special Officer for linguistic minorities to be appointed by the President who will
            investigate all matters relating to the safeguards provided for linguistic minorities and report to the
            President.
          </p>

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-slate-900">
            Article 351- Directive for development of the Hindi language
          </h3>
          <p className="mt-3 text-[15px] leading-7">
            It shall be the duty of the Union to promote the spread of the Hindi language, to develop it so that it may
            serve as a medium of expression for all the elements of the composite culture of India and to secure its
            enrichment by assimilating without interfering with its genius, the forms, style and expressions used in
            Hindustani and in the other languages of India specified in the Eighth Schedule, and by drawing, wherever
            necessary or desirable, for its vocabulary, primarily on Sanskrit and secondarily on other languages.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-rose-800">Important Note</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">
            Constitutional Provisions about Official Language
          </h3>

          <h4 className="mt-4 text-[15px] font-semibold leading-7 text-cyan-800">
            Part – V, Article 120- Language to be used in Parliament
          </h4>
          <p className="mt-3 text-[15px] leading-7">
            Business in Parliament shall be transacted in Hindi or in English. Any member who cannot adequately express
            himself in Hindi or in English, with the permission of the Chairman of the Council of States (Rajya Sabha)
            or Speaker of the House of the People (Lok Sabha), he can address the House in his mother-tongue.
          </p>

          <h4 className="mt-5 text-[15px] font-semibold leading-7 text-emerald-800">
            Part – VI, Article 210- Language to be used in the Legislature
          </h4>
          <p className="mt-3 text-[15px] leading-7">
            Business in the Legislature of a State shall be transacted in the official language or languages of the
            State or in Hindi or in English. Any member who cannot adequately express himself in any of the languages
            aforesaid to address the House, with the permission of the Speaker of the Legislative Assembly or Chairman
            of the Legislative Council,             he can address the House in his mother-tongue.
          </p>
        </section>
        <BackToOfficialLanguageAct />
      </div>
    </div>
  )
}
