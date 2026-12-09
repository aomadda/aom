import { ItTopicPage, ItCard, ItH2, ItH3, ItList, ItP } from './ItTopicShell'

const NTES = () => {
  return (
    <ItTopicPage title={`NATIONAL TRAIN ENQUIRY SYSTEM (NTES)`}>
      <ItCard>
        <ItP>{`Comprehensive digital platform for real-time train information, schedules, and passenger services across Indian Railways`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={0}>{`Challenges We Address`}</ItH2>
        <ItList color={1} items={[
          `To keep the travellers informed about updated train schedules`,
          `Dissemination of information to public about trains cancelled / diverted`,
          `To facilitate passengers by providing expected Trains Arrival / Departure timings`,
          `To track Live Current Running status of any train on Indian Railways Network`,
          `Systematic communication of delays, rescheduling, cancellations to commuters`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={1}>{`Our Goals`}</ItH2>
        <ItList color={1} items={[
          `To provide passengers complete schedule of single/all trains with all stoppages`,
          `To provide commuters the expected train arrival / departure in next 2,4,6 or 8 hours`,
          `Facilitate information dissemination through multiple channels`,
          `To keep travellers informed about live Train running status & exceptions`,
          `Empower passengers with near real time passenger train running information`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={2}>{`Core Features`}</ItH2>
        <ItList color={1} items={[
          `Spot Your Train - Current running status and ETA/ETD`,
          `Train Schedule - Complete schedule with all stoppages`,
          `Live Station - Display boards at station replication`,
          `Trains between Stations - All trains between any two stations`,
          `Exceptional Trains - Cancelled, rescheduled, diverted trains`,
          `Website - Mobile compatible web interface`,
          `Mobile Apps - Android, Windows and iOS platforms`,
          `Display Boards - Platform and station information`,
          `Enquiry - Face to face and IVRS based services`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={3}>{`Key Benefits`}</ItH2>
        <ItList color={1} items={[
          `Wide Reach - 23 million passengers benefit daily`,
          `Customer Convenience - Quick and easy access to information`,
          `Mobility - No more long queues at enquiry counters`,
          `Real Time Information - Live train running position`,
          `Enhanced User Experience - Speed, simplicity and rich information`,
          `Multiple Channels - Website, Mobile Apps, Display Boards, IVRS`,
        ]} />
        <ItH3 tone={2}>{`Wide Reach`}</ItH3>
        <ItList color={3} items={[
          `23 million daily passengers`,
          `Growing internet users`,
          `Increased dependency`,
          `National coverage`,
        ]} />
        <ItH3 tone={4}>{`Customer Convenience`}</ItH3>
        <ItList color={5} items={[
          `Quick access to information`,
          `Speed and simplicity`,
          `Rich information content`,
          `Enhanced user experience`,
        ]} />
        <ItH3 tone={6}>{`Real Time Information`}</ItH3>
        <ItList color={7} items={[
          `Live train running position`,
          `Arrival/departure timings`,
          `Exception handling`,
          `Near real-time updates`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={4}>{`Milestones Achieved`}</ItH2>
        <ItList color={1} items={[
          `3.5Cr+`,
        ]} />
        <ItH3 tone={2}>{`Daily Enquiries`}</ItH3>
        <ItP>{`Millions of daily queries processed`}</ItP>
        <ItList color={3} items={[
          `80K+`,
        ]} />
        <ItH3 tone={4}>{`Concurrent Users`}</ItH3>
        <ItP>{`Simultaneous active users`}</ItP>
        <ItList color={5} items={[
          `8M+`,
        ]} />
        <ItH3 tone={6}>{`App Downloads`}</ItH3>
        <ItP>{`Mobile app installations`}</ItP>
      </ItCard>
    </ItTopicPage>
  )
}

export default NTES
