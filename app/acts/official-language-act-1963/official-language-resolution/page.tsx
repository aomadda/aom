import BackToOfficialLanguageAct from '@/components/official-language/BackToOfficialLanguageAct'

export const metadata = {
  title: 'Official Language Resolution | AOM Adda',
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

const recruitmentPoints: Item[] = [
  {
    mark: 'a',
    text: 'Compulsory knowledge of either Hindi or English shall be required at the stage of selection of candidates for recruitment to the Union services.',
  },
  {
    mark: 'b',
    text: 'Languages included in the Eighth Schedule to the Constitution and English shall be permitted as alternative media for the All India and higher Central Services examinations.',
  },
]

const initialLanguages: Item[] = [
  { mark: '1', text: 'Assames' },
  { mark: '2', text: 'Odia' },
  { mark: '3', text: 'Urdu' },
  { mark: '4', text: 'Kannada' },
  { mark: '5', text: 'Kashmiri' },
  { mark: '6', text: 'Gujarati' },
  { mark: '7', text: 'Tamil' },
  { mark: '8', text: 'Telugu' },
  { mark: '9', text: 'Punjabi' },
  { mark: '10', text: 'Bengali' },
  { mark: '11', text: 'Marathi' },
  { mark: '12', text: 'Malayalam' },
  { mark: '13', text: 'Sanskrit' },
  { mark: '14', text: 'Hindi' },
]

const secondGroup: Item[] = [{ mark: '15', text: 'Sindhi (1967 vide 21st amendment)' }]

const thirdGroup: Item[] = [
  { mark: '16', text: 'Konkani' },
  { mark: '17', text: 'Manipuri (Meitei)' },
  { mark: '18', text: 'Nepali' },
]

const fourthGroup: Item[] = [
  { mark: '19', text: 'Bodo' },
  { mark: '20', text: 'Dongari' },
  { mark: '21', text: 'Mythili' },
  { mark: '22', text: 'Santhali' },
]

export default function OfficialLanguageResolutionPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Official Language Resolution</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-sky-800">THE OFFICIAL LANGUAGE RESOLUTION, 1968</h2>
          <p className="mt-3 text-[15px] leading-7">
            A more intensive and comprehensive program (annual) should be prepared and implemented by the GoI for
            accelerating the spread and development of Hindi.
          </p>
          <p className="mt-3 text-[15px] leading-7">
            Steps should be taken for effective development of all the languages by the Government of India in
            consultation with the State Governments so that they grow rapidly in richness and become effective means of
            communicating for modern knowledge.
          </p>
          <p className="mt-3 text-[15px] leading-7">
            For promoting the sense of unity and facilitating communication between people in different parts of the
            country, the three-language formula be implemented for the study of a modern Indian language, preferably
            one of the Southern languages, apart from Hindi and English in the Hindi speaking areas and of Hindi along
            with the regional languages and English in the non-Hindi speaking areas.
          </p>
          <Items items={recruitmentPoints} color={colors[1]} />
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-indigo-800">
            Languages in VIIIth Schedule of the Constitution
          </h2>
          <p className="mt-3 text-[15px] leading-7">
            The following languages are accepted in the constitution as official language for the Union states. Of these
            languages, 14 were initially included in the Constitution, which are now 22 in numbers. Official Language of
            the union (for Central Govt employee) is Hindi.
          </p>

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-emerald-800">
            I. Initially added languages - 14
          </h3>
          <Items items={initialLanguages} color={colors[2]} />

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-amber-800">II.</h3>
          <Items items={secondGroup} color={colors[3]} />

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-violet-800">
            III.(Three languages were added in 1992 vide 71st amendment - Konkani, Manipuri and Nepali)
          </h3>
          <Items items={thirdGroup} color={colors[4]} />

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-orange-800">
            IV.(Four languages added in 2004 vide 92nd amendment - Bodo, Dongari, Mythili and Santhali)
          </h3>
          <Items items={fourthGroup} color={colors[6]} />
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-teal-800">
            THE OFFICIAL LANGUAGE ACT 1963 AMENDED IN 1967
          </h2>

          <h3 className="mt-4 text-[15px] font-semibold leading-7 text-slate-900">Section 3(1)</h3>
          <p className="mt-3 text-[15px] leading-7">
            Continuation of English: English shall continue to be used in addition to Hindi for official purposes of the
            Union and for use in Parliament.
          </p>

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-slate-900">Section 3(2)</h3>
          <p className="mt-3 text-[15px] leading-7">
            Communication with Central Entities: Hindi or English may be used for communication between Ministries,
            Departments, Offices of the Central Government and any Corporation or Company owned by the Central
            Government.
          </p>
          <p className="mt-3 text-[15px] leading-7">
            Translation in Hindi/English shall continue until the staff concerned acquires working knowledge of Hindi.
          </p>

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-slate-900">Section 3(3)</h3>
          <p className="mt-3 text-[15px] leading-7">
            Bilingual Requirement:Both Hindi &amp; English must be used for: Resolutions, General Orders, Rules,
            Notifications, Administrative and other reports, press communiqués, contracts, agreements, licences, permits,
            notices, and forms of tender issued by Central Government offices.
          </p>

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-cyan-800">Rulemaking Power</h3>
          <p className="mt-3 text-[15px] leading-7">
            The Central Government may make rules by notification in the Official Gazette to carry out the provisions of
            the Act.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-rose-800">Resolution, 1968</h2>
          <p className="mt-3 text-[15px] leading-7">
            Intensive &amp; Comprehensive Programme: The Government of India should prepare and implement a robust
            programme to accelerate the spread and development of Hindi in collaboration with State Governments.
          </p>
        </section>
        <BackToOfficialLanguageAct />
      </div>
    </div>
  )
}
