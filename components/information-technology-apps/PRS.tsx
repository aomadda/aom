import { ItTopicPage, ItCard, ItH2, ItH3, ItList, ItP } from './ItTopicShell'

const PRS = () => {
  return (
    <ItTopicPage title={`PASSENGER RESERVATION SYSTEM (PRS)`}>
      <ItCard>
        <ItP>{`World's largest online Railway reservation system providing transparent and modern technology-based ticket booking services`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={0}>{`Challenges We Address`}</ItH2>
        <ItList color={1} items={[
          `Reservation system for world's second largest populous country`,
          `Anywhere to anywhere ticket booking across the country`,
          `Multiple delivery channels - Counters, e-ticketing, etc.`,
          `Hassle free reservation services during peak hours`,
          `To leverage state-of-art technological solutions to bring about better passenger convenience and more transparency in Indian Railway reserved ticket booking system`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={1}>{`Our Goals`}</ItH2>
        <ItList color={1} items={[
          `Transparent Modern Technology based Reserved ticket booking system`,
          `Analytics and AI based fraud detection`,
          `Efficient utilization of available assets and services`,
          `Improve ticket distribution efficiency and earnings of Indian Railways`,
          `Computerization of Railway reservation has been a success story for Indian Railways`,
          `Passenger Reservation System is the world's largest online Railway reservation system that has been developed, implemented and maintained by Centre for Railway Information Systems (CRIS)`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={2}>{`CONCERT`}</ItH2>
        <ItList color={1} items={[
          `CONCERT (Country-wide Network for Computerized Enhanced reservation and Ticketing) is a mission critical Online Transaction Processing Application`,
          `Based on a distributed database model`,
          `Implemented using 3 tier Client Server architecture`,
          `4 data centres at New Delhi, Mumbai, Kolkata, and Chennai`,
          `Data centres provide access to end user terminal locations in their respective geographical territory`,
          `Each data centre hosts database for trains belonging to Railway zones under the specific data centre`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={3}>{`NGeT`}</ItH2>
        <ItList color={1} items={[
          `Next Generation e-Ticketing (NGeT) System brought paradigm shift in online rail reservation service`,
          `Simplifies day to day life of millions of citizens`,
          `Railway being one of the most popular transport medium and lifeline of our country`,
          `About 04 crore users spread all over the country`,
          `Provides facility of doing train berth/seat reservation from homes/offices or through mobile phones`,
          `No need to go to rail reservation centres`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={4}>{`RESERVATION CHARTS`}</ItH2>
        <ItList color={1} items={[
          `Enhances travel experience and brings greater transparency for Indian Railway passengers`,
          `Reservation Charts available for public view on the internet`,
          `Facilitates prospective passengers in getting information of vacant berths after chart preparation`,
          `Complete information of vacant berths from train source as well as intermediate locations`,
          `Prospective customer can use information for onboard booking of vacant berths by TTE`,
          `Feature available in web as well as mobile version`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={5}>{`MOBILE APP`}</ItH2>
        <ItList color={1} items={[
          `Indian Railway's e-ticketing System is one of the most essential services running in the country today`,
          `Caters to over 10 lakhs passengers daily (comprising 57 percent of total reserved passengers)`,
          `Passengers can book Railways reserved tickets without leaving their homes/offices`,
          `Android & iOS based mobile app "IRCTC Rail Connect" developed for reserved booking`,
          `Brings power of Next Generation E-ticketing System like High Performance and Enhanced Security`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={6}>{`PRIMES`}</ItH2>
        <ItList color={1} items={[
          `PASSENGER RESERVATION INFORMATION MANAGEMENT ENHANCED SYSTEM (PRIMES)`,
          `Developed to provide one-stop destination for all types of reports to Indian Railways`,
          `Includes MIS reports, DSS reports and analytics reports for reserved passengers, unreserved passengers and other IT systems`,
          `Available to Railway officials with live data of PRS and some data of UTS`,
          `Provides tool to analyze and deep dive into vast volume of data available with PRS`,
          `Covers passengers, utilization, and train and berth inventory details etc.`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={7}>{`PRS DATA-WAREHOUSE`}</ItH2>
        <ItList color={1} items={[
          `Data Warehouse system of PRS serves as Decision Support System (DSS) for Railway Managers`,
          `Furnishes trend analysis for utilisation and earnings of reserved segment of passenger traffic`,
          `Based on historical data`,
          `More than 250 reports available in Data Warehouse system of PRS`,
          `Provides access to past data of more than 10 years based on PNR records`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={8}>{`GUIDBA`}</ItH2>
        <ItList color={1} items={[
          `Database management system for PRS provides graphical user interface to Railway users`,
          `Used for changes in train, fare, stations, users and terminals definitions in the database`,
          `Back-office application used by Railway database administration staff`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={9}>{`DATA ANALYTICS`}</ItH2>
        <ItList color={1} items={[
          `Ever-increasing demand for transportation of goods and rise in passenger traffic`,
          `Pushing Indian Railways to increase capacity while managing assets across vast network`,
          `Industry focusing on effective asset utilization, improving operational efficiency, and enhancing safety`,
          `Aim to move from reactive strategy to proactive strategy`,
          `Data Analytics used for determining heavy demand routes, planning coach augmentation, new train planning, coach production forecasting and customer segmentation`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={0}>{`WAITLIST PREDICTION`}</ItH2>
        <ItList color={1} items={[
          `Critical functionality developed for Waitlist Confirmation Prediction`,
          `New system developed using advanced analytics concepts of machine learning`,
          `Model prepared using actual PNRs of more than 2 years`,
          `Web service based application developed to serve real time Waitlist Confirmation Prediction enquiries`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={1}>{`Key Benefits`}</ItH2>
        <ItList color={1} items={[
          `Digital Transformation - Computerization of complex business rules and transparent system`,
          `Enhanced Passenger Experience - Multiple touch points for convenience`,
          `Cashless Ecosystem - 73% transactions are cashless`,
          `Better Asset Utilization - Automatic release of vacant accommodation`,
          `Decision Support System - Visual dashboards for managers`,
          `World's Largest System - Developed and maintained by CRIS`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={2}>{`Milestones Achieved`}</ItH2>
        <ItList color={1} items={[
          `20.5L+`,
        ]} />
        <ItH3 tone={2}>{`Daily Passengers`}</ItH3>
        <ItP>{`Passengers booked per day`}</ItP>
        <ItList color={3} items={[
          `125Cr+`,
        ]} />
        <ItH3 tone={4}>{`Daily Earnings`}</ItH3>
        <ItP>{`Revenue generated per day`}</ItP>
        <ItList color={5} items={[
          `6900+`,
        ]} />
        <ItH3 tone={6}>{`Booking Counters`}</ItH3>
        <ItP>{`Manual booking counters`}</ItP>
        <ItList color={7} items={[
          `25K+`,
        ]} />
        <ItH3 tone={8}>{`Transactions/Min`}</ItH3>
        <ItP>{`Maximum booking transactions per minute`}</ItP>
        <ItList color={9} items={[
          `5.72Cr+`,
        ]} />
        <ItH3 tone={10}>{`User Accounts`}</ItH3>
        <ItP>{`Online user accounts`}</ItP>
        <ItList color={1} items={[
          `5L+`,
        ]} />
        <ItH3 tone={12}>{`Concurrent Users`}</ItH3>
        <ItP>{`Simultaneous active users`}</ItP>
      </ItCard>
    </ItTopicPage>
  )
}

export default PRS
