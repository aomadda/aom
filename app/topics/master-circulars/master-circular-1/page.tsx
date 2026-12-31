import Link from 'next/link'
import type { ReactNode } from 'react'

export const metadata = {
  title: 'Master Circular - 1 | AOM Adda',
}

const markerTone = {
  rose: 'bg-rose-600 text-white',
  sky: 'bg-sky-600 text-white',
  violet: 'bg-violet-600 text-white',
  emerald: 'bg-emerald-600 text-white',
  amber: 'bg-amber-600 text-white',
  cyan: 'bg-cyan-700 text-white',
  orange: 'bg-orange-600 text-white',
  indigo: 'bg-indigo-600 text-white',
  teal: 'bg-teal-700 text-white',
  fuchsia: 'bg-fuchsia-700 text-white',
} as const

type Tone = keyof typeof markerTone

const lineTone: Record<Tone, string> = {
  rose: 'bg-rose-400/35',
  sky: 'bg-sky-400/35',
  violet: 'bg-violet-400/35',
  emerald: 'bg-emerald-400/35',
  amber: 'bg-amber-400/35',
  cyan: 'bg-cyan-400/35',
  orange: 'bg-orange-400/35',
  indigo: 'bg-indigo-400/35',
  teal: 'bg-teal-400/35',
  fuchsia: 'bg-fuchsia-400/35',
}

const headingTone: Record<Tone, string> = {
  rose: 'text-rose-800',
  sky: 'text-sky-800',
  violet: 'text-violet-800',
  emerald: 'text-emerald-800',
  amber: 'text-amber-800',
  cyan: 'text-cyan-800',
  orange: 'text-orange-800',
  indigo: 'text-indigo-800',
  teal: 'text-teal-800',
  fuchsia: 'text-fuchsia-800',
}

function ListMark({
  label,
  tone,
  connect = false,
  wide = false,
}: {
  label: string
  tone: Tone
  connect?: boolean
  wide?: boolean
}) {
  return (
    <div className={`relative flex shrink-0 justify-center ${wide ? 'w-16' : 'w-14'}`}>
      {connect ? <span className={`absolute top-10 bottom-0 w-px ${lineTone[tone]}`} aria-hidden /> : null}
      <span
        className={`relative z-10 inline-flex h-9 items-center justify-center rounded-full px-2.5 text-[10px] font-extrabold tracking-tight shadow-md ring-1 ${wide ? 'min-w-16' : 'min-w-12'} ${markerTone[tone]}`}
      >
        {label}
      </span>
    </div>
  )
}

function StepList({
  items,
  tone,
}: {
  items: { mark: string; text: ReactNode }[]
  tone: Tone
}) {
  return (
    <ol className="mt-3">
      {items.map((item, index) => (
        <li key={`${item.mark}-${index}`} className="flex gap-3 pb-3 last:pb-0 sm:gap-4">
          <ListMark label={item.mark} tone={tone} connect={index < items.length - 1} wide />
          <div className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] leading-7 text-slate-800">
            {item.text}
          </div>
        </li>
      ))}
    </ol>
  )
}

function Card({ children }: { children: ReactNode }) {
  return (
    <section className="mt-5 rounded-2xl border border-slate-200 bg-white px-4 py-5 shadow-sm sm:px-6">
      {children}
    </section>
  )
}

function H2({ children, tone }: { children: ReactNode; tone: Tone }) {
  return <h2 className={`text-lg font-bold sm:text-xl ${headingTone[tone]}`}>{children}</h2>
}

function H3({ children, tone }: { children: ReactNode; tone: Tone }) {
  return <h3 className={`mt-4 text-base font-bold ${headingTone[tone]}`}>{children}</h3>
}

