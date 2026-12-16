import BackToOfficialLanguageAct from '@/components/official-language/BackToOfficialLanguageAct'

export const metadata = {
  title: 'Official Language Incentive Schemes | AOM Adda',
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

function Badge({ mark, color }: { mark: string; color: string }) {
  const serif = /^[IVX]+$/.test(mark) || mark === 'Ist' || mark === 'IInd' || mark === 'IIIrd'
  return (
    <span
      className={`mt-0.5 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold whitespace-nowrap text-white ${serif ? 'font-serif' : ''} ${color}`}
    >
      {mark}
    </span>
  )
}

type Item = {
  mark?: string
  title: string
  lines?: string[]
  children?: Item[]
}

function Items({ items }: { items: Item[] }) {
  return (
    <ol className="space-y-4">
      {items.map((item, index) => (
        <li key={`${item.mark ?? 'line'}-${item.title}`} className="flex items-start gap-2">
          {item.mark ? <Badge mark={item.mark} color={colors[(index + 1) % colors.length]} /> : null}
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-semibold leading-7 text-slate-900">{item.title}</p>
            {item.lines || item.children ? (
              <div className="mt-2 space-y-2 border-l-4 border-slate-200 pl-4">
                {item.lines?.map((line) => (
                  <p key={line} className="text-[15px] leading-7">
                    {line}
                  </p>
                ))}
                {item.children ? <Items items={item.children} /> : null}
              </div>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

const sections: { mark: string; title: string; items: Item[] }[] = [
  {
    mark: 'I',
    title: 'For doing work in Hindi',
    items: [
      {
        mark: '1',
        title: 'Individual Cash Award Scheme (Railway Board Award)',
        lines: [
          '(Total number of Awards – 134, for South Central Railway - 8)',
          'Awards given to: From Clerical Grade Staff to Selection Grade Officers',
          'For Hindi Speaking Staff/Officers: 75% work to be done in Hindi - 3,000/- + Certificate',
          'For Non Hindi Speaking Staff/Officers: 50% work to be done in Hindi - 3,000/- + Certificate',
        ],
      },
      {
        mark: '2',
        title: "GM's Individual Cash Award @ Zonal Railway Level",
        children: [
          {
            mark: '1',
            title: 'Awards given to: From Clerical Grade Staff to Junior Admn. Grade Officers',
            lines: [
              'Number of Awards: Officers (10)',
              'Amount: 2,000/- + Certificate',
              'Eligibility: Maximum & Commendable Work in Hindi',
            ],
          },
          {
            mark: '2',
            title: 'Number of Awards: Employees (30)',
            lines: ['Amount: 1,800/- + Certificate'],
          },
        ],
      },
      {
        mark: '3',
        title: 'Collective Cash Award (for departments in Hqrs., Divisions & Workshops)',
        children: [
          {
            mark: 'Ist',
            title: 'Prize',
            lines: ['Amount: 12,000/-', '6 Employees, 2,000/- to each'],
          },
          {
            mark: 'IInd',
            title: 'Prize',
            lines: ['Amount: 8,000/-', '5 Employees, 1,600/- to each'],
          },
          {
            mark: 'IIIrd',
            title: 'Prize',
            lines: ['Amount: 6,000/-', '5 Employees, 1,200/- to each'],
          },
        ],
      },
      {
        mark: '4',
        title: 'Home Ministry Awards',
        children: [
          {
            mark: 'Ist',
            title: 'Prize (2)',
            lines: [
              'Amount: 5,000/-',
              '20,000 words in financial year by Staff/Officers in A & B regions and 10,000 words by Staff/Officers in C regions.',
            ],
          },
          {
            mark: 'IInd',
            title: 'Prize (3)',
            lines: ['Amount: 3,000/-'],
          },
          {
            mark: 'IIIrd',
            title: 'Prize (5)',
            lines: ['Amount: 2,000/-'],
          },
        ],
      },
      {
        mark: '5',
        title: 'Officers giving dictations in Hindi (Two Officers)',
        children: [
          {
            mark: '5.1',
            title: 'Annual limit for officers whose mother tongue is Hindi: 20,000 words (Award Rs. 5,000/-)',
          },
          {
            mark: '5.2',
            title: 'Annual limit for Non Hindi officers: 10,000 words (Award Rs. 5,000/-)',
          },
        ],
      },
      {
        mark: '6',
        title:
          'Awards for Officers – for Outstanding Contribution towards Rajbhasha Implementation in Zonal Railway/Production/Workshop/ Units',
        children: [
          {
            title: 'Kamalapathi Tripathi Rajbhasha Gold Medal',
            lines: [
              'Eligibility: GM and equivalent rank grade Officer',
              'No. of Awards: 01',
              'Amount: 10,000/-',
            ],
          },
          {
            title: 'Rail Mantri Rajbhasha Silver Medal',
            lines: ['Eligibility: SAG/ HAG Grade Officers', 'No. of Awards: 30', 'Amount: 8,000/-'],
          },
        ],
      },
      {
        mark: '7',
        title: 'Rajbhasha Shields by Railway Board',
        children: [
          {
            mark: '1',
            title: 'Zonal Railway',
            children: [
              {
                mark: 'Ist',
                title: 'Prize',
                lines: [
                  'For Region A & B: Rail Mantri Rajbhasha Running Shield',
                  'For region C: Rail Mantri Rajbhasha Running Shield',
                ],
              },
              {
                mark: 'IInd',
                title: 'Prize',
                lines: [
                  'For Region A & B: Rail Mantri Rajbhasha Running Trophy',
                  'For region C: Rail Mantri Rajbhasha Running Trophy',
                ],
              },
            ],
          },
          {
            mark: '2',
            title: 'Adarsh Mandal',
            lines: [
              'For Region A & B: Acharya Mahavir Prasad Chal Vaijayanti',
              'For region C: Acharya Raghuvir Prasad Chal Vaijayanti',
            ],
          },
          {
            mark: '3',
            title: 'Adarsh Station/ Office/ Workshop',
            lines: [
              'For Region A & B: Rail Mantri Rajbhasha Shield + 14,000/-',
              'For region C: Rail Mantri Rajbhasha Shield + 14,000/-',
            ],
          },
          {
            mark: '4',
            title: 'Adarsh Unit',
            children: [
              {
                mark: 'Ist',
                title: 'Prize',
                lines: [
                  'For Region A & B: Rail Mantri Rajbhasha Shield + 14,000/-',
                  'For region C: Rail Mantri Rajbhasha Running Shield + 14,000/-',
                ],
              },
              {
                mark: 'IInd',
                title: 'Prize',
                lines: [
                  'For Region A & B: Shiv Sagar Mishra Chal Vaijayanti Shield',
                  'For region C: Rail Mantri Rajbhasha Running Trophy',
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    mark: 'II',
    title: 'For Hindi Competition',
    items: [
      {
        mark: '1',
        title: 'Rail Yatra Vritant Award',
        lines: [
          'All Indian citizen including Railway employees can participate in this scheme by sharing their suggestions and experiences of train journey on Indian Railways and to promote the use of Hindi on Indian Railway.',
        ],
        children: [
          { mark: '1st', title: 'Prize (1): 10,000/-' },
          { mark: '2nd', title: 'Prize (1): 8,000/-' },
          { mark: '3rd', title: 'Prize (1): 6,000/-' },
          { title: 'Consolation Prize (5): 4,000/-' },
        ],
      },
      {
        mark: '2',
        title: 'Rail Hindi Essay Writing Competition - On Railway Subject by railway Staff and Officers',
        children: [
          {
            mark: 'Ist',
            title: 'Prize',
            lines: ['Officer: 01 Prize - 6,000/-', 'Employee: 01 Prize - 6,000/-'],
          },
          {
            mark: 'IInd',
            title: 'Prize',
            lines: ['Officer: 01 Prize - 4,000/-', 'Employee: 01 Prize - 4,000/-'],
          },
        ],
      },
      {
        mark: '3',
        title: 'Hindi Drama Competition: Awards in 23 Categories @ All India Railway Level',
        children: [
          { mark: '1st', title: 'Prize (1): 5,000/-' },
          { mark: '2nd', title: 'Prize (1): 4,000/-' },
          { mark: '3rd', title: 'Prize (1): 3,000/-' },
          { title: 'Consolation Prize (5): 2,000/-' },
          { title: 'Other Categories (15): Each 1,000/-' },
        ],
      },
      {
        mark: '4',
        title: 'Hindi Essay, Elocution, Noting and Drafting Competition',
        lines: ['(10% BONUS Marks for Non-Hindi Speaking participants)'],
        children: [
          {
            mark: '1st',
            title: 'Prize',
            lines: ['Zonal Level: 2,500/- (1 Prize)', 'Board level: 5,000/- (1 Prize)'],
          },
          {
            mark: '2nd',
            title: 'Prize',
            lines: ['Zonal Level: 2,000/- (1 Prize)', 'Board level: 4,000/- (1 Prize)'],
          },
          {
            mark: '3rd',
            title: 'Prize',
            lines: ['Zonal Level: 1,500/- (1 Prize)', 'Board level: 3,000/- (1 Prize)'],
          },
          {
            title: 'Consolation Prize',
            lines: ['Zonal Level: 1,000/- (3 Prizes)', 'Board level: 2,500/- (5 Prizes)'],
          },
        ],
      },
      {
        mark: '5',
        title: 'All India Rail Hindi Quiz Competition (For Railway staff only.)',
        children: [
          { mark: '1st', title: 'Prize (1): 6,000/-' },
          { mark: '2nd', title: 'Prize (1): 4,500/-' },
          { mark: '3rd', title: 'Prize (1): 3,000/-' },
          { title: 'Consolation Prize (1): Certificate' },
        ],
      },
    ],
  },
  {
    mark: 'III',
    title: 'For Hindi Training',
    items: [
      {
        mark: '1',
        title: 'Cash Award On passing Prabodh, Praveen, Pragya and Parangat',
        children: [
          {
            title: 'More than 55%',
            lines: [
              'Prabodh (Vth Class): 1,000/-',
              'Praveen (VIIIth Class): 1,500/-',
              'Pragya (Xth Class): 2,000/-',
              'Parangat: 4,000/-',
            ],
          },
          {
            title: 'More than 60%',
            lines: [
              'Prabodh (Vth Class): 2,000/-',
              'Praveen (VIIIth Class): 3,000/-',
              'Pragya (Xth Class): 4,000/-',
              'Parangat: 7,000/-',
            ],
          },
          {
            title: 'More than 70%',
            lines: [
              'Prabodh (Vth Class): 4,000/-',
              'Praveen (VIIIth Class): 4,500/-',
              'Pragya (Xth Class): 6,000/-',
              'Parangat: 10,000/-',
            ],
          },
        ],
      },
      {
        mark: '2',
        title: 'Cash Award on passing Hindi Typing and Stenography Exams',
        lines: [
          'Typing: More than 90% | Stenography: More than 88% - 2,000/-',
          'Typing: More than 95% | Stenography: More than 92% - 4,000/-',
          'Typing: More than 97% | Stenography: More than 95% - 6,000/-',
        ],
      },
      {
        mark: '3',
        title: 'Personnel Pay (Increment) on passing Hindi exams',
        children: [
          {
            mark: '→',
            title:
              'An amount equal to one increment for 12 months on passing Prabodh / Praveen / Pragya / Hindi Typing exams.',
          },
          {
            mark: '→',
            title:
              'For Stenographers - personal pay equal in amount to two increments for the first 12 months and one for the next 12 months on passing Hindi Stenography examination. (For Gazetted – 75% marks and for Non Gazetted -70% marks required.)',
          },
        ],
      },
      {
        mark: '4',
        title:
          'Lumpsum Award on passing Prabodh/Praveen / Pragya/ Stenography/ Typing exams by own efforts',
        lines: [
          'Prabodh: Rs. 3,500/-',
          'Praveen: Rs. 4,000/-',
          'Pragya: Rs. 6,000/-',
          'Hindi Typing: Rs. 4,000/-',
          'Hindi Stenography: Rs. 7,500/-',
        ],
      },
    ],
  },
  {
    mark: 'IV',
    title: 'For Creative Skills in Hindi',
    items: [
      {
        mark: '1',
        title: 'Rajbhasha Keerti Puraskar for OL Implementation',
        lines: [
          'Earlier: Indira Gandhi Puraskar Yojana. From 2015-16, with expanded scope, renamed as Rajbhasha Kirti Puraskar Yojna.',
          'Under this award scheme neither Cash Prizes nor individual awards are given. This award is given for implementing Rajbhasha in best form with all total 35 shields in the following categories –',
        ],
        children: [
          { mark: '1', title: 'Ministries/departments (06)' },
          { mark: '2', title: 'Public Sector Undertakings (09)' },
          { mark: '3', title: 'Board/autonomous/ Govt. Body/Trust (09)' },
          { mark: '4', title: 'Nationalized Banks (06)' },
          { mark: '5', title: 'Hindi Magazine (06)' },
        ],
      },
      {
        mark: '2',
        title: 'Rajbhasha Gaurav Puraskar Scheme for Gyan – Vigyan Maulik Pustak Lekhan',
        lines: [
          'This award was started from 2015 - 16 to promote Hindi by writing original books on the following subjects/ categories by all Indian Citizen -',
        ],
        children: [
          {
            mark: '1',
            title: 'Science and Technical subjects',
            lines: [
              'Engineering, Electronics, Computer Science, Physics, Biology, Energy, Space, Medicine, Chemical Science, Information Technology, Management & Psychology. Contemporary subjects like Liberalization, Globalization, Consumerism, Human Rights, Pollution.',
            ],
            children: [
              { mark: '1st', title: 'Prize (1): Rs. 2 Lakh' },
              { mark: '2nd', title: 'Prize (1): Rs. 1.25 Lakh' },
              { mark: '3rd', title: 'Prize (1): Rs. 75,000/-' },
            ],
          },
          {
            mark: '2',
            title: 'Legal Science, Police, Criminal Science Research and Police Administration',
            children: [
              { mark: '1st', title: 'Prize (1): Rs. 1.50 Lakh' },
              { mark: '2nd', title: 'Prize (1): Rs. 1.0 Lakh' },
            ],
          },
          {
            mark: '3',
            title: 'Culture, Religion, Art, Heritage',
            children: [
              { mark: '1st', title: 'Prize (1): Rs. 1.50 Lakh' },
              { mark: '2nd', title: 'Prize (1): Rs. 1.0 Lakh' },
            ],
          },
          {
            mark: '4',
            title: 'Law',
            children: [
              { mark: '1st', title: 'Prize (1): Rs. 1.50 Lakh' },
              { mark: '2nd', title: 'Prize (1): Rs. 1.0 Lakh' },
            ],
          },
        ],
      },
      {
        mark: '3',
        title:
          'Lal Bahadur Shastri Takniki Maulik Lekhan Award for writing original books on Technical subjects in Hindi by technical Staff of Railway',
        children: [
          { mark: '1st', title: 'Prize (1): 20,000/-' },
          { mark: '2nd', title: 'Prize (1): 10,000/-' },
          { mark: '3rd', title: 'Prize (1): 7,000/-' },
        ],
      },
      {
        mark: '4',
        title: 'Prem Chand Award (for Story/ Drama/ Novel or any other prose)',
        children: [
          { mark: '1st', title: 'Prize (1): 20,000/-' },
          { mark: '2nd', title: 'Prize (1): 10,000/-' },
          { mark: '3rd', title: 'Prize (1): 7,000/-' },
        ],
      },
      {
        mark: '5',
        title: 'Maithili Sharan Gupta Award (for Poetry/Ghazal Collection)',
        children: [
          { mark: '1st', title: 'Prize (1): 20,000/-' },
          { mark: '2nd', title: 'Prize (1): 10,000/-' },
          { mark: '3rd', title: 'Prize (1): 7,000/-' },
        ],
      },
    ],
  },
  {
    mark: 'V',
    title: 'Honorarium for doing Other Hindi duties',
    items: [
      { mark: '1', title: 'Hindi Dealing Clerk: Rs. 600/- pm' },
      { mark: '2', title: 'Hindi Librarian: Rs. 1,000/- pm' },
      {
        mark: '3',
        title: 'Stenography in Hindi: Rs. 240/- pm',
        lines: ['(daily 05 pages Dictation in Hindi)'],
      },
      {
        mark: '4',
        title: 'Typing in Hindi: Rs. 160/- pm',
        lines: ['(daily 05 pages typing in Hindi)'],
      },
    ],
  },
]

export default function OfficialLanguageIncentiveSchemesPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="rounded-2xl bg-linear-to-r from-sky-600 via-indigo-600 to-violet-600 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
            Official Language Incentive Schemes
          </h1>
        </header>

        {sections.map((section) => (
          <section
            key={section.mark}
            className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="flex items-start gap-2">
              <Badge mark={section.mark} color={colors[(sections.indexOf(section) + 1) % colors.length]} />
              <h2 className="text-lg font-semibold leading-7 text-sky-800">{section.title}</h2>
            </div>
            <div className="mt-5">
              <Items items={section.items} />
            </div>
          </section>
        ))}
        <BackToOfficialLanguageAct />
      </div>
    </div>
  )
}
