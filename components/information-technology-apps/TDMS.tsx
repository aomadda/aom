import { ItTopicPage, ItCard, ItH2, ItH3, ItList, ItP } from './ItTopicShell'

const TDMS = () => {
  return (
    <ItTopicPage title={`TRACTION DISTRIBUTION MANAGEMENT SYSTEM (TDMS)`}>
      <ItCard>
        <ItP>{`Digital platform for Traction Assets Management, Inspections, and Maintenance across Indian Railways`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={0}>{`Challenges We Address`}</ItH2>
        <ItList color={1} items={[
          `Migration of Traction Assets Management from manual to electronic system`,
          `Integration with other Asset management platforms`,
          `Real time information capturing during inspections`,
          `Forecasting of Asset life based on codal life and inspection results`,
          `Proactive traction maintenance for improved reliability`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={1}>{`Our Goals`}</ItH2>
        <ItList color={1} items={[
          `Digitalization of Traction Assets and maintenance records`,
          `Elimination of physical inspection registers`,
          `Automated data validation and verification`,
          `Predictive and prioritized Asset Maintenance`,
          `Single point destination for all Traction Assets information`,
        ]} />
        <ItH3 tone={2}>{`Traction Assets Master`}</ItH3>
        <ItP>{`Submodules for Mast/Portal, Turnout/X-over, ATD, Cantilever, Section Insulator, Over line Structure, and more.`}</ItP>
        <ItH3 tone={3}>{`Inspection & Maintenance`}</ItH3>
        <ItP>{`Captures asset maintenance details, planning, and generates exception/compliances.`}</ItP>
        <ItH3 tone={4}>{`Failure Recording`}</ItH3>
        <ItP>{`Records OHE failures affecting punctuality and Power Block/Traffic Block.`}</ItP>
        <ItH3 tone={5}>{`Real Time Data Logging`}</ItH3>
        <ItP>{`Mobile app enables real time capturing and reporting of OHE defects with photographs.`}</ItP>
        <ItH3 tone={6}>{`GPS Based Tracking`}</ItH3>
        <ItP>{`Online map-based tracking of Patrolling teams and OHE assets.`}</ItP>
        <ItH3 tone={7}>{`Alerts & Integration`}</ItH3>
        <ItP>{`Exception generation, SMS alerts, and seamless integration with other Railway Asset systems.`}</ItP>
        <ItH3 tone={8}>{`Improved Data Accuracy`}</ItH3>
        <ItList color={9} items={[
          `Digitalization improves data collection and reduces errors`,
          `Optimal utilization of staff`,
        ]} />
        <ItH3 tone={10}>{`Availability`}</ItH3>
        <ItList color={1} items={[
          `No need to carry registers, all reports available online`,
          `Historical data retrieval for any number of years`,
        ]} />
        <ItH3 tone={12}>{`Reliable & Timely`}</ItH3>
        <ItList color={3} items={[
          `Optimum resource utilization and proactive maintenance`,
          `No time lag between data gathering and analysis`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={2}>{`More Benefits`}</ItH2>
        <ItList color={1} items={[
          `Standardized formats for data capture at centralized location`,
          `Automatic validation and verification of data`,
          `Forecasting of Asset life based on codal life and inspection results`,
          `Customized/parameter-driven reports for better decision making`,
          `Intelligent actionable reports available anytime anywhere`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={3}>{`Milestone`}</ItH2>
        <ItList color={1} items={[
          `2018`,
        ]} />
        <ItH3 tone={2}>{`Implemented Since`}</ItH3>
        <ItP>{`TDMS has been successfully implemented since 2018`}</ItP>
      </ItCard>
    </ItTopicPage>
  )
}

export default TDMS
