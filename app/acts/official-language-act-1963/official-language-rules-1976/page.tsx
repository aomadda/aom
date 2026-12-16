import BackToOfficialLanguageAct from '@/components/official-language/BackToOfficialLanguageAct'

export const metadata = {
  title: 'Official Languages Rules, 1976 | AOM Adda',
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

const regionA: Item[] = [
  { mark: '1', text: 'Andaman-Nicobar Islands' },
  { mark: '2', text: 'Bihar' },
  { mark: '3', text: 'Chhattisgarh' },
  { mark: '4', text: 'Delhi' },
  { mark: '5', text: 'Haryana' },
  { mark: '6', text: 'Himachal Pradesh' },
  { mark: '7', text: 'Jharkhand' },
  { mark: '8', text: 'Madhya Pradesh' },
  { mark: '9', text: 'Rajasthan' },
  { mark: '10', text: 'Uttar Pradesh' },
  { mark: '11', text: 'Uttarakhand' },
]

const regionB: Item[] = [
  { mark: '1', text: 'Chandigarh' },
  { mark: '2', text: 'Dadra and Nagar Haveli' },
  { mark: '3', text: 'Daman & Diu' },
  { mark: '4', text: 'Gujarat' },
  { mark: '5', text: 'Maharashtra' },
  { mark: '6', text: 'Punjab' },
]

const regionC: Item[] = [
  { mark: '1', text: 'Andhra Pradesh' },
  { mark: '2', text: 'Arunachal Pradesh' },
  { mark: '3', text: 'Assam' },
  { mark: '4', text: 'Goa' },
  { mark: '5', text: 'J & K' },
  { mark: '6', text: 'Karnataka' },
  { mark: '7', text: 'Kerala' },
  { mark: '8', text: 'Lakshadweep' },
  { mark: '9', text: 'Manipur' },
  { mark: '10', text: 'Meghalaya' },
  { mark: '11', text: 'Mizoram' },
  { mark: '12', text: 'Nagaland' },
  { mark: '13', text: 'Odisha' },
  { mark: '14', text: 'Puducherry' },
  { mark: '15', text: 'Sikkim' },
  { mark: '16', text: 'Tripura' },
  { mark: '17', text: 'West Bengal' },
]

const rule7: Item[] = [
  { mark: '1', text: 'An employee may submit an application, appeal or representation in Hindi or in English.' },
  {
    mark: '2',
    text: 'Any application, appeal or representation referred to in sub-rule (1) when made or signed in Hindi, shall be replied to in Hindi.',
  },
  {
    mark: '3',
    text: 'Where an employee desires any order or notice relating to service matters (including disciplinary proceedings) required to be served on him to be in Hindi, or as the case may be, in English, it shall be given to him in that language without undue delay.',
  },
]

const rule8: Item[] = [
  {
    mark: '1',
    text: 'An employee may record a note or minute on a file in Hindi or in English without being himself required to furnish a translation thereof in the other language.',
  },
  {
    mark: '2',
    text: 'No Central Government employee possessing a working knowledge of Hindi may ask for an English translation of any document in Hindi except in the case of documents of legal or technical nature.',
  },
  {
    mark: '3',
    text: 'If any question arises as to whether a particular document is of a legal or technical nature, it shall be decided by the Head of the Department or office.',
  },
  {
    mark: '4',
    text: 'Notwithstanding anything contained in sub-rule (1), the Central Government may, by order, specify the notified offices where Hindi alone shall be used for noting, drafting and for such other official purposes as may be specified in the order by employees who possess proficiency in Hindi.',
  },
]

const rule9: Item[] = [
  {
    mark: 'a',
    text: 'he has passed the Matriculation or any equivalent or higher examination with Hindi as the medium of examination; or',
  },
  {
    mark: 'b',
    text: 'he has taken Hindi as an elective subject in the degree examination or any other examination equivalent to or higher than the degree examination; or',
  },
  { mark: 'c', text: 'he declares himself to possess proficiency in Hindi in the form annexed to these rules.' },
]

const rule10Passed: Item[] = [
  { mark: 'i', text: 'the Matriculation or an equivalent or higher examination with Hindi as one of the subjects; or' },
  {
    mark: 'ii',
    text: 'the Pragya examination conducted under the Hindi Teaching Scheme of the Central Government or, when so specified by that Government in respect of any particular category of posts, any lower examination under that Scheme; or',
  },
  { mark: 'iii', text: 'any other examination specified in that behalf by the Central Government; or' },
]

const rule12Checks: Item[] = [
  {
    mark: 'i',
    text: 'to ensure that the provisions of the Act and these rules and directions issued under Rule (2) are properly complied with; and',
  },
  { mark: 'ii', text: 'to devise suitable and effective check-point for this purpose.' },
]

export default function OfficialLanguageRules1976Page() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">Official Languages Rules - 1976</h1>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-[15px] leading-7">
            By using the power under Section 8 of the Official Language Act, 1963, the Central Government has made these
            rules in the year 1976 to ensure the progressive use and gradual development of Hindi. There are total 12
            rules and these rules have been amended in year 1987, 2007 &amp; 2011.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-sky-800">Rule 1</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">
            Short title, extent &amp; commencement
          </h3>
          <p className="mt-3 text-[15px] leading-7">
            These rules may be called the Official Languages (Use for Official Purposes of the Union) Rules, 1976.
          </p>
          <p className="mt-3 text-[15px] leading-7">They shall extend to the whole of India, except the State of Tamilnadu.</p>
          <p className="mt-3 text-[15px] leading-7">
            They shall come into force on the date of their publication in the Official Gazette.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-indigo-800">Rule 2</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">Definitions</h3>
          <div className="mt-3 space-y-3 border-l-4 border-indigo-500 pl-4">
            <p className="text-[15px] leading-7">&quot;Act&quot; means the Official Languages Act, 1963 (19 of 1963):</p>
            <p className="text-[15px] leading-7">
              &quot;Central Government Office&quot; includes Ministries, Departments, offices, Commissions, Committees,
              Tribunals, corporations or companies owned or controlled by Central Government;
            </p>
            <p className="text-[15px] leading-7">
              &quot;Employee&quot; means any person employed in a Central Government office;
            </p>
            <p className="text-[15px] leading-7">
              &quot;Notified Office&quot; means an office notified under sub-rule (4) of rule 10;
            </p>
          </div>

          <h3 className="mt-5 text-[15px] font-semibold leading-7 text-emerald-800">
            A, B and C Regions as per Official Language Rules, 1976
          </h3>

          <div className="mt-4 flex items-start gap-2">
            <Badge mark="A" color={colors[2]} />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-7">
                Region - Hindi speaking states or governments (Union Territory/State) has recognized Hindi as the
                official language.
              </p>
              <Items items={regionA} color={colors[2]} />
            </div>
          </div>

          <div className="mt-5 flex items-start gap-2">
            <Badge mark="B" color={colors[3]} />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-7">
                Region - Semi-Hindi speaking area ie.. where the language is similar to Hindi or Devanagari.
              </p>
              <Items items={regionB} color={colors[3]} />
            </div>
          </div>

          <div className="mt-5 flex items-start gap-2">
            <Badge mark="C" color={colors[6]} />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-7">
                Region - Non-Hindi speaking area ie.. where the language is different from Hindi. Apart from
                &apos;A&apos; and &apos;B&apos; regions mentioned above, rest of the States/UTs (except Tamilnadu) comes
                under &apos;C&apos; region.
              </p>
              <Items items={regionC} color={colors[6]} />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-violet-800">Rule 3</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">
            Communications to States etc. other than to Central Government offices
          </h3>
          <p className="mt-3 text-[15px] leading-7">
            Communications from a Central Government office to a State or a Union Territory in Region&quot;A&quot; or to
            any office (not being a Central Government office) or person in such State or Union Territory shall, save in
            exceptional cases, be in Hindi, and if any communication is issued to any of them in English it shall be
            accompanied by a Hindi translation thereof.
          </p>
          <p className="mt-3 text-[15px] leading-7">Communications from a Central Government office:</p>
          <div className="mt-3 flex items-start gap-2">
            <Badge mark="a" color={colors[4]} />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-7">
                to a State or Union Territory in Region &quot;B&quot; or to any office (not being a Central Government
                office) in such State or Union Territory shall ordinarily be in Hindi and if any communication is issued
                to any of them in English, it shall be accompanied by a Hindi translation thereof;
              </p>
              <p className="mt-3 border-l-4 border-violet-500 pl-4 text-[15px] leading-7">
                Provided that if any such State or Union Territory desires the communications of any particular class or
                category or those intended for any of its offices, to be sent for a period specified by the Government
                of the State or Union Territory concerned, in English, or in Hindi with a translation in the other
                language, such communication shall be sent in that manner;
              </p>
            </div>
          </div>
          <Items
            items={[
              {
                mark: 'b',
                text: 'to any person in a State or Union Territory of Region "B" may be either in Hindi or English.',
              },
            ]}
            color={colors[4]}
          />
          <p className="mt-3 text-[15px] leading-7">
            Communications from a Central Government office to State or Union Territory in Region&quot;C&quot; or to any
            office (not being a Central Government office) or person in such State shall be in English.
          </p>
          <p className="mt-3 text-[15px] leading-7">
            Notwithstanding anything contained in sub-rules (1) and (2), communications from a Central Government office
            in Region &quot;C&quot; to a State or Union Territory of Region &quot;A&quot; or Region &quot;B&quot; or to
            any office (not being a Central Government office) or person in such State may be either in Hindi or in
            English.
          </p>
          <p className="mt-3 border-l-4 border-violet-500 pl-4 text-[15px] leading-7">
            Provided that communications in Hindi shall be in such proportion as the Central Government may, having
            regard to the number of persons having working knowledge of Hindi in such offices, the facilities for
            sending communications in Hindi and matters incidental thereto determine from time to time.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-amber-800">Rule 4</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">
            Communications between Central Government Offices
          </h3>
          <Items
            items={[
              {
                mark: '1',
                text: 'Between one Ministry or Department of the Central Government and another may be in Hindi or in English;',
              },
              {
                mark: '2',
                text: 'Between one Ministry or Department of the Central Government and attached or subordinate offices situated in Region "A", shall be in Hindi and in such proportion as the Central Government may, having regard to the number of persons having a working knowledge of Hindi in such offices, the facilities for sending communications in Hindi and matters incidental thereto, determine from time to time;',
              },
              {
                mark: '3',
                text: 'Between Central Government offices situated in Region "A", other than those specified in clause (a) or clause (b), shall be in Hindi;',
              },
            ]}
            color={colors[3]}
          />
          <div className="mt-3 flex items-start gap-2">
            <Badge mark="4" color={colors[3]} />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-7">
                Between Central Government offices situated in Region &quot;A&quot; and offices in Region &quot;B&quot;
                or Region &quot;C&quot; may be in Hindi or in English:
              </p>
              <p className="mt-3 border-l-4 border-amber-500 pl-4 text-[15px] leading-7">
                Provided that these communications shall be in Hindi in such proportion as the Central Government may,
                having regard to the number of persons having working knowledge of Hindi in such offices, the facilities
                for sending communications in Hindi and matters incidental thereto, determine from time to time:
              </p>
            </div>
          </div>
          <div className="mt-3 flex items-start gap-2">
            <Badge mark="5" color={colors[3]} />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-7">
                Between Central Government offices situated in Region &quot;B&quot; or Region &quot;C&quot; may be in
                Hindi or English;
              </p>
              <p className="mt-3 border-l-4 border-amber-500 pl-4 text-[15px] leading-7">
                Provided that these communications shall be in Hindi in such proportion as the Central Government may,
                having regard to the number of persons having working knowledge of Hindi in such offices, the facilities
                for sending communications in Hindi and matters incidental thereto, determine from time to time;
              </p>
              <p className="mt-3 border-l-4 border-amber-500 pl-4 text-[15px] leading-7">
                Provided that a translation of such communication in the other language shall:-
              </p>
              <div className="border-l-4 border-amber-500 pl-4">
                <Items
                  items={[
                    {
                      mark: 'i',
                      text: 'Where that communication is addressed to an office in Region "A" or Region "B", be provided, if necessary, at the receiving end;',
                    },
                    {
                      mark: 'ii',
                      text: 'Where the communication is addressed to an office in Region "C", be provided alongwith such communication;',
                    },
                  ]}
                  color={colors[6]}
                />
              </div>
              <p className="mt-3 border-l-4 border-amber-500 pl-4 text-[15px] leading-7">
                Provided further that no such translation in the other language shall be required to be provided if the
                communication is addressed to a notified office.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-cyan-800">Rule 5</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">
            Replies to communications received in Hindi
          </h3>
          <p className="mt-3 text-[15px] leading-7">
            Notwithstanding anything contained rules 3 and 4, communications from a Central Government office in reply
            to communications in Hindi shall be in Hindi.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-teal-800">Rule 6</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">Use of both Hindi and English</h3>
          <p className="mt-3 text-[15px] leading-7">
            Both Hindi and English shall be used for all documents referred to in sub-section (3) of section 3 of the
            Act and it shall be the responsibility of the persons signing such documents to ensure that such documents
            are made, executed or issued both in Hindi and in English.
          </p>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-orange-800">Rule 7</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">Application, representations etc.</h3>
          <Items items={rule7} color={colors[6]} />
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-rose-800">Rule 8</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">Noting in Central Government offices</h3>
          <Items items={rule8} color={colors[0]} />
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-fuchsia-800">Rule 9</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">Proficiency in Hindi</h3>
          <p className="mt-3 text-[15px] leading-7">An employee shall be deemed to possess proficiency in Hindi if:-</p>
          <Items items={rule9} color={colors[8]} />
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-sky-800">Rule 10</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">Working knowledge of Hindi</h3>
          <div className="mt-3 flex items-start gap-2">
            <Badge mark="1" color={colors[1]} />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-7">
                An employee shall be deemed to have acquired a working knowledge of Hindi —
              </p>
              <div className="mt-3 flex items-start gap-2">
                <Badge mark="a" color={colors[5]} />
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] leading-7">If he has passed —</p>
                  <div className="border-l-4 border-cyan-600 pl-4">
                    <Items items={rule10Passed} color={colors[7]} />
                  </div>
                </div>
              </div>
              <Items
                items={[
                  {
                    mark: 'b',
                    text: 'if he declares himself to have acquired such knowledge in the form annexed to these rules.',
                  },
                ]}
                color={colors[5]}
              />
            </div>
          </div>
          <Items
            items={[
              {
                mark: '2',
                text: 'The Staff of a Central Government office shall ordinarily be deemed to have acquired a working knowledge of Hindi if eighty per cent of the Staff working therein have acquired such knowledge.',
              },
              {
                mark: '3',
                text: 'The Central Government or any officer specified in this behalf by the Central Government may determine whether the staff of a Central Government office has acquired a working knowledge of Hindi.',
              },
            ]}
            color={colors[1]}
          />
          <div className="mt-3 flex items-start gap-2">
            <Badge mark="4" color={colors[1]} />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-7">
                The names of the Central Government offices, the staff whereof have acquired a working knowledge of
                Hindi, shall be notified in the Official Gazette:
              </p>
              <p className="mt-3 border-l-4 border-sky-500 pl-4 text-[15px] leading-7">
                Provided that the Central Government may, if it is of opinion that the percentage of the staff working
                in a notified office and having a working knowledge of Hindi has gone below the percentage specified in
                sub-rule (2) from any date, it may, by notification in the Official Gazette, declare that the said
                office shall cease to be a notified office from that date.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-emerald-800">Rule 11</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">
            Manuals, Codes, other procedural literature, articles of Stationery, etc.
          </h3>
          <Items
            items={[
              {
                mark: '1',
                text: 'The forms and headings of registers used in any Central Government office shall be in Hindi and in English.',
              },
            ]}
            color={colors[2]}
          />
          <div className="mt-3 flex items-start gap-2">
            <Badge mark="2" color={colors[2]} />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-7">
                All name-plates, sign-boards, letter-heads and inscriptions on envelopes and other items of stationery
                written, printed or inscribed for use in any Central Government office, shall be in Hindi and in
                English:
              </p>
              <p className="mt-3 border-l-4 border-emerald-500 pl-4 text-[15px] leading-7">
                Provided that the Central Government may, if it is considered necessary to do by general or special
                order exempt any Central Government office from all or any of the provisions of this rule.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-violet-800">Rule 12</h2>
          <h3 className="mt-2 text-[15px] font-semibold leading-7 text-slate-900">Responsibility for Compliance</h3>
          <div className="mt-3 flex items-start gap-2">
            <Badge mark="1" color={colors[4]} />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] leading-7">
                It shall be the responsibility of the administrative head of each Central Government office
              </p>
              <div className="border-l-4 border-violet-500 pl-4">
                <Items items={rule12Checks} color={colors[8]} />
              </div>
            </div>
          </div>
          <Items
            items={[
              {
                mark: '2',
                text: 'The Central Government may from time to time issue such directions to its employees and offices as may be necessary for the due compliance of the provisions of the Act and these rules.',
              },
            ]}
            color={colors[4]}
          />
        </section>
        <BackToOfficialLanguageAct />
      </div>
    </div>
  )
}
