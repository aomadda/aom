import { ItTopicPage, ItCard, ItH2, ItH3, ItList, ItP } from './ItTopicShell'

const PMS = () => {
  return (
    <ItTopicPage title={`PARCEL MANAGEMENT SYSTEM (PMS)`}>
      <ItCard>
        <ItP>{`A comprehensive IT-enabled solution for parcel booking, tracking, and management across Indian Railways`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={0}>{`Challenges We Address`}</ItH2>
        <ItList color={1} items={[
          `To strengthen parcel booking and movement system using IT`,
          `Removal of manual calculations and imposing of penalties`,
          `Online Internet based parcel booking facility`,
          `To facilitate tracking of parcels sent through Indian Railways`,
          `To leverage state-of-art technological solutions`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={1}>{`Our Goals`}</ItH2>
        <ItList color={1} items={[
          `IT enablement of Parcel booking and tracking system throughout Indian Railways`,
          `Automatic calculation of undercharge, demurrage and wharfage penalties`,
          `Online access to General public for parcel booking activities`,
          `Tracking parcel with barcode technology and SMS`,
          `Technology driven Parcel Management System implementation`,
        ]} />
        <ItH3 tone={2}>{`Parcel Booking`}</ItH3>
        <ItP>{`Forwarding note generation, Railways Receipt generation, Parcel Way Bills, and SMS-based alerts to consignor and consignee.`}</ItP>
        <ItH3 tone={3}>{`Barcode Printing (IR)`}</ItH3>
        <ItP>{`Generate 2D Barcode Stickers for tracking consignments with Receipt no., source and destination information.`}</ItP>
        <ItH3 tone={4}>{`Loading/Unloading`}</ItH3>
        <ItP>{`Prioritized loading, advance information, Hand Held Terminals for real-time status updates and SMS alerts.`}</ItP>
        <ItH3 tone={5}>{`Delivery Module`}</ItH3>
        <ItP>{`Generation of delivery gate pass, automatic calculation of charges, and SMS alerts upon delivery.`}</ItP>
        <ItH3 tone={6}>{`MIS Reporting`}</ItH3>
        <ItP>{`Generate reports for daily transactions in various formats required by station, division, TA and zonal offices.`}</ItP>
        <ItH3 tone={7}>{`Lease e-Registration`}</ItH3>
        <ItP>{`Online registration for new Lease holders to participate in e-tendering of luggage compartments.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={2}>{`Key Features`}</ItH2>
        <ItList color={1} items={[
          `Direct capture of parcel weight electronically`,
          `Universal windows for all destinations for booking`,
          `Single window for weighment and cash payment`,
          `Advance unloading guidance about inward parcel`,
          `Tracking parcel with barcode technology and SMS`,
          `Train Master entry along with scales by Railways`,
          `e-Forwarding Note facility for general public`,
        ]} />
        <ItH3 tone={2}>{`Customer Benefits`}</ItH3>
        <ItList color={3} items={[
          `Track latest status through internet and SMS`,
          `Reduction in time required for weighment and booking`,
        ]} />
        <ItH3 tone={4}>{`Staff Benefits`}</ItH3>
        <ItList color={5} items={[
          `Automatic freight calculation based on latest rules`,
          `Reduction in human errors`,
        ]} />
        <ItH3 tone={6}>{`Railway Benefits`}</ItH3>
        <ItList color={7} items={[
          `Loading as per priority, curtailing malpractices`,
          `Beneficial to Accounts for internal check`,
          `Reduction in Claims`,
          `Potential for revenue generation`,
        ]} />
      </ItCard>

      <ItCard>
        <ItH2 tone={3}>{`Milestones Achieved`}</ItH2>
        <ItList color={1} items={[
          `67`,
        ]} />
        <ItH3 tone={2}>{`Divisional HQs Commissioned`}</ItH3>
        <ItP>{`Successfully implemented across major divisional headquarters`}</ItP>
        <ItList color={3} items={[
          `87+`,
        ]} />
        <ItH3 tone={4}>{`Stations Covered`}</ItH3>
        <ItP>{`Extensive network coverage across railway stations`}</ItP>
      </ItCard>
    </ItTopicPage>
  )
}

export default PMS
