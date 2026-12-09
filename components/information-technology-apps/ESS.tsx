import { ItTopicPage, ItCard, ItH2, ItH3, ItList, ItP } from './ItTopicShell'

const ESS = () => {
  return (
    <ItTopicPage title={`EMPLOYEE SELF SERVICE & INTERNAL APPLICATIONS (ESS)`}>
      <ItCard>
        <ItP>{`Comprehensive digital platform for CRIS employees to perform tasks online efficiently, securely, and user-friendly manner`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={0}>{`Challenges We Address`}</ItH2>
        <ItList color={1} items={[
          `To reduce time consumption in movement, processing and follow-ups of files`,
          `To enable immediate tracking of bills status, project financial status & other enquiries`,
          `To minimize the consumption of paper in office`,
          `To ensure accountability for all actions by maintaining an audit trail`,
          `To establish an effective, reliable and user-friendly in-house IT system`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={1}>{`Our Goals`}</ItH2>
        <ItList color={1} items={[
          `Improve efficiency and decision-making ability through digitalization`,
          `Provide effective online tracking mechanism for files/documents`,
          `Enhance decision-making capabilities with extensive search`,
          `Eliminate wear and tear associated with manual files`,
          `Facilitate CRIS employees in performing tasks online efficiently`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={2}>{`CRIS ESS Application Features`}</ItH2>
        <ItList color={1} items={[
          `ESS Dashboard - Employee info, messages, notices`,
          `Leave Module - Approvals and balance maintenance`,
          `Personal Bill claims & Approval`,
          `Tour Programs, Advances & Claim Expenses`,
          `Telephone & Mobile Bill Entry`,
          `Conference Hall Booking Requests`,
          `File Movement Tracking`,
          `CRIS Assets Management`,
          `Outsourced Staff Info Management`,
          `ID-Card Request & Printing`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={3}>{`Additional Features`}</ItH2>
        <ItList color={1} items={[
          `Bio-Data Module - Verification of qualification, family & address details`,
          `Send SMSs & Display Messages to targeted recipients`,
          `No-Dues Module - Clearance from different groups`,
          `Self-declaration for VPF, House Rent, I. Tax related`,
          `Enquiries/Downloads - Salary slips, Income Tax schedules, Form 16`,
          `Employee birthday notifications`,
          `Office orders and notices display`,
          `Links to other important applications`,
        ]} />
        <ItH3 tone={2}>{`File Tracking`}</ItH3>
        <ItList color={3} items={[
          `Easy tracking with reports and search engine`,
          `Saves time and effort`,
          `Effective utilization of Human Resources`,
          `Central repository for information access`,
        ]} />
        <ItH3 tone={4}>{`Decision Making`}</ItH3>
        <ItList color={5} items={[
          `Extensive search capabilities`,
          `Instant access (24x7) to information`,
          `Reduces process completion time`,
          `Increases employee efficiency`,
        ]} />
        <ItH3 tone={6}>{`Environment Friendly`}</ItH3>
        <ItList color={7} items={[
          `Considerable reduction in paper usage`,
          `Major step towards green environment`,
          `Sustainable office practices`,
          `Digital transformation benefits`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={4}>{`Milestones Achieved`}</ItH2>
        <ItList color={1} items={[
          `900+`,
        ]} />
        <ItH3 tone={2}>{`ESS Users`}</ItH3>
        <ItP>{`Active users across CRIS`}</ItP>
        <ItList color={3} items={[
          `7500+`,
        ]} />
        <ItH3 tone={4}>{`Salary Transactions`}</ItH3>
        <ItP>{`Annual salary-related transactions processed`}</ItP>
        <ItList color={5} items={[
          `12500+`,
        ]} />
        <ItH3 tone={6}>{`Leave Applications`}</ItH3>
        <ItP>{`Annual leave application transactions`}</ItP>
      </ItCard>
    </ItTopicPage>
  )
}

export default ESS
