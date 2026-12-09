import { EstTopicPage, EstCard, EstH2, EstH3, EstP, EstList, EstTable, EstLink } from './EstTopicShell'

const NationalPensionScheme = () => {
  return (
    <EstTopicPage title={`NATIONAL PENSION SCHEME (NPS)`}>
      <EstCard>
        <EstP>{`This system is mandatory for all new recruits from 01-01-2004. The monthly contribution is 10% of (Basic Pay + DA). Government Contribution is now 14% for Central Government Employees. Both the amount will be deposited in a non-withdrawable tier-I account. No amount towards PF should be deducted. In addition to the above pension account, railway servant may also have a tier-II account at his option. The railway will not make any contribution to tier-II account. The employee can withdraw a part or whole of the amount in tier-II account at any time.`}</EstP>
        <EstP>{`Recoveries towards the contribution to tier-I account will commence from the first of the month following the month in which the employee has joined the service. At the time of appointment, every railway servant have to furnish, in the prescribed format, the details of name, designation, scale of pay, pay, date of birth, nominee for the fund, etc. Each Bill Drawing Officer have to consolidate the above details in respect of all the railway servants who have joined during the previous month and sent it to the associate bill-passing Accounts Officer by 7th of each month.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={0}>{`Permanent Pension Account Number (PPAN)`}</EstH2>
        <EstP>{`An unique 16 digit Permanent Pension Account Number (PPAN), in the pattern of:`}</EstP>
        <EstList color={1} items={[
          { mark: `1`, text: `1st to 4th digits -` },
          { mark: `2`, text: `calendar year in which the account is opened` },
          { mark: `3`, text: `5th digit -` },
          { mark: `4`, text: `Ministry code (Railways-5)` },
          { mark: `5`, text: `6th to 8th digits -` },
          { mark: `6`, text: `Zone / Production Unit code` },
          { mark: `7`, text: `9th to 11th digits -` },
          { mark: `8`, text: `Accounts Unit code` },
          { mark: `9`, text: `12th to 16th digits -` },
          { mark: `10`, text: `Employee number (running from January to December)` },
        ]} />
        <EstP>{`Once PPAN allotted will not be changed. The Accounts Officer will maintain an index register with all details and enter the PPAN allotted to the new entrants. The PPAN allotted will be intimated to the employee. The Accounts Officer will consolidate the details of new entrants in the prescribed format and send it to FA&CAO by 12th of each month.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={2}>{`Transfer, Death & Annual Statement`}</EstH2>
        <EstP>{`When the railway servant is transferred from one accounting unit to another, the balance in the tier-I account will not be transferred. However, in the LPC the PPAN, the month up to which the Employee's contribution and Railway's contribution has been transferred to Pension Fund will be indicated. If the employee is transferred during the month, the recovery under this scheme will be made by the office which draws salary. If the employee dies while in service the entire accumulation under tier-I account will be given to the spouse / dependent.`}</EstP>
        <EstP>{`At the end of each financial year, an annual statement showing the details of deduction and contribution made by the railways along with the interest allowed is prepared. The encashment of leave salary is admissible on account of retirement / death. Under this scheme, the Charge Allowance will be included in the pay. In case of running staff, 30% of pay will be included in the pay.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={3}>{`Partial Withdrawal: Purpose`}</EstH2>
        <EstList color={4} items={[
          { mark: `1`, text: `Higher Education for wards` },
          { mark: `2`, text: `Marriage of adopted child/child` },
          { mark: `3`, text: `House Building` },
          { mark: `4`, text: `Treatment` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={5}>{`Conditions`}</EstH2>
        <EstList color={6} items={[
          { mark: `1`, text: `Amount: Tier-1 account Max 25% of employee's contribution` },
          { mark: `2`, text: `Minimum 10 years contribution prior to withdrawal` },
          { mark: `3`, text: `Maximum 3 times in entire service` },
          { mark: `4`, text: `A Minimum interval of 5 years between two subsequent withdrawals` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={7}>{`General`}</EstH2>
        <EstList color={8} items={[
          { mark: `1`, text: `Cannot be attached by court without the permission from NPS Trust.` },
          { mark: `2`, text: `Cannot be pledged as security for loan etc. without permission from NPS Trust.` },
          { mark: `3`, text: `President (as in other service conditions) can withheld for pecuniary loss (T-1)` },
          { mark: `4`, text: `No settlement if judicial / departmental inquiry is pending till finalization.` },
          { mark: `5`, text: `In case of sanction of additional disability pension to transfer or adjust T-1 savings to government on taking acceptance unconditionally from deceased or family member in writing.` },
          { mark: `6`, text: `To stop recovery & contribution 3 months before retirement.` },
          { mark: `7`, text: `No default annuity scheme` },
          { mark: `8`, text: `Nomination Must & Only ECS Transaction.` },
        ]} />
      </EstCard>

      <EstCard>
        <EstH2 tone={9}>{`Settlement`}</EstH2>
        <EstTable headers={[`Event/Category`, `Lump Sum Details`, `Pension Details`]} rows={[
          [`Superannuation`, `Up to 2 Lakhs`, `Lump sum Payment, No Pension`],
          [`More than 2 Lakhs`, `60% - Lump sum, 40% - Annuity Purchase **`],
          [`VR/Resignation`, `Up to 1 Lakh`, `Lump sum, No pension`],
          [`Above 1 lakh`, `20% Lump sum, 80% - Annuity Purchase **`],
          [`Death`, `Up to 2 Lakhs`, `Lump sum payment to Nominee, No Pension`],
          [`Above 2 lakhs`, `20% Lump sum, 80% - Annuity Purchase **`],
        ]} />
        <EstP>{`** Superannuation: If not opted for 60% withdrawal, to get in writing and settlement at the age of 70 years.`}</EstP>
        <EstP>{`** VR/Resignation: To contribute NPS till attains the age for purchase of fund.`}</EstP>
        <EstP>{`Pension is Payable in the order - Subscriber, spouse, living mother and living father. After all the persons, purchase price shall be returned to son/daughter/legal heirs.`}</EstP>
      </EstCard>

      <EstCard>
        <EstH2 tone={0}>{`Additional Relief on Death/Disability`}</EstH2>
        <EstH3 tone={1}>{`On invalidation not attributable to duty`}</EstH3>
        <EstList color={2} items={[
          { mark: `1`, text: `Invalid pension calculated as per CCS(Pension) Rules 1972.` },
          { mark: `2`, text: `Retirement Gratuity.` },
        ]} />
        <EstH3 tone={3}>{`Death in service not attributable to duty`}</EstH3>
        <EstList color={4} items={[
          { mark: `1`, text: `Family Pension calculated as per CCS(P) Rules, 1972` },
          { mark: `2`, text: `Death Gratuity` },
        ]} />
        <EstH3 tone={5}>{`Death in service attributable to duty`}</EstH3>
        <EstList color={6} items={[
          { mark: `1`, text: `Extraordinary Family Pension calculated as per CCS(Extraordinary Pension) Rules, and scheme of Liberalized Pension Awards.` },
          { mark: `2`, text: `Death Gratuity as per CCS(P) Rules, 1972.` },
        ]} />
        <EstH3 tone={7}>{`Discharge from service due to disease/injury attributable to duty`}</EstH3>
        <EstList color={8} items={[
          { mark: `1`, text: `Disability pension calculated as per CCS(Extraordinary Pension) Rules.` },
          { mark: `2`, text: `Retirement Gratuity as per CCS(P) Rules, 1972.` },
        ]} />
        <EstP>{`The Railway employee/Family will be paid DP/DR admissible from time to time in addition to the above benefits from 1.1.2004`}</EstP>
        <EstList color={9} items={[
          { mark: `1`, text: `Govt contribution to NPS to rise to 14% of basic salary.` },
        ]} />
        <EstP>
          Ref:{' '}
          <EstLink href="https://www.financialexpress.com/money/national-pension-scheme-bonanza-for-government-employees-govt-contribution-to-nps-to-rise-to-14-of-basic-salary/1405942/">
            financialexpress.com
          </EstLink>
        </EstP>
        <EstList color={0} items={[
          { mark: `1`, text: `Tier-1 and Tier-2, Difference-` },
        ]} />
        <EstP>
          Ref:{' '}
          <EstLink href="https://www.personalfinanceplan.in/difference-between-nps-tier-1-nps-tier-2-accounts/">
            personalfinanceplan.in
          </EstLink>
        </EstP>
      </EstCard>
    </EstTopicPage>
  )
}

export default NationalPensionScheme