function P({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-[15px] leading-7 text-slate-800">{children}</p>
}

function Cite({ children }: { children: ReactNode }) {
  return (
    <p className="mt-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs leading-6 text-slate-600">
      {children}
    </p>
  )
}

function Note({ children, tone = 'amber' }: { children: ReactNode; tone?: Tone }) {
  const styles: Record<Tone, string> = {
    amber: 'border-amber-200 bg-amber-50 text-amber-900',
    rose: 'border-rose-200 bg-rose-50 text-rose-900',
    sky: 'border-sky-200 bg-sky-50 text-sky-900',
    emerald: 'border-emerald-200 bg-emerald-50 text-emerald-900',
    violet: 'border-violet-200 bg-violet-50 text-violet-900',
    cyan: 'border-cyan-200 bg-cyan-50 text-cyan-900',
    orange: 'border-orange-200 bg-orange-50 text-orange-900',
    indigo: 'border-indigo-200 bg-indigo-50 text-indigo-900',
    teal: 'border-teal-200 bg-teal-50 text-teal-900',
    fuchsia: 'border-fuchsia-200 bg-fuchsia-50 text-fuchsia-900',
  }

  return (
    <div className={`mt-4 rounded-2xl border px-4 py-3 text-[15px] leading-7 ${styles[tone]}`}>
      {children}
    </div>
  )
}

const MasterCircular1Page = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link href="/topics/master-circulars" className="text-sm font-semibold text-violet-700 hover:text-violet-800">
          Master Circulars
        </Link>

        <header className="mt-4 rounded-2xl bg-linear-to-r from-violet-600 via-purple-600 to-indigo-700 px-6 py-7 shadow-md sm:px-8">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
            Scouts activities on Indian Railways – Master Circular - 1
          </h1>
        </header>

        <Card>
          <H2 tone="violet">1.</H2>
          <P>
            Pursuant to the issue of the Master Circular No.1/90, dated 20.08.1990, instructions have been amended and
            several new orders issued on the policy regarding Scouting activities on Indian Railways. The question of
            updating the Master Circular was under consideration of the Ministry of Railways and now, it has been decided
            to issue the updated Master Circular.
          </P>
        </Card>

        <Card>
          <H2 tone="indigo">2.</H2>
          <P>
            At the outset, it is mentioned that the Scouts and Guides movement, which is a world-wide one, aims at
            building character and inculcating a sense of discipline in those who joined the organization. These, in
            fact, are the very qualities expected of those engaged in Public Service, but are sadly lacking now-a-days,
            both among public servants and among the public. A large number of Railway staff come in contact with public.
            Their courteous behaviour towards the users and uprightness in dealing will go a long way in building the
            Railway’s image. As such, those who have gone through the scout movement are likely to prove more effective
            as Railwaymen in the day-to-day discharge of their duties.
          </P>
        </Card>

        <Card>
          <H2 tone="sky">3.</H2>
          <P>
            In order to give impetus to the Scouts and Guides Movement on the Indian Railways, the Ministry of Railways
            (Railway Board) have given/ provided the following concessions/ facilities.
          </P>

          <H3 tone="emerald">Leave:</H3>
          <StepList
            tone="emerald"
            items={[
              {
                mark: '(a)',
                text: (
                  <>
                    Grant of Special Casual Leave for Railway Servants including Apprentices and trainees, who are Boy
                    Scouts or Rover Scouts for attending training camps or rallies or when engaged under instructions
                    from their scouts authorities, etc. within the country or outside India within the prescribed limit
                    of 30 days in a calendar year.
                    <Cite>
                      [Nos.5926-F, dated 23.11.1940, E(W)57WE6-30, dated 22.11.1957 and E(W)58WE6-6, dated 23.05.1958]
                    </Cite>
                  </>
                ),
              },
              {
                mark: '(b)',
                text: (
                  <>
                    In respect of Leader Trainers/ Assistant Leader Trainees whose services are utilized for imparting
                    training to Scouts/ guides may be granted Special Casual Leave to the extent of 45 days in a calendar
                    year. In case leave in a calendar year is required beyond this ceiling limit of 45 days, the same
                    should be referred to the Railway Board.
                    <Cite>[No.E(W)86WE6-3, dated 04.12.1986]</Cite>
                  </>
                ),
              },
              {
                mark: '(c)',
                text: (
                  <>
                    Period of absence of Railway employees on account of injuries sustained by them while on Special
                    Casual Leave granted for scouting duties for which they are required to be hospitalized also
                    regularized as Special Casual Leave within the overall limit of 30 days/ 45 days, as the case may be,
                    in a calendar year as per (a) and (b) above respectively.
                    <Cite>[No.E(W)83SP1-4, dated 12.08.1983]</Cite>
                  </>
                ),
              },
              {
                mark: '(d)',
                text: (
                  <>
                    Special Casual Leave is permitted to be combined with Casual Leave or recorded leave on scout duties
                    but when regularly is sanctioned in combination which Special Casual Leave, Casual Leave cannot be
                    combined.
                    <Cite>[No.E(W)80WE6-2, dated 05.01.1983]</Cite>
                  </>
                ),
              },
            ]}
          />

          <H3 tone="cyan">Passes:</H3>
          <StepList
            tone="cyan"
            items={[
              {
                mark: '(a)',
                text: (
                  <>
                    Free Special Passes are issued to scouts/ guides on scouting duties for their rail journeys.
                    <Cite>[No.5926-F, dated 23.11.1940 and E(W)57WE6-30, dated 22.11.1957]</Cite>
                  </>
                ),
              },
              {
                mark: '(b)',
                text: (
                  <>
                    Special Passes are issued to the bonafide family members of Railway employees who are appointed as
                    the office bearers of the State Association and also to those who enroll themselves as Rover,
                    Rangers, Cubs, Bulbuls, Scouts & Guides. These are issued for attending training camps or rallies or
                    when engaged on other scouting activities. Such passes are also issued over Railways other than Home
                    Railway when camps, rallies, etc. are arranged at places served by other Railways.
                    <Cite>[No.E(W)57WE6-13, dated 14.12.1957]</Cite>
                  </>
                ),
              },
              {
                mark: '(c)',
                text: (
                  <>
                    The Passes issued should be of the same class to which the employee concerned is normally entitled
                    to.
                    <Cite>[No.E(W)57WE6-13, dated 14.12.1957]</Cite>
                  </>
                ),
              },
              {
                mark: '(d)',
                text: (
                  <>
                    Commissioner of Scouts and Guides when required to travel on scouts duties are eligible for the
                    concession of First Class Passes regardless of their entitlement in their individual capacity. Duty
                    Card Passes to SOCs and STCs of all Railways states may be allowed with the personal approval of the
                    concerned General Manager, subject of fulfillment of other terms and conditions prescribed in the
                    Railway Servants (Pass) Rules, 1986.
                    <Cite>[No.E(W)65WE6-23, dated 26.04.1966 and E(W)2016/RSGB/8, dated 06.01.2017]</Cite>
                  </>
                ),
              },
              {
                mark: '(e)',
                text: (
                  <>
                    Railways have powers to issue First Class Special Complementary Cheque Passes not exceeding three
                    sets per year to the retired Railway employees on the recommendations of the CPO and the Railway
                    State Chief Commissioner for Scouts and Guides from the station of/ nearest their residence to the
                    stations of/ nearest the training camps and back subject to fulfilling the following conditions:-
                    <StepList
                      tone="teal"
                      items={[
                        {
                          mark: '(i)',
                          text: 'He/ she had been an office bearer of the Railways Scouts Organization or had been an active worker for a period of at least five years assisting Railway Administration in organizing training camps for imparting training, etc.;',
                        },
                        {
                          mark: '(ii)',
                          text: 'He/ she would be at least a President Scout/ Guide or Himalayan wood Badge Holder; and',
                        },
                        {
                          mark: '(iii)',
                          text: 'A certificate is given by the Railway State Chief Commissioner that the presence of the retired Railway official concerned is absolutely essential and no suitable person of his/ her qualifications or calibre is available for imparting training to the Railway employees.',
                        },
                      ]}
                    />
                    <Note tone="cyan">
                      Note: These powers are to be exercised only by the General Manager/ Additional General Managers and
                      not to be re-delegated.
                    </Note>
                    <Cite>[No.E(W)84PS5-81/1, dated 22.01.1985]</Cite>
                  </>
                ),
              },
            ]}
          />

          <H3 tone="orange">TA/DA to Railway employees on Scouting duties:</H3>
          <StepList
            tone="orange"
            items={[
              {
                mark: '(a)',
                text: 'TA/DA as on tour at the rate appropriate to the pay of employees subject to a maximum of 15 days in a calendar year paid to scouts/ guides/ adult leaders/ commissioners/ rovers/ rangers for the following activities:',
              },
              {
                mark: '(b)',
                text: 'When deputed to attend training camps/ courses organized by the State/ Distt. Scout Association, Himalayan Wood Badge Training course or for imparting training to children, Scouts/ Guides/ Rovers/ Rangers.',
              },
              {
                mark: '(c)',
                text: 'When deputed to assist the Railway Administration in Supplementing Railway’s efforts during Melas, Festivals, Accidents, Natural Calamities like floods, cyclones, breaches, etc.',
              },
              {
                mark: '(d)',
                text: 'Scouts/ Guides officials deputed to attend meeting of the State/ National Body; and',
              },
              {
                mark: '(e)',
                text: 'Railway employees who are deputed to impart training or organize major scouts/ guide events, such as rallies, jamborettes, conferences, etc. at the State or National level.',
              },
            ]}
          />
          <Note tone="orange">
            <p className="font-semibold">Note:</p>
            <StepList
              tone="amber"
              items={[
                { mark: '(i)', text: 'The expenditure on TA/DA is to be met from Revenue.' },
                {
                  mark: '(ii)',
                  text: 'Grant of 15 days TA/DA should be within the ceiling of the days 30 days/ 45 days of Special Casual Leave.',
                },
              ]}
            />
            <Cite>[No.E(W)80WE6-1, dated 27.09.1982, 07.05.1983 and E(W)84-WE6-7, dated 16.10.1984]</Cite>
          </Note>

          <H3 tone="rose">Recruitment:</H3>
          <P>The annual quota for recruitment is as under:-</P>
          <StepList
            tone="rose"
            items={[
              { mark: '•', text: 'Grade Pay Rs.1900 – 2 per Railway per year.' },
              { mark: '•', text: '– 1 Production Unit per year.' },
              { mark: '•', text: 'Grade Pay Rs.1800 – 2 per Division/ Production Unit per year.' },
            ]}
          />
          <Note tone="rose">
            Note: Northern Railway will recruit additional 1 per year in Grade Pay Rs.1900 and 2 per year in Grade Pay
            Rs.1800 who will be posted in RDSO, not to be utilized elsewhere.
          </Note>
          <Cite>[No.E(NG)II/2015/RR-2/1, dated 21.09.2015]</Cite>
        </Card>

        <Card>
          <H2 tone="amber">4.</H2>
          <P>
            The annual per capita contribution from Staff Benefit Fund for Scouts and Guides activities is Rs.22/-. The
            expenditure on scouts activities in Railway schools also should be met out of the contribution of Staff
            Benefit Fund of the respective Railways. Allotment of funds for promotion of scouts activities will be made
            by the Ministry of Railways in consultation with the apex body viz. the Railways Scouts and Guides Board.
          </P>
          <Cite>
            [No.E(W)86FU1/1, dated 14.05.1987, E(W)64-WE6/22, and 27.07.1965, E(W)82-WE6/2, dated 28.01.1984 and
            E(W)2014/FU-1/1, dated 30.07.2014]
          </Cite>
        </Card>

        <Card>
          <H2 tone="teal">5.</H2>
          <P>
            In view of the purely non-commercial nature of activities of the Bharat Scouts and Guides organization and
            the need to encourage Scouts and Guides movements, it has been decided by Railway Board to charge a nominal
            licence fee of Rs.20/- per annum only in respect of building/ structure licenced to the Bharat Scouts and
            Guides organization.
          </P>
          <Cite>[No.88LM(B)/38/Scouts, dated 18.12.1989]</Cite>
        </Card>

        <Card>
          <H2 tone="fuchsia">6.</H2>
          <P>
            Ministry of Railways have also decided that when a Railway employee acquires any qualification in the field
            of the Sorting a suitable entry should be made in his service record.
          </P>
          <Cite>[No.E(NG)I-88CR4, dated 12.05.1989]</Cite>
        </Card>

        <Card>
          <H2 tone="indigo">7.</H2>
          <P>
            Ministry of Railways (Railway Board) have set up an Apex Body called the Railways Scouts & Guides Board
            consisting of:
          </P>
          <StepList
            tone="indigo"
            items={[
              { mark: '•', text: 'Patron : Member (Staff), Railway Board' },
              { mark: '•', text: 'Chairman : Exe. Director, Estt. (IR), Railway Board' },
              { mark: '•', text: 'Treasurer : Exe. Director, Finance (E) Railway Board' },
              { mark: '•', text: 'Secretary : Director, Estt. (Welfare), Railway Board' },
              { mark: '•', text: 'Liaison Officer : Dy. Director Estt. (Welfare), Railway Board' },
            ]}
          />
          <Note tone="indigo">
            Note: The Chairman of the Apex Body shall invite one of the Railway State Chief Commissioners for Scouts and
            Guides as may be nominated by the General Counsel (consisting of the Apex Body and the Railway State Chief
            Commissioner Scouts and Guides) as a special invitee to attend the meeting of the Apex Body also known as the
            Managing Committee of the Railway Scouts & Guides Board.
          </Note>
        </Card>

        <Card>
          <H2 tone="violet">8. Objectives of the Appellate Body:</H2>
          <StepList
            tone="violet"
            items={[
              {
                mark: '(i)',
                text: 'To have a general review of the progress of scouting movements on the Indian Railways;',
              },
              {
                mark: '(ii)',
                text: 'To call for periodical reports from scouting organizations covering organizational aspects, service and training; and',
              },
              {
                mark: '(iii)',
                text: 'To oversee that the grants from the Staff Benefit Fund are properly and purposefully utilized.',
              },
            ]}
          />
        </Card>

        <Card>
          <H2 tone="sky">9. General:</H2>
          <StepList
            tone="sky"
            items={[
              {
                mark: '(i)',
                text: (
                  <>
                    Scouts & Guides should be encouraged to adopt a village near their place of work for imparting
                    training/ undertaking work on adult literacy, hygienic, civic sense, etc. including organizing
                    entertainment programmes for the benefit of local population.
                    <Cite>[No.E(W)86WE6-8, dated 07.05.1986]</Cite>
                  </>
                ),
              },
              {
                mark: '(ii)',
                text: (
                  <>
                    All necessary steps should be taken to make Scouts & Guides activities mandatory for Railway school
                    children who are not member of NCC/ NSS etc.
                    <Cite>[No.E(W)2015/RSGB/8, dated 17.07.2015]</Cite>
                  </>
                ),
              },
              {
                mark: '(iii)',
                text: (
                  <>
                    When lectures are delivered on “Staff Welfare” in Railway Staff College, Zonal Training Schools and
                    all other training institutes, the activities of the Railway Scouts organizations should be
                    highlighted so that the employees may be induced to take interest in such activities.
                    <Cite>[No.E(W)88WE6-5, dated 16.05.1988 and 09.09.1988]</Cite>
                  </>
                ),
              },
              {
                mark: '(iv)',
                text: (
                  <>
                    Railways should not de-register wards (Scouts/ Guides) of Railway servants after their retirement,
                    etc. and such wards should be allowed to continue as member of the respective Railway Scouts and
                    Guides Association of the Zonal Railways and Production Units. However, termination of the membership
                    of a Scouts/ Guide will be governed by the rules laid by the Bharat Scouts & Guides.
                    <Cite>[No.E(W)97/WE-6/11, dated 30.01.2001 and No.E(W)2012/WE-6/15, dated 21.11.2012]</Cite>
                  </>
                ),
              },
              {
                mark: '(v)',
                text: (
                  <>
                    The staff associated with Scouts/ Guides activities may be released when required by the Zonal
                    Railways’ Scouts & Guides Associations without, of course, adversely affecting Railway operations. It
                    may also be ensured that services of such stuff who have been recruited against the Scouts & Guides
                    quota should be utilized to meet the objectives behind recruitments against the quota.
                    <Cite>[No.E(W)2007/WE-6/12, dated 23.01.2008]</Cite>
                  </>
                ),
              },
              {
                mark: '(vi)',
                text: (
                  <>
                    Scouting is a voluntary activity and as such, there should be no objection to allow the married
                    son(s) or daughter(s) of a railway servant to continue with scouting/ guiding activities.
                    <Cite>[No.E(W)2012/WE-6/15, 23/27.12.2013]</Cite>
                  </>
                ),
              },
              {
                mark: '(vii)',
                text: (
                  <>
                    All Scouting events held at the all Indian Railways level such as IR Cub Bulbul Utsav, IR Rover
                    Ranger Samagam, IR Cultural Exchange Programme, etc. should be treated at par with the Indian
                    Railways Jamborette.
                    <Cite>[No.E(W)2015/RSGB/8, dated 15.07.2015]</Cite>
                  </>
                ),
              },
              {
                mark: '(viii)',
                text: (
                  <>
                    The newly created Seven Railway Zones viz. East Central Railway, East Coast Railway, North Central
                    Railway, North Western Railway, South East Central Railway, South Western Railway and West Central
                    Railway have now been recognized as States of the Bharat Scouts and Guides.
                    <Cite>[No.E(W)2008/WE-6/18, dated 16.07.2015]</Cite>
                  </>
                ),
              },
              {
                mark: '(ix)',
                text: (
                  <>
                    Retired Railway employees may be allowed to conduct Scouts & Guides activities voluntarily. However,
                    no retired Railway employee should be allowed to hold any post at the State/ District level. He/ She
                    should not be allowed to avail any Railway facility including honorarium etc. on Railway Passes
                    unless explicitly allowed to do so by the competent authority. Any such facility allowed to any
                    Railway employee should be withdrawn with immediate effect.
                    <Cite>[No.E(W)2015/RSGB/8, dated 17.07.2015]</Cite>
                  </>
                ),
              },
              {
                mark: '(x)',
                text: (
                  <>
                    The food subsidy for participants of scouting camps was increased from Rs.60/- per head per day to
                    Rs.75/- per head per day. Subsequently, it is decided to remove the ceiling limit of Rs.75/- per head
                    per day on food subsidy. Henceforth, each Zonal Railway should decide the amount of food subsidy as
                    per their local requirements their respective State Council meetings. The said expenditure will be
                    incurred by each Zonal Railway from within the SBF grant disbursed annually to them for scouting
                    activities.
                    <Cite>[No.E(W)2016/RSGB/8, dated 06.01.2017]</Cite>
                  </>
                ),
              },
              {
                mark: '(xi)',
                text: (
                  <>
                    It has been decided in consultation with the Ministry of Human Resource Development (Department of
                    Secondary & Higher Education) and the Ministry of Personnel, Public Grievances & Pensions (Department
                    of Personnel & Training) that a Railway servant serving in a Railway School shall be entitled to
                    Leave on Average Pay under the subject to provisions of Rule-525(3) of IREC, Vol-I, fifth
                    Edition-1985 (second reprint edition-2003) in respect of the vacation or a portion thereof not
                    availed/ foregone for undertaking Scouts and Guides activities as per orders of the competent
                    authority.
                    <Cite>[No.E(W)2001/WE-6/14, dated 04.10.2006]</Cite>
                  </>
                ),
              },
            ]}
          />
        </Card>

        <Card>
          <H2 tone="emerald">10.</H2>
          <P>
            While referring to the synopsis to above, the original circulars referred to should be read for proper
            appreciation. The synopsis given in the Master Circular should be construed only as a key to the original
            circular and not as a substitution. In case of any doubt, the original circular(s), referred to in the master
            Circulars will be relied upon as authority.
          </P>
        </Card>

        <Card>
          <H2 tone="orange">11.</H2>
          <P>
            It should be noted that the orders/ instructions issued under the various circulars have only prospective
            effect from the date of issue of the relevant original letter(s) unless specifically stated otherwise in the
            concerned letter. Hence, for dealing with old cases the instructions in force at the relevant time should be
            referred to.
          </P>
        </Card>

        <Card>
          <H2 tone="rose">12.</H2>
          <P>
            Though efforts have been made to include all the relevant circulars on the subject, if any circular which has
            not been superseded, happens to be omitted, that circular, which has been omitted through oversight, will
            still hold the field. Anyone coming across such a circular may bring it to the notice of the Railway Board
            for suitable action for issuing a Supplementary Circular.
          </P>
          <P>Please acknowledge receipt.</P>
        </Card>
      </div>
    </div>
  )
}

export default MasterCircular1Page
