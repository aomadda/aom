import { EstTopicPage, EstCard, EstH2, EstP, EstList, EstTable } from './EstTopicShell'

const GovernmentPension = () => {
  return (
    <EstTopicPage title={`GOVERNMENT PENSION`}>
      <EstCard>
        <EstP>{`Government Pension is a monthly retirement benefit for Railway servants. Staff retire on superannuation at 60 years of age. A person born on the 2nd or subsequent date retires on the last day of the birth month. A person born on the 1st of any month retires on the last day of the previous month.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={0}>{`Voluntary Retirement`}</EstH2>
        <EstList color={1} items={[
          { mark: `1`, text: `Definition:` },
        ]} />
        <EstP>{`A person with 20+ years of qualifying service can voluntarily retire.`}</EstP>
        <EstList color={2} items={[
          { mark: `1`, text: `Notice Period:` },
        ]} />
        <EstP>{`3 months' notice for permanent Railway servants and one month's notice for temporary Railway servants.`}</EstP>
        <EstList color={3} items={[
          { mark: `1`, text: `Waiver:` },
        ]} />
        <EstP>{`A competent authority can waive the notice period with Accounts concurrence.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={4}>{`Pension Scheme`}</EstH2>
        <EstList color={5} items={[
          { mark: `1`, text: `Introduction Date:` },
        ]} />
        <EstP>{`The pension scheme was introduced on 1.4.57.`}</EstP>
        <EstList color={6} items={[
          { mark: `1`, text: `Applicability:` },
        ]} />
        <EstP>{`Liberalized pension rules apply to all Railway Servants appointed on or after 16.11.57.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={7}>{`Retirement Benefits`}</EstH2>
        <EstList color={8} items={[
          { mark: `1`, text: `PF and VPF contribution with interest.` },
          { mark: `2`, text: `Retirement gratuity or death gratuity.` },
          { mark: `3`, text: `Pension.` },
          { mark: `4`, text: `Commutation of pension.` },
          { mark: `5`, text: `Family pension in the case of death.` },
          { mark: `6`, text: `Group insurance amount in the case of death while in service.` },
          { mark: `7`, text: `Savings amount under group insurance scheme.` },
          { mark: `8`, text: `Cash equivalent to leave salary.` },
          { mark: `9`, text: `Composite transfer grant.` },
          { mark: `10`, text: `Settlement pass, kit and wagon pass.` },
          { mark: `11`, text: `Post retirement complimentary pass and Widow pass.` },
          { mark: `12`, text: `PLB for the service rendered prior to retirement or death.` },
          { mark: `13`, text: `Retention of Railway quarters for four months on normal rent.` },
          { mark: `14`, text: `Retention of Railway quarters up to two years on normal rent in the event of death while in service.` },
          { mark: `15`, text: `RELHS and DLI.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={9}>{`Compensation Pension`}</EstH2>
        <EstP>{`Granted to an employee discharged due to abolition of a permanent post, unless appointed to another post.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={0}>{`Invalid Pension`}</EstH2>
        <EstP>{`Granted to an employee who opts for retirement due to medical unfitness or medical de-categorization.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={1}>{`Retiring Pension`}</EstH2>
        <EstP>{`Granted to an employee permitted to retire after 55 years of age, or 30 years of service, or after 20 years of qualifying service under the voluntary retirement scheme.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={2}>{`Superannuation Pension`}</EstH2>
        <EstP>{`Granted to an employee who retires upon attaining the age of superannuation.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={3}>{`Calculation of Pension`}</EstH2>
        <EstList color={4} items={[
          { mark: `1`, text: `Method:` },
        ]} />
        <EstP>{`Pension is calculated at 50% of the last basic pay or average emoluments (last 10 months), whichever is more beneficial.`}</EstP>
        <EstList color={5} items={[
          { mark: `1`, text: `Limits:` },
        ]} />
        <EstP>{`Subject to a maximum of 50% of the highest basic pay and a minimum of Rs.9,000/- per month.`}</EstP>
        <EstList color={6} items={[
          { mark: `1`, text: `Running Staff:` },
        ]} />
        <EstP>{`For running staff, the basic pay is enhanced by 55%.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={7}>{`Qualifying Service`}</EstH2>
        <EstList color={8} items={[
          { mark: `1`, text: `Definition:` },
        ]} />
        <EstP>{`Total service minus non-qualifying service, if any.`}</EstP>
        <EstList color={9} items={[
          { mark: `1`, text: `Condition:` },
        ]} />
        <EstP>{`To be reckoned for pension, the service should be permanent and substantive. Temporary and officiating service without break followed by confirmation in the same or another post shall count in full as qualifying service.`}</EstP>
        <EstP>{`Some of the non-qualifying services are:`}</EstP>
        <EstList color={0} items={[
          { mark: `1`, text: `Service in non-pensionable employment.` },
          { mark: `2`, text: `Service as casual labour on daily rate.` },
          { mark: `3`, text: `Service paid from contingency.` },
          { mark: `4`, text: `Service rendered before attaining age of 18 years.` },
          { mark: `5`, text: `Periods of EXL availed other than on medical grounds.` },
          { mark: `6`, text: `Periods of suspension, unless treated otherwise.` },
          { mark: `7`, text: `When Foreign Service contribution for grant of pension is neither received nor waived.` },
        ]} />
        <EstP>{`The entire period of training of Group - C and D employees who are required to undergo initial training before taking charge of the post shall count as qualifying service.`}</EstP>
        <EstP>{`In the case of casual labourers absorbed after attaining temporary status, their service from the date of temporary status to the date of absorption will count to the extent of 50% as qualifying service. In the case of substitutes their service after completion of 4 months will qualify for pension.`}</EstP>
        <EstP>{`Qualifying service is worked out in blocks of six monthly periods and any fraction of 3 months and above is treated as a six monthly period. Maximum qualifying service for pension is limited to 33 years and a minimum of 10 years of qualifying service is necessary to earn monthly pension.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={1}>{`Average Emoluments`}</EstH2>
        <EstP>{`Average emolument means the Basic Pay drawn by the employee during the last 10 months immediately preceding the date of quitting service. During the period if the employee was on LHAP, EXL or suspension, the period should be ignored and an equal earlier period in which the employee has availed full salary is included for working out average emoluments.`}</EstP>
        <EstList color={2} items={[
          { mark: `1`, text: `When an employee retires on a day other than the last day of the month exact 10 months from the date of quitting should be taken for calculating average emoluments.` },
          { mark: `2`, text: `When an employee is on leave during the last 10 months and earned an increment in that period, though not drawn it shall count for average emoluments provided it had become due during the first 180 days of leave.` },
          { mark: `3`, text: `In the case of erroneous reversion the pay fixed on re-promotion, even on proforma basis shall count for calculation of average emoluments.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={3}>{`Additional Pension for Old Age Pensioners`}</EstH2>
        <EstP>{`The quantum of pension shall be increased for old age pensioners as follows:`}</EstP>
        <EstTable headers={[`Age of the pensioners`, `Additional pension`]} rows={[
          [`80 - 85 years`, `20% of basic pension`],
          [`85 - 90 years`, `30% of basic pension`],
          [`90 - 95 years`, `40% of basic pension`],
          [`95 - 100 years`, `50% of basic pension`],
          [`100 years or more`, `100% of basic pension`],
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={4}>{`Commutation of Pension`}</EstH2>
        <EstP>{`Pension can be commuted to an extent up to 40% without medical examination, if preferred within one year. The value of commutation is depending on the age of the employee as on the next date of birth and to calculate it the age factor is given in Commutation rules.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={5}>{`Retirement Gratuity`}</EstH2>
        <EstP>{`The payable amount is 1/4th of the emoluments for each completed six monthly period of qualifying service.`}</EstP>
        <EstP>{`Subject to a maximum of 16 ½ times of the emoluments. The total amount shall not exceed Rs.20 lakhs.`}</EstP>
        <EstP>{`It is calculated on the pay last drawn at the time of retirement and D.A. admissible there on. A minimum of 5 years of qualifying service is necessary to allow the benefit. In the case of running staff the pay is enhanced by 55% of the basic pay as pay element representing running allowance.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={6}>{`Death Gratuity`}</EstH2>
        <EstP>{`Death Gratuity is payable at the following rates in the event of death of the Railway servant:`}</EstP>
        <EstTable headers={[`Qualifying service`, `Gratuity`]} rows={[
          [`Less than one year`, `2 Times of Emoluments`],
          [`One year or more but less than 5 years`, `6 Times of Emoluments`],
          [`5 years or more but less than 11 years`, `12 Times of Emoluments`],
          [`11 years or more but less than 20 years`, `20 Times of Emoluments`],
          [`20 years or more`, `Half of the emolument for every completed six monthly period of qualifying service subject to maximum of 33 times of emoluments, provided the amount is not exceeding Rs. 20 lakhs`],
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={7}>{`Service Gratuity`}</EstH2>
        <EstP>{`Railway Servants retiring with less than 10 years of qualifying service are not entitled to pension. A lump sum payment called Service Gratuity is granted if the employee has completed a minimum of 6 months of service.`}</EstP>
        <EstP>{`It is paid at the rate of half a month's emolument (Basic Pay + DA) for each completed 6 monthly period of service. For running staff, the basic Pay is enhanced by 55%.`}</EstP>
        <EstP>{`The maximum limit for all kinds of gratuity is Rs.20 Lakhs. With effect from 2-9-08, the benefit of adding qualifying service for pension computation is withdrawn.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={8}>{`Withholding of Gratuity for non Vacation of Quarters after Retirement`}</EstH2>
        <EstP>{`Steps the Railway administration should take to discourage unauthorized retention of Railway accommodation after retirement:`}</EstP>
        <EstList color={9} items={[
          { mark: `1`, text: `No claim certificate should not be given unless quarters are vacated and all dues (rent, electricity) are cleared.` },
          { mark: `2`, text: `The entire amount of retirement/death gratuity should be withheld for non-vacation of quarters, to be released immediately upon vacation.` },
          { mark: `3`, text: `One set of post-retirement Pass should be disallowed for every month of unauthorized retention, with a show-cause notice issued.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={0}>{`Cash Equivalent to Leave Salary`}</EstH2>
        <EstP>{`A lump sum payment at retirement or death for LAP + LHAP at credit up to a maximum of 300 days (LAP + LHAP). For running staff, basic pay is enhanced by 30%.`}</EstP>
        <EstP>{`Rules for encashment of LHAP: Not eligible if having 300 days of LAP, but can encash LHAP up to (300-LAP) days if LAP is less than 300 days. Shortfall in LAP commutation of LHAP is not permissible. Effective from 1-9-08.`}</EstP>
        <EstList color={1} items={[
          { mark: `1`, text: `Encashment of LHAP formula:` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={2}>{`Family Pension`}</EstH2>
        <EstP>{`Calculated at a uniform rate of 30% of basic pay. Subject to a minimum of Rs.9,000/- and a maximum of 50% of highest basic pay in the Government.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={3}>{`Enhanced Family Pension`}</EstH2>
        <EstP>{`Payable to the family of a railway servant who dies in service. Duration: 10 years from the date of death without any upper age limit. In case of death of a pensioner, old rule will apply.`}</EstP>
        <EstP>{`Double of family pension or 50% of the Basic Pay last drawn whichever is less.`}</EstP>
        <EstP>{`It should be further ensured that the payment in no case fall less than the original pension of the employee. In the case of an employee entitled for compensation under WCA it will be worked out @ 1.5 times of the family pension.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={4}>{`Payment of Family pension and Enhanced Family Pension`}</EstH2>
        <EstList color={5} items={[
          { mark: `1`, text: `To the widow or widower till their lifetime or remarriage whichever is earlier.` },
          { mark: `2`, text: `Then to the wards in the order of their birth up to the age of 25 years for sons and up to the date of marriage or 25 years of age for daughters whichever is earlier.` },
          { mark: `3`, text: `If a son or daughter is invalid, it is paid in their turn first and then shifted to all other eligible wards in their order of birth.` },
          { mark: `4`, text: `Then it is reverted back to the invalid son or daughter till their lifetime. A medical certificate from the Railway Doctor should be produced for this purpose.` },
        ]} />
        <EstP>{`Where there is more than one legally wedded wife the family pension is paid in equal shares. Family pension to a minor child is paid through a guardian.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={6}>{`Relief on Pension`}</EstH2>
        <EstP>{`The Dearness relief as and when notified to compensate the rise in cost of living is calculated on gross pension.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={7}>{`Deposit Linked Insurance`}</EstH2>
        <EstP>{`On the death of the Railway servant the PF at credit is paid to the family with interest. In the preceding three years from the date of death, if PF is maintained at an average balance prescribed, an amount equal to the average balance or Rs.60,000 whichever is more is paid as DLI.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={8}>{`Group Insurance Scheme`}</EstH2>
        <EstP>{`CGEGIS was introduced on 01.01.1982. A sum of Rs.120, Rs.60, Rs.30 is recovered every month towards GIS contribution from Group A, B, and C employees respectively. The recovery is apportioned at the rate of 70% towards savings and 30% for insurance. In the event of the death of the Railway servant, the family is paid a sum of Rs.1,20,000, Rs.60,000, or Rs.30,000 as the case may be as insurance amount. The savings accumulation with interest is paid in both superannuation and death cases.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={9}>{`Disbursement of Pension`}</EstH2>
        <EstP>{`Pension is disbursed through Nationalised Banks and Treasuries. It is also arranged through Post Offices in the absence of Bank or Treasury.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={0}>{`Forfeiture of Pension`}</EstH2>
        <EstP>{`Pension is forfeited in full or in part for conviction or misconduct of the pensioner.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={1}>{`Retired Railway Employees Liberalized Health Scheme - 1997 (RELHS-97)`}</EstH2>
        <EstP>{`In terms of Board's letter No.2003/H/28/1/RELHS dated 12.10.2009, joining RELHS is mandatory for all retiring Railway employees. The retiring officers / staff unwilling to join this scheme should clearly submit his / her unwillingness in writing in the declaration proforma.`}</EstP>
        <EstP>{`Retiring / retired Railway Servant, who has put in a minimum of 20 years of Railway Service is eligible for enrolling himself as a beneficiary in this Scheme. 20 years service is not required for death / medically de-categorized cases. A medical card is issued for this purpose.`}</EstP>
        <EstP>{`Ministry of Health vide letter No. 11011/11/2016/CGHS (P) / EHS dated 09th January, 2017 has revised the rates of monthly contribution for availing the CGHS facility. The Pensioner also has to make contribution to avail medical facility of CGHS. Pensioner have an option to get their CGHS contribution on an annual basis (twelve months) or by making contribution for ten years for getting a pensioner CGHS card with life time validity. The similar scheme for retired railway employees is "Retired Employees Liberalized Health Scheme" (RELHS).`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={2}>{`PBC No.26/2017: Subscription rates of RELHS`}</EstH2>
        <EstP>{`The rate of contribution to join RELHS shall be last month's basic pay drawn or the subscription rate indicated at different levels (as per 7th CPC) enumerated below in the table below, whichever is lower.`}</EstP>
        <EstTable headers={[`S.N.`, `Levels in the Pay Matrix as per 7th CPC`, `Subscription rate to join RELHS in Rs.`]} rows={[
          [`01`, `Level 1 to 5`, `30,000/-`],
          [`Level 6`, `54,000/-`],
          [`Level 7 to 11`, `78,000/-`],
          [`Level 12 and above`, `1,20,000/-`],
        ]} />
        <EstP>{`This revised rate of subscription is applicable to those retiring and joining RELHS on or after the date of issue of the letter No.2017/II/28/1/RELHS dated 23.02.2017. Those who have already retired and are not members of RELHS will be governed by the rules prevalent at their time of retirement.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={3}>{`CONSTANT ATTENDANT ALLOWANCE`}</EstH2>
        <EstP>{`Pensioners who retired on disability pension under the Railway Services (Extraordinary Pension) Rules 1993 for 100% disability (where the individual is completely dependent on someone else for day-to-day functions) will be allowed a Constant Attendant Allowance of Rs.6,750/- per month. This allowance is in addition to the disability pension, following the lines existing in Defence Forces. The Railway Services (Extraordinary Pension) Rules, 1993, will be modified to this extent.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={4}>{`Computation of Average Emoluments`}</EstH2>
        <EstP>{`For Railway servants who have opted for fixation of pay in the revised Pay Structure and retire within 10 months from the date of coming over to the revised Pay Structure, the basic pay for the 10-month period preceding retirement shall be calculated by taking into account pay as follows:`}</EstP>
        <EstList color={5} items={[
          { mark: `1`, text: `(i)` },
          { mark: `2`, text: `For the period during which pay is drawn in the revised Pay-Structure, the pay considered will be Pay drawn in the prescribed pay band plus the applicable grade pay.` },
          { mark: `3`, text: `(ii)` },
          { mark: `4`, text: `For the remaining period during which pay is drawn in the pre-revised scale of pay, the calculation will include Basic pay plus dearness pay and actual DA appropriate to the basic pay at the rates in force on 1.1.2006 drawn during the relevant period.` },
        ]} />
      </EstCard>
    </EstTopicPage>
  )
}

export default GovernmentPension
