import { ItTopicPage, ItCard, ItH2, ItH3, ItList, ItP } from './ItTopicShell'

const RSMS = () => {
  return (
    <ItTopicPage title={`RPF SECURITY MANAGEMENT SYSTEM (RSMS)`}>
      <ItCard>
        <ItP>{`Comprehensive digital platform for Railway Protection Force operations, crime management, and security control`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={0}>{`Challenges We Address`}</ItH2>
        <ItList color={1} items={[
          `Modernize Control Room Operations and strengthen RPF Security Management`,
          `Enable quick sharing of multimedia rich information with Action Takers`,
          `Facilitate electronic recording and maintenance of Crime Records & Registers`,
          `Automate recording and exchange of Intelligence information`,
          `Leverage state-of-art technology for IT enablement of RPF operations`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={1}>{`Our Goals`}</ItH2>
        <ItList color={1} items={[
          `Digitalize Control Room Multimedia Messaging (Emergency, Crime, Intelligence)`,
          `Fully digitize Crime Records & Registers with minimum data entry`,
          `Online Crime Reviews & monitoring through DSS dashboards`,
          `Effective response to crisis situations through better monitoring`,
          `Easy to use system even for non-technical users`,
        ]} />
        <ItH3 tone={2}>{`Decision Support System (DSS)`}</ItH3>
        <ItP>{`Dashboard providing crisp glimpse of actions, alerts, upcoming events, crime cases, and performance metrics.`}</ItP>
        <ItH3 tone={3}>{`Control Room Messaging`}</ItH3>
        <ItP>{`Compose, Inbox, Outbox, Emergency messaging, attachments, archiving, and integration with crime records.`}</ItP>
        <ItH3 tone={4}>{`Crime Record and Register`}</ItH3>
        <ItP>{`Electronic maintenance of C3, C4, C5, RPUP Act registers with inter-linkage and advanced features.`}</ItP>
        <ItH3 tone={5}>{`Special Intelligence Branch`}</ItH3>
        <ItP>{`Automated recording and exchange of Intelligence information, forecasts, alerts, and mandatory reports.`}</ItP>
        <ItH3 tone={6}>{`Miscellaneous Crime (MC)`}</ItH3>
        <ItP>{`Covers crimes not in CRR module, non-crime incidents, heinous crimes, and passenger-related crimes.`}</ItP>
        <ItH3 tone={7}>{`Monthly Crime Review (MCR)`}</ItH3>
        <ItP>{`Report generating module with automatic compilation, data validation, and systematic report generation.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={2}>{`Helpdesk Module`}</ItH2>
        <ItP>{`Providing hand holding support to users for registering complaints and suggestions for the software.`}</ItP>
        <ItH3 tone={1}>{`Information Availability`}</ItH3>
        <ItList color={2} items={[
          `24X7 browser based system`,
          `Online Tracking Mechanism for all cases`,
          `Simultaneous availability at multiple locations`,
          `Effective crisis response through monitoring`,
          `Seamless data exchange between modules`,
        ]} />
        <ItH3 tone={3}>{`Easy to Use`}</ItH3>
        <ItList color={4} items={[
          `Auto generated reports through system data`,
          `User-friendly for non-technical users`,
          `Multi-lingual interface`,
          `Role based access & Audit Trail`,
          `Pictorial view for comparative analysis`,
        ]} />
        <ItH3 tone={5}>{`Workflow`}</ItH3>
        <ItList color={6} items={[
          `Workflow system for all types of approvals`,
          `Paperless working environment`,
          `Easing out work management`,
          `Audit trail of all actions`,
          `Future reference maintenance`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={3}>{`Milestones Achieved`}</ItH2>
        <ItList color={1} items={[
          `6000+`,
        ]} />
        <ItH3 tone={2}>{`Registered Users`}</ItH3>
        <ItP>{`Active users across the RPF network`}</ItP>
        <ItList color={3} items={[
          `3,00,000+`,
        ]} />
        <ItH3 tone={4}>{`Cases Registered`}</ItH3>
        <ItP>{`Crime cases processed through the system`}</ItP>
        <ItList color={5} items={[
          `1 Cr. +`,
        ]} />
        <ItH3 tone={6}>{`Messages Transmitted`}</ItH3>
        <ItP>{`Total messages sent across the network`}</ItP>
      </ItCard>
    </ItTopicPage>
  )
}

export default RSMS
