import { ItTopicPage, ItCard, ItH2, ItP } from './ItTopicShell'

const RMS = () => {
  return (
    <ItTopicPage title={`Railway Management System (RMS)`}>
      <ItCard>
        <ItP>{`The Rake Management System (RMS) is a key subsystem of the Freight Operations Information System (FOIS) in Indian Railways, designed for real-time tracking and management of freight rakes (wagon sets) and locomotives. It optimizes asset utilization, freight movement control, and decision-making by providing live data on wagon locations, train arrivals, load diversions, and rake linking.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={0}>{`Core Functions`}</ItH2>
        <ItP>{`RMS handles operational tasks like rake routing to minimize empty movements, platform/track allocation, crew constraints, and maintenance scheduling (e.g., weekly or mid-life rehab). It integrates with tools for train arrivals, load changes, and yard activities, using a 3-tier client-server setup with centralized databases across the network.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={1}>{`Development Phases`}</ItH2>
        <ItP>{`Implemented in phases, RMS started with bulk asset analysis before capturing individual wagon data for nationwide real-time visibility. This supports suburban and freight services, with ongoing enhancements for Mumbai's Central and Western Railways.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={2}>{`Benefits and Limitations`}</ItH2>
        <ItP>{`Key advantages include better rake life extension, mobility gains, and manager tools for optimal deployment. Shortcomings involve interface gaps with other systems, though future tech integrations aim to address them.`}</ItP>
      </ItCard>
    </ItTopicPage>
  )
}

export default RMS
