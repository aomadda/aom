import { ItTopicPage, ItCard, ItH2, ItH3, ItList, ItP } from './ItTopicShell'

const COA = () => {
  return (
    <ItTopicPage title={`CONTROL OFFICE APPLICATION (COA)`}>
      <ItCard>
        <ItP>{`A comprehensive system designed to automate and streamline train operations control rooms, ensuring systematic monitoring and fluidity of train movements 24/7.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={0}>{`Challenges We Address`}</ItH2>
        <ItList color={1} items={[
          `To automate the nerve centre of Train operations i.e. the Control Rooms.`,
          `To ensure systematic control, monitoring and fluidity of train movements 24*7.`,
          `To capture the train movements Real Time / Near Real Time.`,
          `To provide an analytical DSS tool for improving operational efficiency.`,
          `To design a challenging cohesive system integrable with a number of applications to effectively utilize the train operations information.`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={1}>{`Our Goals`}</ItH2>
        <ItList color={1} items={[
          `Charting of train running, reporting of unusual events, monitoring line occupancy, caution orders, and any abnormal working.`,
          `Handing over of train to the adjacent divisions as per its physical movement to maintain continuous flow of information.`,
          `Provision to the controllers to order trains, view all possible routes, divert or re-route trains, crew, locomotive details, etc.`,
          `Provision to forecast or extrapolate the running of trains which allows the controller to plan better.`,
          `The system must be able to share all data of train movements, BPC (Break Power Certificate), Caution Order, Train Order, Regulation, Stabling, Yarding, schedule modification, diversions, etc in between respective applications.`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={2}>{`COA Overview`}</ItH2>
        <ItH3 tone={1}>{`Core Functionality`}</ItH3>
        <ItP>{`The Control Office Application requires the controllers to enter data related to the train operations as they receive information from the control points or stations. The application charts the running of the train in a section (a portion of the divisional network) and also generates the advance forecast based on various operational parameters.`}</ItP>
        <ItH3 tone={2}>{`Key Features`}</ItH3>
        <ItList color={3} items={[
          `Ability to forecast or extrapolate train running for better planning`,
          `Charts can be printed for managerial supervision`,
          `Structured MIS reports generation`,
          `Designed for seamless integration with other applications`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={3}>{`Integration Services`}</ItH2>
        <ItH3 tone={1}>{`Integrated Applications`}</ItH3>
        <ItList color={2} items={[
          `FOIS`,
          `ICMS`,
          `NTES`,
          `PAM`,
          `RTIS`,
          `REMMLOT`,
          `CMS`,
        ]} />
        <ItH3 tone={3}>{`Shared Data Elements`}</ItH3>
        <ItList color={4} items={[
          `Train BPC, Caution Order, Train Order`,
          `Regulation, Stabling, Yarding`,
          `Train schedule modification`,
          `Consist and Train Modification (Diversion)`,
        ]} />
        <ItP>{`Data Flow:`}</ItP>
        <ItP>{`TSR data is sent to COA divisional server and updates in NTES, FOIS and ICMS through CAS server.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={4}>{`Benefits`}</ItH2>
        <ItList color={1} items={[
          `Removes drudgery of the manual system of drawing control charts with various colour pencils`,
          `All details of trains running in a section are available which helps to take more informed decisions quickly.`,
          `Quick reference tools such as Blocks, cautions, loco details, crew details, stabled/regulated trains and siding position reduces retrieval time of information.`,
          `Alerts such as more than stipulated hours on run etc. to help controller in planning. Reduces time taken for shift change.`,
          `Usage of paper has been reduced considerably thereby taking one step towards green environment.`,
          `COA System has made train information available accurately and promptly to the passengers. The National Train Enquiry System (NTES) gets update as soon as the time for train movement is marked by section controller in COA.`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={5}>{`Milestones Achieved`}</ItH2>
        <ItH3 tone={1}>{`Train Signal Register`}</ItH3>
        <ItP>{`Comprehensive signal management system`}</ItP>
        <ItList color={2} items={[
          `Active`,
        ]} />
        <ItH3 tone={3}>{`600+`}</ItH3>
        <ItP>{`Locations Covered`}</ItP>
        <ItList color={4} items={[
          `Nationwide`,
        ]} />
        <ItH3 tone={5}>{`All Divisions`}</ItH3>
        <ItP>{`Complete coverage across Indian Railways`}</ItP>
        <ItList color={6} items={[
          `100%`,
        ]} />
        <ItH3 tone={7}>{`System Performance`}</ItH3>
        <ItList color={8} items={[
          `24/7`,
          `Availability`,
          `99.9%`,
          `Uptime`,
          `Real-time`,
          `Data Sync`,
          `Secure`,
          `Operations`,
        ]} />
      </ItCard>
    </ItTopicPage>
  )
}

export default COA
