import Link from 'next/link'

export const metadata = {
  title: 'Container Train Operation | AOM Adda',
}

const heading = 'Container Train Operation'

const introduction = [
  "With a view to increasing railway's share of container traffic and introducing competition in railway container transport services in India, Ministry of Railways decided to grant eligible parties the right to require the Railway Administration to haul their Container trains on Indian Railway network for movement of both Export and Import Traffic as well as Domestic Traffic subject to various terms and conditions contained in an Agreement. This Agreement sets out in detail their mutual relationship and the terms and conditions, which shall govern the right of the Concessionaires to offer their Container trains for movement to Railway Administration and the obligation of Railway Administration to move the trains.",
  "The salient features of this Agreement as well as of related instructions with respect to train operations are given below. The salient features of the Concession Agreement with Container Train Operators and of other related instructions are indicative in nature and for guidance only. For actual provisions, the Concession Agreement and the Circulars and Railway Board's letters mentioned above should be referred to.",
]

type Term = {
  mark: string
  lead: string
  more?: string[]
  nested?: [string, string][]
  after?: string
}

const terms: Term[] = [
  {
    mark: '1',
    lead: "Concessionaires have a non-exclusive right to require the Railway Administration to haul the Concessionaire's Trains subject to the Concessionaire establishing/ensuring access to Rail Terminals and acquiring a minimum number of Wagons including brake vans to form a Block Rake for the commencement of operations and for transportation of containers.",
  },
  {
    mark: '2',
    lead: 'The term of this Agreement shall be for a period of 20 years starting from the Commercial Operations Date.',
  },
  {
    mark: '3',
    lead: 'In the event the Concessionaire fails to operate its Container Trains in accordance with the requirements of this Agreement within three (3) years from the date of award of the In Principle Approval, Railway Administration shall have the right to terminate the Agreement.',
  },
  {
    mark: '4',
    lead: 'The rights of the Concessionaire shall include the following:',
    nested: [
      [
        'i',
        'The right to undertake the business of collecting, storing and loading onto Wagons, consignments of goods from any third party;',
      ],
      ['ii', 'The right to determine, charge, collect, retain and appropriate all the fees that it charges from the consigners;'],
      [
        'iii',
        'The right to obtain access to Rail Terminals and develop, own, operate and maintain Rail Terminals, including inland container depots;',
      ],
      ['iv', 'The right to procure and own/lease Wagons and containers.'],
    ],
  },
  {
    mark: '5',
    lead: 'The concessionaire will be responsible for loading and unloading operations at both the origin and destination Rail Terminals',
  },
  {
    mark: '6',
    lead: "The Railway Administration shall haul the Concessionaire Trains on the payment of prevalent haulage charges as notified from time to time. The present haulage charges are contained in Board's letter no. 2008/TTIII/73/8 dated 1-7-2008.",
  },
  {
    mark: '7',
    lead: "The Central Government (Ministry of Railways) shall have the right to specify certain commodities, which ordinarily move in railway wagons in trainload as notified commodities, which may be subjected to different tariff and conditions for haulage. At present as per Board's letter no. 2008/TTIII/73/8 dated 1-7-2008, carriage of coal, coke, minerals and ores in containers is prohibited.",
  },
  {
    mark: '8',
    lead: 'The existing incentives/schemes extended to rail customers or that may be introduced in future shall not ipso facto apply to the Concessionaires. Upon request of the Concessionaire(s), Railway administration may consider extending such schemes to the Concessionaire to the extent possible in a non-discriminatory manner.',
  },
  {
    mark: '9',
    lead: 'All commercial rules like that contained in Commercial Manual, as amended from time to time and as applicable to other freight traffic moving on Indian Railways shall apply to the Container traffic, except rules specially covered in this Agreement in a non-discriminatory manner amongst similarly placed entities.',
  },
  {
    mark: '10',
    lead: "It shall be the Concessionaire's sole responsibility to procure the requisite approval/authority for the Concessionaire's Train and/or a Railway Administration locomotive to enter into and utilize the origin and destination Rail Terminal(s).",
  },
  {
    mark: '11',
    lead: 'Each concessionaire is required to set up two rail linked inland container terminals within three years of obtaining the license to operate or have access to inland container terminals.',
  },
  {
    mark: '12',
    lead: 'Use of Railway freight terminals (Goods sheds) as Container Rail Terminals (CRT) has been permitted by the Railways in terms of Rates Circular 10 of 2008.',
  },
  {
    mark: '13',
    lead: 'Each Rail Terminal, other than a Railway owned Terminal, that is used by the Concessionaire shall conform to the following:',
    nested: [
      [
        'i',
        'Each Rail Terminal shall have rail facilities for handling Concessionaire Trains along with locomotive in conformity with siding rules prescribed by Railway Administration from time to time.',
      ],
      [
        'ii',
        "Be equipped with a RDSO approved in-motion weigh bridge of prescribed standards for weighing of Wagons with and without containers of the Concessionaire's Train.",
      ],
      [
        'iii',
        'Be equipped with TMS and such other facilities as may be required to interface with, and ensure transfer of data online to, FOIS of Railway Administration.',
      ],
    ],
  },
  {
    mark: '14',
    lead: "The Concessionaire shall declare the weight of each Wagon/container prior to departure of the Concessionaire's Train.",
  },
  {
    mark: '15',
    lead: "The Concessionaire shall procure by way of purchase, lease or hire, Wagons including Brake Vans and Containers required for the purposes of operating the Concessionaire's Trains. However, till such time as the Concessionaire procures the required Brake Vans, Railway Administration may provide its own Brake Vans (provided they are available), on non-discriminatory basis, at a reasonable charge, notified by the Railway Administration from time to time.",
  },
  {
    mark: '16',
    lead: 'In the event any of the Wagons of the Concessionaire are lying idle ("Idle Wagons"), the Concessionaire may offer to the Railway Administration or other Concessionaires, use of any such Idle Wagons. However, Railway Administration shall be under no obligation to accept such an offer of the Concessionaire for use of any Idle Wagons and may levy a Stabling Charge as specified.',
  },
  {
    mark: '17',
    lead: 'In the event of an Emergency, Railway Administration shall have the right, to temporarily assume control and make use of the Wagons of the Concessionaire. For any such Emergency Use, Railway Administration shall pay to the Concessionaire, a reasonable rent/charge to cover the cost of provisions, maintenance and operation of the Wagon.',
  },
  {
    mark: '18',
    lead: "The Concessionaire shall at all times conform to the maintenance standards specified by the Railway Administration in accordance with Good Industry Practice for the Concessionaire's Containers, rail related equipment and tracks.",
  },
  {
    mark: '19',
    lead: 'The Concessionaire\'s Wagons shall be maintained by the Railway Administration in accordance with the maintenance schedule notified by the Railway Administration. Such maintenance shall, inter alia, include intensive examination, routine overhaul ("ROH") and periodic overhaul ("POH"). The Concessionaire will provide and maintain the requisite Wagon examination facilities(as specified by railway Administration) inside the Rail Terminal and bear a one time capital cost for tools and plants as specified by Railway Administration and approved by RDSO.',
  },
  {
    mark: '20',
    lead: "Wagon maintenance charges for maintenance by Railway administration of the Concessionaire's Wagons shall be included in the Haulage Charges. The present Haulage Charges include 5% thereof by way of maintenance charges.",
  },
  {
    mark: '21',
    lead: "Railway Administration shall normally complete the intensive train examination within a period of 6 hours from the time the Concessionaire's Wagons (in empty Rake formation) are handed over by the Concessionaire for such examination.",
    more: [
      'Provided however, that the minimum interval between two successive Rakes offered for intensive train examination shall be at least 6 hours.',
      "Alternatively, the Railway Administration may examine the Concessionaire's Wagons at suitable point enroute its destination where the facilities for such examination exist.",
      "The time stipulated for maintenance shall not be applicable vis-à-vis such Concessionaire's Wagons that are declared sick during the course of examination and are required to be detached from the Concessionaire's Train for sick line/workshop attention.",
    ],
  },
  {
    mark: '22',
    lead: 'In the event of the Railway Administration\'s inability to conform to the time schedule specified for intensive train examination, it shall pay to the Concessionaire for every 24 hours of delay (inclusive of initial 6 hours) so caused, an amount equal to the Stabling Charges payable for such period of delay.',
  },
  {
    mark: '23',
    lead: "The Concessionaire may undertake maintenance of the Concessionaire's Wagons through any other entity including the Concessionaire on such terms and conditions as specified by the Railway Administration from time to time provided however, that the maintenance is carried out as per maintenance schedules and various stages of inspection as may be notified by Railway Administration and pre-departure certification of such Wagons shall be issued by the Railway Administration for which the prescribed charges shall be paid by the Concessionaire.",
  },
  {
    mark: '24',
    lead: "The Concessionaire shall hand over empty Concessionaire's Wagons, in rake formation, to Railway Administration for carrying out maintenance as per the schedule specified by the Railway Administration.",
  },
  {
    mark: '25',
    lead: 'The haulage charges for moving the Wagons, in rake formation, from a Rail Terminal to the workshop/maintenance depot/train examination point of the Railway Administration and back shall be borne by the Railway Administration, provided however, that the scheduled haulage charges shall be payable by the Concessionaire in the event maintenance is carried out by an entity other than the Railway Administration and inspection is carried out by the Railway Administration at the location of maintenance.',
  },
  {
    mark: '26',
    lead: 'In the event wagon maintenance is undertaken by the Concessionaire, or any other party (other than Railway Administration in accordance with the provisions of this Agreement) a proportionate rebate in haulage charges (equivalent to the built in maintenance charges) shall be given to the Concessionaire.',
  },
  {
    mark: '27',
    lead: "Subject to any operational constraints, Railway administration will provide locomotives to haul the Concessionaire's Trains on a non-discriminatory and non exclusive basis vis-à-vis other Concessionaires only.",
  },
  {
    mark: '28',
    lead: 'At least four (4) hours prior to the planned departure of Concessionaire\'s Train, the Concessionaire shall submit an indent ("Indent for Locomotive") for supply of locomotive. The existing incentive schemes if any or incentive schemes that may be introduced in future for supply of locomotives may be extended to the Concessionaire\'s Trains with suitable modifications such that it is applied in a non discriminatory manner among different concessionaires.',
  },
  {
    mark: '29',
    lead: 'The Concessionaire may, anytime prior to arrival of a locomotive, cancel its Indent. However, the Concessionaire shall be liable to pay to Railway Administration indent cancellation charges equivalent to one (1) hour Locomotive Detention Charges.',
    more: [
      'If the indent for cancellation of locomotive is received by Railway Administration after the loco is dispatched for the Rail Terminal, the Concessionaire, in addition to indent cancellation charges, shall also be liable to pay to Railway Administration such charges as may be prescribed for the infructuous movement of locomotive both ways.',
      'Such charges, however, shall not exceed the charges levied for the movement of the locomotive for the distance from the nearest locomotive shed.',
    ],
  },
  {
    mark: '30',
    lead: "If, after arrival of the locomotive at the Rail Terminal (either for departure or termination), the Concessionaire's Train is not attached or detached and released, for whatsoever reason not attributable to Railway Administration, prior to expiry of the Free Waiting Time of two hours (entry to exit), the Concessionaire shall be liable to pay to Railway Administration, Locomotive Detention Charges for every hour (or part thereof) for which the locomotive is detained beyond the Free Waiting Time.",
    more: [
      "If a locomotive is detained for more than eight (8) hours at any Rail Terminal, without prejudice to the Concessionaire's liability to pay Locomotive Detention Charges, Railway Administration shall have the right, but not the obligation, to withdraw and/or remove the locomotive from such Rail Terminal.",
      'If Railway Administration withdraws or removes the locomotive from the Rail Terminal after detention of 8 hours, the detention along with movement charges shall be levied without granting any free time.',
      'If Railway Administration withdraws the locomotive, the Indent for locomotive shall be deemed to have lapsed, with no further effect.',
      'These provisions shall also apply where the locomotive arrives at a Rail Terminal scheduled for train termination but is denied entry for reasons attributable to the Concessionaire and/or the Rail Terminal operator.',
    ],
  },
  {
    mark: '31',
    lead: 'Locomotive Detention Charges payable by the Concessionaire for detention of a locomotive beyond the Free Waiting Time shall be at the rates as prescribed for Diesel/Electric Train Engines by the Railway Administration from time to time. The current Locomotive Detention Charges are contained in Rates Circular No. 18 of 2008.',
  },
  {
    mark: '32',
    lead: "Railway Administration shall, in the event of delayed supply of locomotive beyond 12 hours from the indented schedule time of departure of the Concessionaire's Train, be liable to give to the Concessionaire a one time rebate equal to two (2) percent of the haulage charges payable by the Concessionaire for the Booked Route. This rebate shall, however, not be admissible in contingencies such as interruption of traffic due to accidents or any other similar unavoidable reasons beyond the control of Railway Administration.",
  },
  {
    mark: '33',
    lead: "Transportation of the Concessionaire's trains shall be in Block Rakes.",
    more: [
      'In the event a Concessionaire\'s Train operates with lesser number of Wagons/Containers than those prescribed in the Block Rakes ("Non-Block Rake Trains"), the haulage charges for such Non-Block Rake Trains shall be recovered on the basis of the minimum composition of Block Rake as specified by Railway Administration.',
      "In the event a Concessionaire's Train has less than half the Wagons required to constitute a Block Rake, the Railway Administration shall have the right to refuse to haul the Concessionaire's train comprising less than half a Block Rake.",
      'The Railway Administration may, at its sole discretion, extend the facility of two point rakes for Container Trains during specified periods and on specified routes.',
    ],
  },
  {
    mark: '34',
    lead: 'The Concessionaire\'s Trains to be hauled by Railway Administration pursuant to this Agreement shall be booked by the shortest route possible (the "Booked Route") and the haulage charges shall be determined with reference to such Booked Route.',
    more: [
      'Provided however, in case of any accident or other operational exigencies on, or affecting, the Booked Routes, Railway Administration shall, in its sole discretion, be entitled to transport the Concessionaire\'s Train by an alternative route ("Alternate Route").',
      "The Concessionaire shall be liable to pay haulage charges only for the Booked Route even when Concessionaire's Train is transported by an Alternate Route.",
      "Provided that in case the Concessionaire's Trains are carried by a longer route in pursuance of the Rationalisation Scheme of MOR (under section 71 of the Railway Act 1989), the Concessionaire shall be liable to pay charges accordingly.",
    ],
  },
  {
    mark: '35',
    lead: 'The Concessionaire shall, at least 7 (seven) days prior to any calendar week in which it proposes to operate any Concessionaire\'s Train, inform ("Weekly Advance Scheduling Notice") Railway Administration of the number of Concessionaire\'s Trains, it requires to be moved, the proposed routes and the likely departure dates ("Weekly Advance Schedule").',
  },
  {
    mark: '36',
    lead: 'Notwithstanding anything to the contrary, the Concessionaire shall, at least twenty four (24) hours prior to the day of programmed loading (excluding the day of loading itself) of a Concessionaire\'s Train, confirm to Railway Administration the departure schedule of such Concessionaire\'s Train, provided that such notices shall not in any way be binding and shall be only indicative of the Concessionaire\'s operations schedule for the following week / day.',
  },
  {
    mark: '37',
    lead: "Railway Administration shall maintain a level playing field among all Concessionaires and shall devise and implement a transparent and non-discriminatory system for dispatch of Concessionaire's Trains on a first come first served basis.",
  },
  {
    mark: '38',
    lead: "Notwithstanding anything to the contrary contained in the Agreement, dispatch of locomotives and Concessionaire's Train(s) shall be subject to any operational exigencies and/or system restrictions.",
  },
  {
    mark: '39',
    lead: "Railway Administration shall make all efforts to ensure minimum enroute detention of the Concessionaire's Trains.",
  },
  {
    mark: '40',
    lead: "Subject to any operational and capacity restrictions of Railway Administration, there shall be no restriction on the number and frequency of Concessionaire's Trains that the Concessionaire may require Railway Administration to haul pursuant to this Agreement.",
  },
  {
    mark: '41',
    lead: "The Concessionaire may request the Railway Administration to accept, at any time after the departure of a Concessionaire's Train, the diversion/re-diversion of such Concessionaire's Train to any other Rail Terminal, in accordance with the various terms and conditions (including but not limited to payment of haulage charges and other charges) and procedures specified by Railway Administration from time to time subject to its operational exigencies and/or for system restrictions. It is clarified that the Railway Administration shall not be under a legal obligation to comply with such request.",
  },
  {
    mark: '42',
    lead: 'The Concessionaire shall be liable to pay to Railway Administration Stabling Charges, in the following events :',
    nested: [
      [
        'i',
        "In case the Concessionaire's Train suffers detention at the serving station for reasons attributable to the Concessionaire or when the Concessionaire either declines to accept Wagons inside the Rail Terminal, scheduled to be the terminating Rail Terminal or is not in a position to receive placement of subsequent Wagons; or",
      ],
      ['ii', 'In case of non acceptance of trains inside any port by the port authority concerned; or'],
      ['iii', 'At any of the stations en route due to any reason attributable to the Concessionaire.'],
      [
        'iv',
        'Provided however that Stabling Charges shall be levied only where the detention of the Concessionaire\'s Train is for a period in excess of 4 hours.',
      ],
    ],
    after:
      "Stabling Charges shall be payable at the rates notified by Railway Administration from time to time and the Railway Administration shall have the right to revise the Stabling Charges on an annual basis; provided that any increase in charges in any Financial Year during the term of this Agreement, shall not exceed 10% (ten percent) of the charges payable in the preceding year. The current Stabling Charges are contained in Railway Board's letter no. TC-I/98/201/4 dated 17.1.2008.",
  },
]

