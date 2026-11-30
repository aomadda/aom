import Link from 'next/link'

export const metadata = {
  title: 'Control Organization | AOM Adda',
}

const heading = 'Control Organization'

const disciplineControllers = [
  'Motive Power Controller',
  'Traction Power Controller',
  'Signaling and Tele-Communication Controller',
  'Commercial Controller',
  'Security Controller',
  'C& W Control',
  'Engineering Control',
]

const trainControl: [string, string][] = [
  ['a', 'Monitoring movement of trains from station to station and recording paths and detention on charts.'],
  ['b', 'Arranging crossing and precedence of trains judiciously.'],
  ['c', 'Arranging working of departmental and material trains.'],
  ['d', 'Giving time signal to all stations on the section daily at appointed time'],
  ['e', 'Fulfilling interchange commitment.'],
  ['f', 'Arranging proper movement of assisting/banking /light engines.'],
  ['g', 'Clearance of sick wagons from Roadside stations.'],
  ['h', 'Arrangement of relief for 10 hrs duty staff.'],
  ['i', 'Incident management on rail network & at station'],
  ['j', 'Arranging Engineering and/or power blocks in such a way as to involve minimum disturbance to train running.'],
  ['k', 'Maintaining fluidity of yards by controlling the flow of stock in and out of yard'],
  ['l', 'Arranging Speedy relief in case of accidents.'],
]

const trafficStock: [string, string][] = [
  ['i', 'Registration for wagons outstanding at stations and arrangements for supply of wagons.'],
  ['ii', 'Number of wagons loaded and empty wagons/rakes awaiting despatch.'],
]

const trafficControl: [string, string][] = [
  ['b', 'Arranging running, regulation, putting back and cancellation of trains. (both freight & coaching)'],
  ['c', 'Securing maximum loads for trains.'],
  ['d', 'Collecting stock position from the different stations, marshalling and terminal yards.'],
  ['e', 'Arrangement of Crew & Guard for freight trains'],
  ['f', 'To keep liaison with adjoining Railways and Divisions for interchange commitments'],
  ['g', 'Monitoring and co-ordinating working of yards, goods sheds sidings, loco-shed, TXR depots etc.'],
  ['h', 'Supervising of stock control.'],
  ['i', 'Arranging supply of wagons against pending registration.'],
  ['j', 'Securing optimum utilisation of stock, with minimum detention.'],
  ['k', 'To ensure optimum utilisation of loco and staff.'],
  ['l', 'To arrange ART & Crane from adjoining Railway/Division in case of accidents and other coordination.'],
]

const powerControl: [string, string][] = [
  ['a', 'Requisitioning engines from loco sheds for all operating requirements, i.e. Train working, Shunting and Banking.'],
  ['b', 'Ensuring most economical use of engines by close supervision both in Traffic Yards and sheds.'],
  ['c', 'Ensuring the return of engines to "Home Sheds" at regular intervals for servicing and maintenance.'],
  ['d', 'Ensuring an even balance of engines and crews between running sheds for meeting demands of traffic,'],
  ['e', 'Ensuring that light engine kilometres is kept to the minimum.'],
  ['f', 'Providing guidance to running staff for troubleshooting.'],
]

const carriageControl: [string, string][] = [
  ['a', 'Ensure timely examination and fitness of all trains'],
  ['b', 'To keep a watch over the detachment of sick wagons/coaches and to arrange for their early repair and fitness.'],
  ['c', 'Keeping a watch over availability of vital C&W components, like Air Hoses, Washers, Clamps etc.. and efficient working of equipments &machines in C&W depot to avoid detention to trains.'],
  ['d', 'To keep a watch over placement of wagons/coaches in sick line and their release.'],
  ['e', 'To keep account of detention to trains on C&W account and take remedial action.'],
  ['f', 'To provide guidance to running staff for trouble shooting.'],
  ['g', 'For Electrical Multiple Units, this function is performed by EMU controller.'],
  ['h', 'Monitor the movement of POH due stock to workshops'],
]

const commercialControl: [string, string][] = [
  ['a', 'To expeditiously dispose off unclaimed and unconnected wagons, parcel consignments.'],
  ['b', 'To keep a watch on detention to trains on Commercial account like Alarm Chain Pulling. Carriage watering, Parcel working etc., and take remedial measures.'],
  ['c', 'To ensure quick transhipment of sick wagons by arranging matching stock and labour.'],
  ['d', 'To keep a watch over submission of station returns.'],
  ['e', 'Monitoring of public complaints lodged at the stations.'],
  ['f', 'To ensure proper maintenance of public amenities available at stations.'],
  ['g', 'Any other job entrusted by Sr. DCM/DCM.'],
]

