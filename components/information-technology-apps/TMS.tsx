import { ItTopicPage, ItCard, ItH2, ItP } from './ItTopicShell'

const TMS = () => {
  return (
    <ItTopicPage title={`Terminal Management System (TMS)`}>
      <ItCard>
        <ItP>{`The Terminal Management System (TMS) is a vital module within Indian Railways' Freight Operations Information System (FOIS), focusing on commercial aspects of freight handling at terminals.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={0}>{`Key Functions`}</ItH2>
        <ItP>{`TMS manages the full cycle of goods traffic, from booking and weighing to delivery and online Railway Receipts (RRs) issuance, enabling electronic payments and reducing paperwork. It integrates with weighbridges and other FOIS components like RMS for seamless rake placement, unloading, and reloading at terminals.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={1}>{`Objectives and Benefits`}</ItH2>
        <ItP>{`Designed to cut wagon turnaround time by minimizing detention between unloading and reloading, TMS boosts efficiency and wagon utilization across freight terminals. It supports real-time transactions nationwide, with printed RRs handed to customers and future upgrades for inter-system communication.`}</ItP>
        <ItP>{`TMS has improved freight efficiency mainly by cutting paperwork and terminal detentions, giving divisions better visibility over rakes at terminals, and supporting faster commercial processing; network‑wide wagon turn‑round has fallen into the 4–6 day band in the FOIS/TMS era, though this improvement also reflects other operational and infrastructure changes. The actual gains vary by division and depend on how actively local management uses FOIS/TMS data to attack terminal bottlenecks.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={2}>{`Intended impact on wagon turnaround`}</ItH2>
        <ItP>{`When TMS was sanctioned, the Railway Board explicitly stated that it was being implemented “to improve wagon turnaround by reducing the gap between unloading and loading of wagons” and to “almost eliminate detention of wagons at terminal stations.”`}</ItP>
        <ItP>{`At the same time, the FOIS rake‑monitoring module was deployed at 235 locations, and the combined FOIS (RMS+TMS) package was expected to raise wagon productivity by giving operating officers a better real‑time picture of rake movements and terminal status.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={3}>{`How TMS improves terminal‑level efficiency`}</ItH2>
        <ItP>{`TMS computerises the full commercial cycle at goods sheds—booking, weighment, Railway Receipt (RR) generation, delivery and station accounting—so that consignment processing is done online instead of through manual registers; this reduces the time wagons wait at terminals for paperwork and billing to be completed.`}</ItP>
        <ItP>{`System‑generated RRs and features like online freight payment and freight‑outstanding confirmation shorten the time between loading and release of wagons by eliminating multiple manual checks and cash‑handling delays.`}</ItP>
        <ItP>{`TMS integrates with FOIS demand registration and wagon‑demand modules, giving customers and divisions an online channel to register demand for wagons and improving transparency in allotment, which helps divisions match rake supply to demand more efficiently.`}</ItP>
        <ItP>{`FOIS presentations on TMS list benefits such as invoice‑based consignment tracking, quick settlement of claims, and minimisation of “unconnected” wagons, all of which reduce unproductive wagon movements and simplify tracing and releasing detained stock.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={4}>{`Support tools for divisional planning`}</ItH2>
        <ItP>{`FOIS has added decision‑support tools on top of TMS/RMS, such as the GIS‑based FOIS MapView and the Terminal Pipeline Management System (TPMS), which use historical handling times, terminal capacities and transit times to predict congestion at unloading terminals from any source division.`}</ItP>
        <ItP>{`These tools allow divisional control offices to see where terminals are likely to choke and to regulate loading, divert rakes or adjust schedules proactively, thereby cutting avoidable terminal detention and helping maintain better wagon turn‑round.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={5}>{`Evidence from wagon turn‑round indicators`}</ItH2>
        <ItP>{`FOIS (RMS+TMS) was prototyped on Northern Railway around 2000 and later rolled out to all zones as a decision‑support system for better scheduling, quick turnaround of rakes, and real‑time consignment tracking.`}</ItP>
        <ItP>{`Broad‑gauge wagon turn‑round (WTR) for Indian Railways as a whole has fallen from around 11 days in 1950–51 to about 5.13 days by 2013–14, reflecting decades of improvements in mobility, loading/unloading practices and detention control.`}</ItP>
        <ItP>{`A case study of the mid‑2000s (an early FOIS/TMS period) shows WTR improving from 6.4 days in 2004–05 to 6.1 days in 2005–06, with corresponding gains in wagon‑kilometres per wagon per day and net tonne‑km per wagon per day.`}</ItP>
        <ItP>{`Recent Year Books report WTR around 4.7–5.1 days in 2022–23 and 2023–24, confirming that overall wagon cycle times are being held in a relatively efficient range despite rising traffic.`}</ItP>
        <ItP>{`These numbers show a clear long‑term improvement in wagon productivity in the FOIS/TMS era, but they also capture the impact of parallel measures (infrastructure augmentation, higher speeds, policy changes, mechanised handling, etc.), so the improvement cannot be attributed to TMS alone.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={6}>{`Division‑level experience and remaining bottlenecks`}</ItH2>
        <ItP>{`Zonal and divisional documents (for example, East Coast Railway's FOIS note) report that TMS is in use at all sanctioned terminals, that all rakes loaded are handled in TMS daily, and that customers can track consignments using the Freight Number Record (FNR) via SMS or online; this enhances customer responsiveness and allows local managers to see which rakes are stuck where.`}</ItP>
        <ItP>{`However, a nationwide performance audit on management of goods trains for 2008–13 found that in many sampled loading/unloading points, wagons still suffered average detentions exceeding 24 hours, pointing to persistent local issues such as slow loading practices, inadequate siding capacity, and under‑use of FOIS/TMS information.`}</ItP>
        <ItP>{`The same CAG review of FOIS highlighted that delays in real‑time data entry and incomplete interfaces (e.g., between TMS and weighbridges or yard systems) meant that FOIS's potential for “global tracking in real time” and rapid decision‑making was not always fully realised at the divisional level.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={7}>{`Overall assessment`}</ItH2>
        <ItP>{`TMS has clearly improved freight efficiency by digitalising goods‑shed commercial work, enabling online RRs and payments, strengthening cargo visibility, and supporting better divisional planning through FOIS‑based tools.`}</ItP>
        <ItP>{`Network‑level indicators such as WTR and wagon‑km per wagon per day show significantly better wagon productivity in the FOIS/TMS era than in earlier decades, even though the gains are the combined effect of many initiatives.`}</ItP>
        <ItP>{`At the same time, audit findings on persistent terminal detentions show that real improvements in wagon turnaround depend on how rigorously each division uses TMS/FOIS information in day‑to‑day operations, plus local investments in handling capacity and process discipline.`}</ItP>
      </ItCard>
    </ItTopicPage>
  )
}

export default TMS
