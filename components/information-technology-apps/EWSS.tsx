import { ItTopicPage, ItCard, ItH2, ItH3, ItList, ItP } from './ItTopicShell'

const EWSS = () => {
  return (
    <ItTopicPage title={`E-WORKING SOFTWARE SOLUTION (EWSS)`}>
      <ItCard>
        <ItP>{`Workflow-based electronic office solution customized for Railway needs to handle file movements and office automation`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={0}>{`Challenges We Address`}</ItH2>
        <ItList color={1} items={[
          `To reduce time involved in physical movement of files`,
          `To enable immediate tracking of any file within office, division or zone`,
          `A major shift in working culture from manual notings to online remarks`,
          `To ensure accountability for all actions by maintaining an audit trail`,
          `To conceptualise an effective electronic office management system`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={1}>{`Our Goals`}</ItH2>
        <ItList color={1} items={[
          `Improve efficiency and decision-making ability through digitalization`,
          `Provide effective online tracking mechanism for files/documents`,
          `Enhance decision-making capabilities with extensive search`,
          `Eliminate wear and tear associated with manual files`,
          `Workflow-based solution customized for Railway needs`,
        ]} />
        <ItH3 tone={2}>{`File Movement & Tracking`}</ItH3>
        <ItP>{`Complete solution for electronic file handling with Dakpad, File tray, E-Letter, forwarding letters, and search capabilities.`}</ItP>
        <ItH3 tone={3}>{`Manual File Tracking System`}</ItH3>
        <ItP>{`Tracks movement of manual files across SECR departments with search engine and performance evaluation reports.`}</ItP>
        <ItH3 tone={4}>{`Leave Module`}</ItH3>
        <ItP>{`Manages all leave types: Casual Leave, Restricted Holiday, HQ Leave, Average Pay, Half Pay, Encashment, and Ex-India Leave.`}</ItP>
        <ItH3 tone={5}>{`Tour Program Module`}</ItH3>
        <ItP>{`Online application and sanction of Tour Programs with tracking and automatic TA bill generation through TAJ application.`}</ItP>
        <ItH3 tone={6}>{`Non Stock Indent`}</ItH3>
        <ItP>{`Raising of Non Stock Indent requisition with customizable flow, online status tracking, and useful reports generation.`}</ItP>
        <ItH3 tone={7}>{`Add-ons`}</ItH3>
        <ItP>{`Store Tender Monitoring, Sick list entry, Emergency Quot, and other modules enhancing EWSS usability.`}</ItP>
        <ItH3 tone={8}>{`File Tracking`}</ItH3>
        <ItList color={9} items={[
          `Easy tracking with reports and search engine`,
          `Saves time and effort`,
          `Effective utilization of Human Resources`,
          `Central repository for information access`,
        ]} />
        <ItH3 tone={10}>{`Decision Making`}</ItH3>
        <ItList color={1} items={[
          `Extensive search capabilities`,
          `Instant access (24x7) to information`,
          `Reduces process completion time`,
          `Increases employee efficiency`,
        ]} />
        <ItH3 tone={12}>{`Environment Friendly`}</ItH3>
        <ItList color={3} items={[
          `Considerable reduction in paper usage`,
          `Major step towards green environment`,
          `Sustainable office practices`,
          `Digital transformation benefits`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={2}>{`Milestones Achieved`}</ItH2>
        <ItList color={1} items={[
          `3000+`,
        ]} />
        <ItH3 tone={2}>{`Registered Zonal Users`}</ItH3>
        <ItP>{`Active users across railway zones`}</ItP>
        <ItList color={3} items={[
          `15`,
        ]} />
        <ItH3 tone={4}>{`Years of Usage`}</ItH3>
        <ItP>{`Proven track record of successful implementation`}</ItP>
        <ItList color={5} items={[
          `50+`,
        ]} />
        <ItH3 tone={6}>{`Departments Covered`}</ItH3>
        <ItP>{`Comprehensive coverage across railway departments`}</ItP>
      </ItCard>
    </ItTopicPage>
  )
}

export default EWSS