const tractionControl: [string, string][] = [
  ['a', 'Arranging maintenance blocks for OHE'],
  ['b', 'Arranging alternative power supply in case of tripping etc., through remote control.'],
  ['c', 'Monitoring OHE failures and taking remedial action.'],
  ['d', 'Monitoring detention of trains on OHE accounts.'],
  ['e', 'Guiding running/ station staff in trouble shooting.'],
]

const signalControl: [string, string][] = [
  ['a', 'To keep a watch over the S&T failures and take remedial action.'],
  ['b', 'To ensure efficient working of communication channels'],
]

const hotLines: [string, string][] = [
  ['a', 'Headquarter and Divisions'],
  ['b', 'Adjoining Divisions and Railways'],
  ['c', 'Intercom facility to various Officers and other functionaries concerned with the control is connected with important work centres with STD or Trunk Exchanges.'],
]

const graphDetails: [string, string][] = [
  ['a', 'Name and total distance of the section in Kilometres.'],
  ['b', 'Distance in Kms. between each station on the section.'],
  ['c', 'State of weather in each shift.'],
  ['d', 'Engineering restrictions on the section.'],
  ['e', 'Code names of each station of the section.'],
  ['f', 'Time lost by each train on loco, traffic or engineering account at or between stations.'],
  ['g', "Section Controller's remarks against item (d)."],
  ['h', 'Time made up by each train on loco, traffic or engineering account.'],
  ['i', "Guard's record of time lost on loco, traffic or engineering account at or between stations and remarks."],
  ['j', 'General remarks.'],
  ['k', 'Signal failures'],
]

function Points({
  items,
  badgeClassName,
}: {
  items: [string, string][]
  badgeClassName: string
}) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map(([mark, text]) => (
        <li
          key={`${mark}-${text}`}
          className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5"
        >
          <span
            className={`flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-xs font-bold text-white ${badgeClassName}`}
          >
            {mark}
          </span>
          <span className="text-[15px] leading-7">{text}</span>
        </li>
      ))}
    </ul>
  )
}

function SectionTitle({
  mark,
  title,
  titleClassName,
  badgeClassName,
}: {
  mark?: string
  title: string
  titleClassName: string
  badgeClassName?: string
}) {
  return (
    <h3 className={`flex items-center gap-3 text-lg font-bold ${titleClassName}`}>
      {mark ? (
        <span
          className={`flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full px-2 text-sm font-bold text-white ${badgeClassName}`}
        >
          {mark}
        </span>
      ) : null}
      {title}
    </h3>
  )
}

