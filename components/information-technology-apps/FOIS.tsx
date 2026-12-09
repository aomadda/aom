import { ItTopicPage, ItCard, ItH2, ItList, ItP } from './ItTopicShell'

const FOIS = () => {
  return (
    <ItTopicPage title={`Freight Operation Information System (FOIS)`}>
      <ItCard>
        <ItH2 tone={0}>{`Introduction`}</ItH2>
        <ItList color={1} items={[
          `The Indian Railways carries nearly 1500 million tonnes of freight in a year.`,
          `This translates to about 6000 freight trains daily.`,
          `Freight trains bring two thirds of the Indian Railway revenues and are referred to as the bread earners for the Railways.`,
          `The major commodities carried by Indian Railways are Coal, Iron Ore, Foodgrains, Iron & Steel, Cement, Petroleum products, Fertilizer and Containerized Traffic.`,
          `There are specialized wagons to handle the transportation needs of the different types of commodities.`,
          `Unlike passenger carrying trains, freight trains do not run to a fixed schedule and thus making freight operations a highly information intensive activity.`,
          `Based on this information managers make allocation decisions continually to dynamically optimize utilization of resources like wagons, locomotives, crew and paths on the network.`,
          `Real time information allows good decision making and thus ensures high levels of mobility within the system.`,
          `The Freight Operations Information System (FOIS) was the first project which CRIS embarked upon.`,
          `In fact the creation of CRIS is a by product of this effort in the mid eighties.`,
          `FOIS began as an application to track and monitor the movement of wagons, locomotives and unit trains.`,
          `Now it is a complete management module for freight trains handling the billing and revenue collections as well.`,
          `It has played a major role in the improved wagon productivity on Indian Railways and the objective is to use the information to further improve productivity, customer service and thus meet the needs of a rapidly growing economy.`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={1}>{`Features`}</ItH2>
        <ItList color={1} items={[
          `Apart from monitoring the movement of freight trains, the system calculates freight and other charges based on complex rules of business and generates the Railway Receipt , the bill payable by the shipper.`,
          `Today electronic collection of freight has reached an astounding figure of more than Rs 500 crores per day.`,
          `The system has the capability of tracking and tracing consignments and publication of information to the end users.`,
          `Electronic Registration of Demand is also now a part of FOIS which brings convenience, speed and ease to customers through online registering of indents for Rakes and Wagons.`,
          `To bring in greater transparency, Indian Railways have begun automatic allotment of rakes to customers for select commodities based on priority rules, operational restrictions, and commercial agreements.`,
          `Services are provided to major customers by integrating FOIS with their legacy systems.`,
          `It is capable of keeping record of asset ownership and maintenance, which is now being integrated to an SAP based asset maintenance management system.`,
          `Most importantly, it also provides KPIs dashboards, real-time tracking of freight assets through GIS and generates a number of performance reports for terminals, train movements, asset use, financial statements and their trends over time that have been used for bringing about systemic improvements.`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={2}>{`FOISMapView- GIS Interface`}</ItH2>
        <ItP>{`FOISMapView- Indian Railways is a complex rail network spread across the country with phenomenal growth in volumes of traffic as well as continuous augmentation of infrastructure and network. It becomes imperative to leverage the enhanced analytical tools available with us for improved operations, monitoring of freight trains and optimization of rolling stock. FOIS has hither to been helping its stake holders monitor the freight business through MIS database represented in forms of data tables. FOISMapView - A GIS based monitoring and management tool has been designed and developed in CRIS which provides layered views of freight trains on Indian Railways network which can help plan the traffic flows and optimize freight operations. The FOISMapView has been designed to cater to Divisional, Zonal and Board levels of management for improved freight operations. It provides Geo-Spatial view of freight train performances, some of which are:`}</ItP>
        <ItList color={1} items={[
          `Position of all freight trains on IR Network.`,
          `Movement of freight trains from one zone/division to another zone/division across IR.`,
          `Position of Rakes on the network detailing commodity wise loading.`,
          `Position of all freight stock on IR - both loaded and empty on the network.`,
          `Monitor Inward/ Expected traffic flow at Interchange points along with real time monitoring of forecast for day against actual interchange.`,
          `Indicates new traffic O-Ds captured over IR network.`,
          `Indicates Rakes detaining beyond permissible free time on the network.`,
          `Loading trends of major commodities is available identifying the loading performances of terminals and their O-D on the network.`,
          `Section wise speed performance of freight trains across the network which is updated on real time basis. This is done by making use of real time sectional running data captured through Control Office Application and comparing it with the historical freight running data to work out the level of performance in the section on real time basis.`,
        ]} />
      </ItCard>
    </ItTopicPage>
  )
}

export default FOIS
