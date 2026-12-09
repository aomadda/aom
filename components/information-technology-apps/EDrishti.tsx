import { ItTopicPage, ItCard, ItH2, ItH3, ItList, ItP } from './ItTopicShell'

const EDrishti = () => {
  return (
    <ItTopicPage title={`E-DRISHTI / RAILDRISHTI`}>
      <ItCard>
        <ItP>{`Modern All-in-One DSS dashboard providing real-time insights and transparency for Indian Railways stakeholders`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={0}>{`Challenges We Address`}</ItH2>
        <ItList color={1} items={[
          `Real-time availability of mammoth information to top management`,
          `Zero compilation and information collection time delays`,
          `Error free data for Quick-Analysis, decision making & monitoring`,
          `Digitally promote Transparency and accountability`,
          `Bring information from myriad sources under single window`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={1}>{`Our Goals`}</ItH2>
        <ItList color={1} items={[
          `Provide meaningful information through data mining`,
          `Data Analytics based SWOT Analysis of major KPIs`,
          `24*7 availability of current information`,
          `Development of G2C tool for government communication`,
          `Empower citizens with Multi-media monitoring features`,
        ]} />
        <ItH3 tone={2}>{`KPIs At a Glance`}</ItH3>
        <ItP>{`Important KPIs including Earnings, Expenditure, Tickets, Passengers, Freight Loading, Punctuality, and more with trend analysis.`}</ItP>
        <ItH3 tone={3}>{`Services`}</ItH3>
        <ItP>{`Six services including PNR enquiry, ODC application, Complaint Enquiry, Tender Enquiry, Shramik Enquiry, and Freight enquiries.`}</ItP>
        <ItH3 tone={4}>{`LIVE Kitchen Feeds`}</ItH3>
        <ItP>{`Live feeds from Railway kitchens allowing public to observe food preparation and packaging for transparency.`}</ItP>
        <ItH3 tone={5}>{`Trains On Run`}</ItH3>
        <ItP>{`Real-time view of all passenger and freight trains on country map with running status and contact information.`}</ItP>
        <ItH3 tone={6}>{`Grievances`}</ItH3>
        <ItP>{`Track Railway-related grievances with status monitoring, zone-wise breakup, and complaint type analysis.`}</ItP>
        <ItH3 tone={7}>{`Shramik Kalyan`}</ItH3>
        <ItP>{`Self-service enquiry mechanism for unorganized sector labourers to check wages, contractors, and mandays.`}</ItP>
        <ItH3 tone={8}>{`Achievements`}</ItH3>
        <ItP>{`View achievements of Indian Railways as a whole and achievements in various states and constituencies, including 100 days achievements of government.`}</ItP>
        <ItH3 tone={9}>{`Heritage`}</ItH3>
        <ItP>{`Cultural aspect showcasing Rail heritage, memorable journeys, 360 degree Virtual Tours, and tourism desk for Railway-related services.`}</ItP>
        <ItH3 tone={10}>{`Station Beautification`}</ItH3>
        <ItP>{`Monitor progress of major initiatives for Passenger Amenities with before and after images across IR network.`}</ItP>
        <ItH3 tone={11}>{`Freight Calculator`}</ItH3>
        <ItP>{`Freight calculator for transportation by Railways and links to nine important Railway websites from citizen's perspective.`}</ItP>
        <ItH3 tone={12}>{`Information Availability`}</ItH3>
        <ItList color={3} items={[
          `Real time availability with zero delays`,
          `Automated data integrations`,
          `Minimal chances of data errors`,
        ]} />
        <ItH3 tone={14}>{`Live Monitoring`}</ItH3>
        <ItList color={5} items={[
          `Live Kitchen streams visibility`,
          `Station Development Photographs`,
          `Significant improvements in cleanliness`,
        ]} />
        <ItH3 tone={16}>{`Digital India Initiative`}</ItH3>
        <ItList color={7} items={[
          `Single window for various stakeholders`,
          `As a "Digital India Digital Rail initiative"`,
          `Information and services availability`,
        ]} />
        <ItH3 tone={18}>{`Decision Support System`}</ItH3>
        <ItP>{`First of a kind monitoring DSS mechanism for quick monitoring and decision making in Indian Railways, considered as one of the achievements in NDA government's 5 years achievement list.`}</ItP>
        <ItH3 tone={19}>{`Transparency`}</ItH3>
        <ItP>{`Digital step in promoting transparency and accountability by sharing government statistics, initiatives, and achievements with general public.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={2}>{`Milestones Achieved`}</ItH2>
        <ItList color={1} items={[
          `3.25 Cr+`,
        ]} />
        <ItH3 tone={2}>{`Page Views`}</ItH3>
        <ItP>{`Total page views on the platform`}</ItP>
        <ItList color={3} items={[
          `40+`,
        ]} />
        <ItH3 tone={4}>{`Applications Integrated`}</ItH3>
        <ItP>{`Number of applications integrated into the platform`}</ItP>
        <ItList color={5} items={[
          `5 Lakh+`,
        ]} />
        <ItH3 tone={6}>{`Station Photos`}</ItH3>
        <ItP>{`Station photographs uploaded to the platform`}</ItP>
      </ItCard>
    </ItTopicPage>
  )
}

export default EDrishti