export default function ControlOrganizationPage() {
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
          <h2 className="text-lg font-bold text-teal-700">Introduction</h2>
          <div className="mt-3 space-y-3 text-[15px] leading-7">
            <p>
              The Control Organization of Indian Railways is the nerve centre of train operations. It controls
              the asset management of the Railways, in a dynamic situation, round the clock incessantly moving
              trains on its entire network.
            </p>
            <p>
              It has come a long way from being an exclusively telephone based system emerging in the form of
              an Information Technology enabled organization.
            </p>
            <p>
              This basic structure of Operating Control on Indian Railways exists at the Divisional Level,
              which has also been extended to Area Control levels. In addition, Central Control Office is
              situated in the headquarters office and one at Railway Board.
            </p>
            <p>
              The area spread of a division is divided into control sections, each section having a given
              number of stations.
            </p>
            <p>
              The two-way telephone system, also called an omnibus circuit which permits all stations to have
              direct communication with Section Controller, who is responsible for train regulation in his
              area. The section Controller can speak to all stations at the same time or to one station
              selectively, using individual numbers/buttons. Movement of trains is plotted on a time distance
              graph to record their actual progress, these records, called control charts, can be analyzed
              later.
            </p>
            <p>To guide and assist the section controller, there are shift Deputy Controllers.</p>
            <p>
              All technical disciplines involved in train movement have a representative in the Control office
              to provide the required support from his department. These would include-
            </p>
            <ul className="space-y-2">
              {disciplineControllers.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 rounded-xl border border-teal-100 bg-teal-50 px-3 py-2.5"
                >
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-teal-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p>
              The entire organization works round the clock, all days of the year without any interruption to
              monitor actual movement of trains on the entire rail network.
            </p>
            <p>
              The detailed organization of the control selected and duties assigned to employees depends on the
              demands of the transport task appropriate to each grade of employee or to diversity in the
              transport task.
            </p>
            <p>The Chief Controller is the head of Divisional Control Organization.</p>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-indigo-700">Basic Functions of Control</h2>

          <div className="mt-5">
            <SectionTitle title="Train Control" titleClassName="text-sky-700" />
            <p className="mt-3 text-[15px] leading-7">
              Supervising &amp; regulating movement of trains from station to station on the section to avoid
              delay to trains and to maximize utilisation of the capacity of the section by: -
            </p>
            <Points items={trainControl} badgeClassName="bg-sky-600" />
          </div>

          <div className="mt-6">
            <SectionTitle title="Traffic Control" titleClassName="text-emerald-700" />
            <p className="mt-3 text-[15px] leading-7">
              Traffic Control is the general and over-riding control for supervision of the movement of goods
              and coaching traffic on the section. It is exercised by :
            </p>
            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3">
              <p className="flex gap-3 text-[15px] leading-7">
                <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                  a
                </span>
                <span>Collecting information from the various stations on the section in respect of –</span>
              </p>
              <div className="mt-2 pl-4">
                <Points items={trafficStock} badgeClassName="bg-emerald-700" />
              </div>
            </div>
            <Points items={trafficControl} badgeClassName="bg-emerald-600" />
          </div>

          <div className="mt-6">
            <SectionTitle title="Power Control" titleClassName="text-amber-700" />
            <p className="mt-3 text-[15px] leading-7">
              Power Control is responsible for provision of motive power to all trains by maintaining position
              of locomotives
            </p>
            <Points items={powerControl} badgeClassName="bg-amber-600" />
          </div>

          <div className="mt-6">
            <SectionTitle title="Carriage and Wagon Control" titleClassName="text-violet-700" />
            <p className="mt-3 text-[15px] leading-7">
              Carriage and Wagon Control is responsible to assist the train and traffic control and to-
            </p>
            <Points items={carriageControl} badgeClassName="bg-violet-600" />
          </div>

          <div className="mt-6">
            <SectionTitle title="Commercial Control" titleClassName="text-rose-700" />
            <p className="mt-3 text-[15px] leading-7">
              Commercial Control assists the Traffic and Train Control.
            </p>
            <Points items={commercialControl} badgeClassName="bg-rose-600" />
          </div>

          <div className="mt-6">
            <SectionTitle title="Traction Power Control" titleClassName="text-orange-700" />
            <p className="mt-3 text-[15px] leading-7">
              Traction Power Control is provided to assist in Traffic and Train Control for -
            </p>
            <Points items={tractionControl} badgeClassName="bg-orange-600" />
          </div>

          <div className="mt-6 space-y-3 text-[15px] leading-7">
            <SectionTitle title="Engineering Control" titleClassName="text-cyan-700" />
            <p>
              Monitors imposition &amp; cancellation of Engineering Restrictions, Working of track machines
              &amp; monitoring integrated maintainable blocks.
            </p>
            <p>To co-ordinate works during maintenance blocks</p>
            <p>Running of Material trains.</p>
          </div>

          <div className="mt-6">
            <SectionTitle title="Signal Control" titleClassName="text-fuchsia-700" />
            <p className="mt-3 text-[15px] leading-7">
              Signal Control assists Traffic and Train Control and is responsible -
            </p>
            <Points items={signalControl} badgeClassName="bg-fuchsia-600" />
          </div>

          <div className="mt-6">
            <SectionTitle title="Security Control" titleClassName="text-slate-700" />
            <p className="mt-3 text-[15px] leading-7">
              Security Control is responsible for prevention of theft of property and assists passengers in
              trains/stations.
            </p>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
          <h2 className="text-lg font-bold text-indigo-700">Telecommunication Facilities in Control</h2>
          <p className="mt-3 text-[15px] leading-7">
            Extensive, efficient and reliable communication network is necessary for the efficient functioning
            of the Control organisation. The following telecommunication network is available in control
            offices.
          </p>

          <div className="mt-4 space-y-5 text-[15px] leading-7">
            <SectionTitle mark="1" title="FOIS Network" titleClassName="text-sky-700" badgeClassName="bg-sky-600" />

            <div>
              <SectionTitle
                mark="2"
                title="Hot lines are provided between:"
                titleClassName="text-emerald-700"
                badgeClassName="bg-emerald-600"
              />
              <Points items={hotLines} badgeClassName="bg-emerald-600" />
            </div>

            <div>
              <SectionTitle
                mark="3"
                title="Deputy Control Lines:"
                titleClassName="text-amber-700"
                badgeClassName="bg-amber-600"
              />
              <p className="mt-3">
                This circuit is provided between various functionaries in the control office, stations and
                important work centres like yards, loco sheds, crew booking lobbies.
              </p>
            </div>

            <div>
              <SectionTitle
                mark="4"
                title="Section control circuit:"
                titleClassName="text-violet-700"
                badgeClassName="bg-violet-600"
              />
              <p className="mt-3">
                This circuit is connected to all the stations and the section controller, Chief controller etc.
              </p>
            </div>

            <div>
              <SectionTitle
                mark="5"
                title="Traction Power Control circuit:"
                titleClassName="text-orange-700"
                badgeClassName="bg-orange-600"
              />
              <p className="mt-3">
                This additional telephone circuit is available on the electrified sections; this is connected
                to T.P.C. in OHE remote control centre, all stations, control-offices and selected work places.
                The section controller or T.P.C. can also be contacted from the emergency socket provided over
                the sections of line by means of portable telephone of the control point with indication on the
                electric mast, direction wise, to the nearest circuit.
              </p>
            </div>

            <div>
              <SectionTitle
                mark="6"
                title="Section Control Board:"
                titleClassName="text-rose-700"
                badgeClassName="bg-rose-600"
              />
              <div className="mt-3 space-y-3">
                <p>
                  The Section Controller of each section is provided with control board with Telecommunication
                  facilities for coaching stations, certain important cabins, big freight terminals, loco shed
                  etc. over a section. For the guidance of section controller, the lay out of all the stations
                  and sidings is painted on a large board.
                </p>
                <p>
                  The station lay out diagram is also provided with details of holding capacity of each of the
                  running &amp; non-running lines, gradients and signals. In electrified area, OHE sectioning
                  diagram is provided. This depicts elementary sections in different colours &amp; other
                  details of sectioning post (SP) and Sub-sectioning post (SSP).
                </p>
              </div>
            </div>

            <div>
              <SectionTitle
                mark="7"
                title="Graphs and Plotting:"
                titleClassName="text-cyan-700"
                badgeClassName="bg-cyan-600"
              />
              <div className="mt-3 space-y-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3">
                  <p className="flex gap-3">
                    <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-cyan-600 px-2 text-xs font-bold text-white">
                      i
                    </span>
                    <span>
                      Trains are plotted on control graphs which consist of horizontal and vertical lines
                      representing distance and time respectively. Along side the vertical lines stations are
                      spaced to a uniform scale. Each one hour is first divided into 6 units of 10 minutes each
                      and each unit is further sub-divided into 5 smaller units of 2 minutes each.
                    </span>
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3">
                  <p className="flex gap-3">
                    <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-cyan-700 px-2 text-xs font-bold text-white">
                      ii
                    </span>
                    <span>Each control graph at the end of the shift may have the following information on it:</span>
                  </p>
                  <div className="mt-2 pl-4">
                    <Points items={graphDetails} badgeClassName="bg-cyan-700" />
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3">
                  <p className="flex gap-3">
                    <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-cyan-600 px-2 text-xs font-bold text-white">
                      iii
                    </span>
                    <span>
                      In plotting various types of trains the coloured pencils shall be used as per extant
                      convention. All up trains are plotted from the bottom of the chart upwards and from the
                      left diagonally towards the right; and all down trains are plotted from the top of the
                      chart downwards and also diagonally from the left towards the right.
                    </span>
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3">
                  <p className="flex gap-3">
                    <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-cyan-600 px-2 text-xs font-bold text-white">
                      iv
                    </span>
                    <span>
                      For judicious crossing and precedence, it is necessary to have plotting of passenger
                      trains at least one hour in advance depending on traffic density in easily erasable
                      lines. Now through computerized charting this is automated. On certain selected controls,
                      this function has been automated.
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div>
              <SectionTitle mark="8" title="Master Charts:" titleClassName="text-indigo-700" badgeClassName="bg-indigo-600" />
              <p className="mt-3">
                For every section, Master Charts indicating trains run in 24 hours are prepared which show the
                running of each Mail, Express or passenger trains over the sections according to its scheduled
                running. In between the running of trains carrying passengers, paths for goods trains are
                worked out and plotted. They are helpful in revision of time tables and planning the running of
                any extra train and guidance of section controllers and should be displayed on the boards to
                which they refer.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