export default function ContainerTrainOperationPage() {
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
          <h2 className="text-lg font-bold text-sky-800">Introduction</h2>
          <div className="mt-3 space-y-3">
            {introduction.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="text-[15px] leading-7">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-teal-800">Agreement Terms and Conditions</h2>
          <ul className="mt-4 space-y-2">
            {terms.map((term) => (
              <li key={term.mark} className="rounded-xl border border-teal-100 bg-teal-50/70 px-3 py-2.5">
                <div className="flex gap-3">
                  <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-teal-600 px-2 text-xs font-bold text-white">
                    {term.mark}
                  </span>
                  <div className="space-y-3">
                    <p className="text-[15px] leading-7">{term.lead}</p>
                    {term.more?.map((paragraph) => (
                      <p key={paragraph.slice(0, 48)} className="text-[15px] leading-7">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
                {term.nested ? (
                  <ul className="mt-2 space-y-2 pl-10">
                    {term.nested.map(([mark, text]) => (
                      <li
                        key={`${term.mark}-${mark}`}
                        className="flex gap-3 rounded-xl border border-indigo-100 bg-white px-3 py-2.5"
                      >
                        <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-indigo-600 px-2 text-xs font-bold text-white">
                          {mark}
                        </span>
                        <span className="text-[15px] leading-7">{text}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {term.after ? (
                  <p className="mt-3 pl-10 text-[15px] leading-7">{term.after}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
