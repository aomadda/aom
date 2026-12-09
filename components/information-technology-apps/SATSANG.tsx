import { ItTopicPage, ItCard, ItH2, ItP } from './ItTopicShell'

const SATSANG = () => {
  return (
    <ItTopicPage title={`Software Aided Train Scheduling And Network Governance (SATSANG)`}>
      <ItCard>
        <ItP>{`Software Aided Train Scheduling And Network Governance (SATSANG or SATSaNG) is a decision‑support system being developed by CRIS to help Indian Railways design and rationalise the all‑India working timetable using computer‑aided simulation and optimisation. It is meant to assist timetable planners in creating robust, conflict‑free schedules that use network capacity and resources more efficiently while maintaining passenger convenience.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={0}>{`Purpose and background`}</ItH2>
        <ItP>{`Creating a timetable on a network as large and busy as Indian Railways is a complex resource‑allocation problem, involving track capacity, rolling stock, locomotives and crew, all of which must be uniquely assigned so there are no conflicts at any point of time.`}</ItP>
        <ItP>{`Traditionally, zonal planners prepare timetables largely manually, then reconcile them inter‑zonally to form the all‑India timetable; SATSANG was conceived to provide software tools to support and systematise this planning process.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={1}>{`Core functions and capabilities`}</ItH2>
        <ItP>{`SATSANG provides a scheduling module that can model the network and simulate train movements under different timetable proposals, taking into account existing traffic, resource constraints and infrastructure.`}</ItP>
        <ItP>{`The system performs impact analysis of train delays and other perturbations on the timetable, helping planners understand how robust a proposed schedule is and where conflicts or knock‑on delays are likely to occur.`}</ItP>
        <ItP>{`A “Publish Report and Exchange Supporting System” (PRESS) module is designed to output the finalised timetable to downstream systems like COA, ICMS, PRS, NTES and CMS, as well as for publication in hard copy.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={2}>{`Technology and architecture`}</ItH2>
        <ItP>{`SATSANG is being developed in‑house by CRIS using Microsoft technologies such as Visual Studio (C#), WPF and the MVVM pattern for a rich graphical interface, with Oracle 11g as the centralised database.`}</ItP>
        <ItP>{`The application follows a three‑layer architecture and is hosted on terminal servers in the CRIS data centre in high‑availability mode, so that timetable planners across the network can access the tool centrally.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={3}>{`Role in network governance and mobility`}</ItH2>
        <ItP>{`By systematically detecting timetable conflicts and capacity bottlenecks, SATSANG supports “network governance” in the sense of enabling Railway Board and zonal planners to see where sections are saturated and how new trains or speed‑ups will affect the rest of the network.`}</ItP>
        <ItP>{`CRIS presentations link SATSANG to broader IT‑driven initiatives for train‑timetable optimisation, route capacity enhancement, and better prediction of delays, using simulation and analytics as key tools for decision‑making.`}</ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={4}>{`Implementation status and use`}</ItH2>
        <ItP>{`News reports from the early 2010s describe SATSANG as the “new timetable software” being introduced to make the timetable more robust with a focus on punctuality and passenger benefit, by factoring in delay‑impact and resource constraints.`}</ItP>
        <ItP>{`Later references in technical and audit documents mention SATSANG simulations being used, for example, to count thousands of timetable conflicts on sections of Prayagraj division, indicating that the tool is being applied at least in some corridors to support timetable rationalisation.`}</ItP>
      </ItCard>
    </ItTopicPage>
  )
}

export default SATSANG
