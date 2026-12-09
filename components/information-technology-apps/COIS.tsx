import { ItCallout, ItCard, ItH2, ItP, ItTopicPage } from './ItTopicShell'

const h = '\u2011'
const ld = '\u201c'
const rd = '\u201d'

const COIS = () => {
  return (
    <ItTopicPage title="Coaching Operations Information System (COIS)">
      <ItCard>
        <ItP>
          {`Coaching Operations Information System (COIS) is the coaching${h}stock counterpart of FOIS: it is an ICMS module that captures real${h}time events on passenger coaches and rakes and generates management information for planning, operating, and monitoring coaching services on Indian Railways. It gives operating staff and control offices a current picture of where each rake/coach is, how it is formed, and how it is running, so that coaching stock and timetabled services can be managed more efficiently.`}
        </ItP>
      </ItCard>

      <ItCard>
        <ItH2>Place within ICMS</ItH2>
        <ItP>
          {`COIS is one of the main modules of the Integrated Coaching Management System (ICMS), alongside the Punctuality Module (PAM), master${h}data (DATA) and the Coaching Maintenance Module (CMM).`}
        </ItP>
        <ItP>
          {`ICMS as a whole computerises coaching train running, coaching stock management and time${h}tabling, with COIS specifically focusing on operational use of rakes and coaches.`}
        </ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={1}>Core functions of COIS</ItH2>
        <ItP>
          {`COIS ${ld}captures events on coaches/rakes${rd} (arrivals, departures, attachments, detachments, rake examination, feedback, etc.) mainly at station and coaching${h}yard level, using these to build a live operating picture without separate batch ${ld}data feeding.${rd}`}
        </ItP>
        <ItP>
          {`The COIS data${h}entry sub${h}module at zonal HQ maintains master data such as rake links, yard infrastructure (lines, pits, platforms), coach master, and train schedules, which COIS then uses to validate and interpret field events.`}
        </ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={2}>Information and reports generated</ItH2>
        <ItP>
          {`From the captured events and master data, COIS produces reports like yard stock position (line${h}wise stock), vehicle guidance, rake availability, and other coaching${h}stock status reports for station, divisional, zonal and Railway Board levels.`}
        </ItP>
        <ItP>
          {`ICMS documentation notes that COIS provides detailed, near real${h}time information for planning, executing and monitoring passenger services, with minimal manual input once plans and links are set up.`}
        </ItP>
      </ItCard>

      <ItCard>
        <ItH2 tone={3}>Operational role and benefits</ItH2>
        <ItCallout>
          {`Together with PAM, COIS supports better management of coaching stock utilisation, punctuality, and adherence to rake links, by giving control offices and operating staff a common, up${h}to${h}date database instead of disparate paper registers and local charts.`}
        </ItCallout>
        <ItP>
          {`Railway operations references highlight COIS (for coaching) and FOIS (for freight) as key computerised systems that have significantly improved the ability of Indian Railways to track and manage movements and schedules of rolling stock compared with pre${h}computerisation practices.`}
        </ItP>
      </ItCard>
    </ItTopicPage>
  )
}

export default COIS
