import { ItTopicPage, ItCard, ItH2, ItP } from './ItTopicShell'

const RTIS = () => {
  return (
    <ItTopicPage title={`Real Time Information System (RTIS)`}>
      <ItCard>
        <ItP>{`The Real Time Train Information System (RTIS) is Indian Railways' satellite‑ and GPS‑based system for automatic, continuous tracking of trains, developed by CRIS in collaboration with ISRO. It feeds live train‑movement data directly into the Control Office Application (COA) and National Train Enquiry System (NTES), improving train control and the accuracy of information given to passengers.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={0}>{`Purpose and objectives`}</ItH2>
        <ItP>{`RTIS was sanctioned to solve a long‑standing problem: automatic acquisition of train‑movement data (arrivals, departures, run‑throughs and mid‑section positions) without relying on manual charting and phone calls from stations.`}</ItP>
        <ItP>{`Its goals are to improve operational efficiency and punctuality through better train‑control information, and to enhance passenger information quality by providing near real‑time running status.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={1}>{`How RTIS works`}</ItH2>
        <ItP>{`A dedicated loco‑mounted device called the Indian Rail Navigator (IRN) determines the train's position and speed using the GPS Aided Geo‑Augmented Navigation (GAGAN) system and other GNSS signals.`}</ItP>
        <ItP>{`The outdoor unit on the loco rooftop houses antennas and modules for Mobile Satellite Service (MSS), GPS and 4G/3G data; the indoor unit in the cab includes the display, processing engine and communication modules.`}</ItP>
        <ItP>{`Using predefined geo‑fenced station coordinates and speed logic, the onboard software derives events such as arrival, departure, run‑through and unscheduled stoppages, plus mid‑section updates.`}</ItP>
        <ItP>{`These events and periodic position updates (typically every 30 seconds in mid‑section) are sent via ISRO's S‑band MSS and commercial 4G/3G networks to a Central Location Server at the CRIS data centre.`}</ItP>
        <ItP>{`The Central Location Server processes the data and forwards it to COA, where control charts are plotted automatically; COA in turn feeds NTES and related systems for passenger‑facing information.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={2}>{`Operational benefits`}</ItH2>
        <ItP>{`For train controllers, RTIS enables much closer tracking of train location and speed across the section without manual intervention, giving a more accurate basis for regulating traffic and managing crossings, pathing and turnarounds.`}</ItP>
        <ItP>{`Automatic plotting of control charts end‑to‑end reduces workload in control offices and eliminates errors and delays associated with manual charting by staff.`}</ItP>
        <ItP>{`Real‑time train running information helps optimise crew booking and utilisation, as the CMS/crew lobbies and control offices see more precise arrival predictions for incoming trains.`}</ItP>
        <ItP>{`For passengers, RTIS data—integrated into NTES, enquiry apps and websites—means more reliable ETA/ETD and current‑location messages, helping them plan station arrival better.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={3}>{`Roll‑out status`}</ItH2>
        <ItP>{`After successful trials on Rajdhani corridors (New Delhi–Guwahati and New Delhi–Mumbai), RTIS was approved for phased roll‑out across Indian Railways.`}</ItP>
        <ItP>{`Phase‑1 covered about 2,700 electric locomotives in 21 electric loco sheds, primarily on high‑density routes.`}</ItP>
        <ItP>{`Under Phase‑2, around 6,000 additional electric locomotives in about 50 loco sheds are to be equipped using ISRO's Satcom hub, and currently GPS feeds from roughly 6,500 locomotives (RTIS and the older REMMLOT devices combined) are being used for automatic charting and NTES information.`}</ItP>
        <ItP>{`Zonal railways like Eastern Railway report dozens to hundreds of locomotives already fitted with RTIS, with the system credited for improved punctuality monitoring, more accurate real‑time passenger information, and better operational planning.`}</ItP>
      </ItCard>
    </ItTopicPage>
  )
}

export default RTIS
