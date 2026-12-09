import { FinTopicPage, FinCard, FinH2, FinP, FinList } from '@/components/topics/financial-rules/FinTopicShell'

export const metadata = {
  title: 'The number of stages in Works Programme. | AOM Adda',
}

const stages = [
  'Advance Planning',
  'Advance Scrutiny Major Schemes',
  'Preliminary Works Programme (PWP)',
  'Final Works Programme (FWP)',
]

const stageNotes = [
  {
    title: 'Stage One - Formulation of Schemes as a Part of Advance Planning:',
    text: 'The Works Programme is not an isolated exercise for the year but is part of a continuous planning process from the level of Division to the Railway Board. Divisions - Plan for such works - either improvement in operations or removal of bottlenecks etc within the Division itself. Zonal Railway or Railway Board - Major Investment proposals which benefit a Zonal Railway or the Indian Railways as a whole should be planned. New Lines, GC, Doubling & Other Line capacity works - Rs. 150 Crores and above - Detailed Traffic & Engineering Surveys should be carried out. New Marshalling yards, Goods terminals, and Tranship yards - Work study teams should go into the actual work before the proposal. Rate of Return - 10 % and above When a number of works - to achieve a common objective - The ROR for the entire scheme should be worked out. If the Work covers two Zonal Railways, the Zonal Railway in which the major portion of the work falls should obtain figures from the contiguous /neighboring Zonal Railway for submitting joint figures of cost and financial implication i.e., ROR to the Railway Board',
  },
  {
    title: 'Stage Two - Advance Scrutiny of major schemes before PWP',
    text: 'All schemes costing Rs. 20 lakhs or above - worked out comprehensively with full details such as 1. Technical features 2. Cost break-up 3. Benefits expected to accrue 4. ROR 5. Sketch map Zonal Railways ensured that the cost of the project has been arrived at after the fullest possible investigation incl: ROR. After being scrutinized by the Railway Board, the Zonal Railways should be advised of the acceptance with or without any modifications for inclusion in the PWP. Track Renewal works - Rs. 20 lakhs and above - Proposals should comprise 1) Traffic density 2) Age of Track 3) Condition of Track components. These are initially scrutinized keeping in view the availability of P.Way materials, Progress of works already sanctioned etc, before inclusion in the PWP.',
  },
  {
    title: 'Stage Three - PWP - Preliminary Works Programme',
    text: 'PCE - Principal Chief Engineer - Responsible for preparation & submission of PWP in Zonal Railway The overall priorities within the ceilings given by the Railway Board - fixed by PCE duly consulting GM and other PHODs The Railway Board laid down the financial limits under Various Plan Heads. Zonal Railways has to make out their programmes for the following year duly vetted by the PFA. Permissible Cost (PC) = Ceiling (C) X Norms (N) - Throw Forward (TF) Ceiling = The Lumpsum Grant allocated to a particular Division. Norms = Likely Period of completion of works as per Norms stipulated by the Railway Board for PWP. Throw Forward = Throw Forward of ongoing works under Each Plan Head. June / July Each Year - Railway Board should convey the total outlay under each Plan Head within which the Works Programme should be framed by the Zonal Railway. Preference should be given to Works in Progress. Definition of Works in Progress: A work which has been sanctioned and for which funds have been allotted whether in the original or supplementary budget of a year should be treated as a "work in progress" for the next year. Select the New works which are expected to yield the maximum benefit (ROR) to the Railway. 1st September or any date fixed by the Board - Submission of PWP to the Railway Board with a proper financial appraisal of each work together with comments of PFA. Project cost - Based on firm data both as to quantity and rates at current price levels. Also, consider the increase in prices during the intervening period between PWP and FWP. But no other increase on account of change in the scope of the Project should be allowed. Each investment proposal should be accompanied by a detailed plan showing the scheduling of the project to match the traffic requirements and the financial outlay proposed for the year - for realistic funds allocation by the Railway Board.',
  },
  {
    title: 'Stage IV - Final Works Programme - FWP',
    text: "After examining the Individual Railways PWP and discussions with the GMs, the Railway Board will decide the works which should be undertaken during the following years' FWP. The Zonal Railways will modify their PWPs as a result of the Railway Board's decision and send their FWP to the Railway Board by the stipulated date. The Demand shall be for gross expenditure, the credits or recoveries being shown in the form of footnotes to Demands.",
  },
]

const WorksProgrammePage = () => {
  return (
    <FinTopicPage title="The number of stages in Works Programme.">
      <FinCard>
        <FinList color={2} items={stages.map((text, index) => ({ mark: String(index + 1), text }))} />
      </FinCard>
      {stageNotes.map((stage, index) => (
        <FinCard key={stage.title}>
          <FinH2 tone={index}>{stage.title}</FinH2>
          <FinP>{stage.text}</FinP>
        </FinCard>
      ))}
    </FinTopicPage>
  )
}

export default WorksProgrammePage
