import { ItTopicPage, ItCard, ItH2, ItH3, ItList, ItP } from './ItTopicShell'

const ICMS = () => {
  return (
    <ItTopicPage title={`INTEGRATED COACHING MANAGEMENT SYSTEM (ICMS)`}>
      <ItCard>
        <ItP>{`Comprehensive digital platform for monitoring punctuality, managing coaching operations, and providing integrated railway management solutions`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={0}>{`Challenges We Address`}</ItH2>
        <ItList color={1} items={[
          `Online Punctuality Analysis & Monitoring`,
          `Online asset failure reporting and analysis`,
          `Online analysis of coach holding and its utilization`,
          `Maintenance of Train Master over Indian Railways`,
          `Support to entire gamut of coaching operations`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={1}>{`Our Goals`}</ItH2>
        <ItList color={1} items={[
          `Online monitoring and reporting of Punctuality performance`,
          `Digitalization of all operational activities`,
          `Seamless Integration with train operation applications`,
          `Centralized data entry and reporting`,
          `Integrated application framework for seamless integration`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={2}>{`Core Modules`}</ItH2>
        <ItList color={1} items={[
          `PAM - Punctuality Analysis & Monitoring`,
          `COIS - Coaching Operations Information System`,
          `Passenger Loco Module - Operational activities`,
          `Utility & Mail - User feedback and management`,
          `Integration Service - IR systems integration`,
          `MIS Reports - Comprehensive reporting system`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={3}>{`Key Benefits`}</ItH2>
        <ItList color={1} items={[
          `Single point of Data entry and centralized reporting`,
          `Trend analysis of past years for improvement`,
          `System-generated Caution orders`,
          `Accurate coach reporting`,
          `Automated System generated VG`,
          `Automation of coach number sending to PRS`,
          `Online FTR Train(s) / Coach(es) booking`,
          `Time Table Integration & Distribution`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={4}>{`Improved Accuracy`}</ItH2>
        <ItList color={1} items={[
          `Single point of Data entry`,
          `Centralized reporting`,
          `Trend analysis capabilities`,
          `System-generated orders`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={5}>{`Automation`}</ItH2>
        <ItList color={1} items={[
          `Automated VG generation`,
          `Coach number automation`,
          `Improved Loco reporting`,
          `Online booking systems`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={6}>{`Integration`}</ItH2>
        <ItList color={1} items={[
          `Seamless system integration`,
          `Multiple IR systems`,
          `Centralized data access`,
          `Real-time synchronization`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={7}>{`Milestones Achieved`}</ItH2>
        <ItList color={1} items={[
          `20+`,
        ]} />
        <ItH3 tone={2}>{`Integrated Applications`}</ItH3>
        <ItP>{`Seamless system integration`}</ItP>
        <ItList color={3} items={[
          `400+`,
        ]} />
        <ItH3 tone={4}>{`Terminals`}</ItH3>
        <ItP>{`Active terminals across network`}</ItP>
        <ItList color={5} items={[
          `24X7`,
        ]} />
        <ItH3 tone={6}>{`Helpdesk`}</ItH3>
        <ItP>{`Round-the-clock support`}</ItP>
      </ItCard>
    </ItTopicPage>
  )
}

export default ICMS
