import { EstTopicPage, EstCard, EstH2, EstP, EstList } from './EstTopicShell'

const ModifiedAssuredCareerProgression = () => {
  return (
    <EstTopicPage title={`MACP`}>
      <EstCard>
        <EstP>{`Modified Assured Career Progression`}</EstP>
        <EstP>{`Financial upgradations`}</EstP>
        <EstP>{`Effective from`}</EstP>
        <EstList color={0} items={[
          { mark: `1`, text: `1/9/2008` },
        ]} />
        <EstList color={1} items={[
          { mark: `1`, text: `10` },
          { mark: `2`, text: `First FUG` },
          { mark: `3`, text: `20` },
          { mark: `4`, text: `Second FUG` },
          { mark: `5`, text: `30` },
          { mark: `6`, text: `Third FUG` },
        ]} />
        <EstP>{`years`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={2}>{`MODIFIED ASSURED CAREER PROGRESSION (MACP):`}</EstH2>
        <EstP>{`Key rules on FUG, pay fixation, promotion refusal, and 7th CPC related treatment.`}</EstP>
        <EstList color={3} items={[
          { mark: `1`, text: `MACP will be administered at 10, 20 and 30 years of service, the employee will move to immediate next pay Level in the new pay Matrix. The MACP scheme continues to be effective from 1/9/2008. There shall be three FUG under MACPS, counted from entry grade on completion of 10,20 and 30 years of services, respectively or 10 years of continuous service in the same level in Pay Matrix, whichever is earlier.` },
          { mark: `2`, text: `Regular service for the purpose of the MACPS shall commence from the date of joining of a post in direct entry grade on a regular basis either on direct recruitment basis or on absorption/re-employment basis. The Departmental screening committee will consider the case for grant of FUG under MACP scheme and assess the suitability of an employee. No stepping up of pay in the level would be admissible with regard to junior getting more pay than the senior on account of pay fixation under MACP scheme. The MACPS envisages merely placement in the immediate next higher level in the hierarchy of the pay matrix and thus it may be lower in certain cases than the level of the regular promotion. In such cases ,the higher level attached to the next promotional post in the hierarchy of the cadre will be given only at the time of regular promotion. No reservation order/roster shall apply to the MACPS.` },
          { mark: `3`, text: `The benefits of pay fixation available at the time of regular promotion shall also be allowed at the time of FUG under the scheme. There shall be no further fixation of pay at the time of regular promotion if it is in the same pay level as granted under MACPS. However, at the time of actual promotion if it happens to be in a post carrying higher pay level than what is available under MACPS, then the employee shall be placed in the level to which he is promoted.` },
          { mark: `4`, text: `The employee shall exercise an option to get this fixation done either on the date of promotion or wef the date of next increment viz.1st July or 1st January (whichever is beneficial)` },
          { mark: `5`, text: `Promotion/FUG granted in the past to those grades which are in the same Level in the pay matrix due to merger of pay scales of posts recommended by the 7th-PC shall be ignored for the purpose of granting upgradations under MACPS. The benefit of merger will accrue wef the date notification of the recruitment rules for the relevant post. As a result of the implementation of 7th-PC, if the Grade pay of the substantive post held by an employee is upgraded by granting a higher pay level, in such cases the MACP already granted to the employee shall be refixed. However, all the FUGs should be done strictly in accordance with the hierarchy of Levels in the pay matrix.` },
          { mark: `6`, text: `On grant of FUG, there shall be no change in the designation, classification or higher status. However, financial and certain other benefits which are linked to the pay drawn by an employee such as HBA, allotment of Govt.accomadation shall be permitted.` },
          { mark: `7`, text: `If a regular promotion has been offered but was refused by the employee before becoming entitled to an upgradation under the scheme, no FUG shall be granted allowed as the employee has not stagnated due to lack of opputunities. However, FUG has been allowed due to stagnation and the employee subsequently refuse the promotion, it shall not be a ground to withdraw the FUG. The employee shall however not be eligible to be considered for the further FUG till he agrees to be considered for promotion.` },
        ]} />
      </EstCard>
    </EstTopicPage>
  )
}

export default ModifiedAssuredCareerProgression
