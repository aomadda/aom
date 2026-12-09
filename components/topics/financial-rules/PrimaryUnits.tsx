import React from 'react'
import { FinTopicPage } from './FinTopicShell'

const primaryUnitsList = [
  ['01', 'Salaries and Wages (Pay & Allowances of Departmental Establishment)'],
  ['02', 'Dearness pay and Dearness Allowances'],
  ['03', 'Productivity Linked Bonus'],
  ['04', 'House Rent Allowance'],
  ['05', 'Compensatory (City) Allowance. Wages -  deleted'],
  ['06', 'Interim Relief. Wages -  deleted'],
  ['07', 'Transport allowance'],
  ['08', 'Matching Contribution of Central Government towards Defined Contribution Pension System'],
  ['09', 'Wages of Casual labour'],
  ['10', 'Kilometer allowance'],
  ['11', 'Overtime allowance'],
  ['12', 'Night duty allowance'],
  ['13', 'Other allowances'],
  ['14', 'Fees and honoraria'],
  ['15', 'Transfer allowance'],
  ['16', 'Travelling expenses'],
  ['17', 'Air Travel Expense sanctioned in lieu of privilege passes'],
  ['18', 'Office Expenses'],
  ['19', 'Rental for P & T Telephone and call charges including Trunk Calls'],
  ['20', 'Leave encashment during service'],
  ['21', 'Advertising Expenses'],
  ['22', 'Utilities(excluding electricity)'],
  ['23', 'Rental for office equipment (other than Data Processing).'],
  ['24', 'Printing and Stationery including Publications'],
  ['25', 'Children education allowance'],
  ['26', 'Reimbursement of Medical'],
  ['27', 'Cost of materials from stock'],
  ['28', 'Cost of materials - Direct purchase'],
  ['29', 'Remuneration to Re-engaged staff, officers and consultants'],
  ['30', 'Cost of electrical energy'],
  ['31', 'booking of direct purchase of fuel as well as issue of Fuel from ‘Stock’ for ‘Other than Traction Purpose’ like for activities/output of track machines, generator sets, for road vehicles etc'],
  ['32', 'Contractual payments'],
  ['33', 'Transfer of debits/credits from other units- Now, this primary unit shall not be  used  for loco performance  (GTKM) debits/credits for which a new PU 61 has been created'],
  ['34', 'Intra-railway adjustment of wages on POH and other repairs from WMS account to revenue heads '],
  ['35', 'Intra-railway adjustment of material on POH and other repairs from WMS account to revenue'],
  ['36', 'Excise duty paid/payable for purchase of materials'],
  ['37', 'Customs duty paid/payable for purchase of materials (other than Countervailing & Additional custom duty ) -- deleted'],
  ['38', 'Sales Tax paid/payable for purchase of materials'],
  ['39', 'Air Travel (Domestic)'],
  ['40', 'Air Travel (Foreign)'],
  ['41', 'Value Added Tax'],
  ['42', 'Arrear Payments-Salary & Wages'],
  ['43', 'Arrear Payments-Dearness Pay & Dearness Allowances'],
  ['44', 'Arrear Payments- Allowances other than D.A'],
  ['45', 'Service Tax'],
  ['46', 'Countervailing Duty'],
  ['47', 'Additional Custom Duty'],
  ['48', 'Customs duty paid/payable for purchase of materials (other than Countervailing & Additional Custom Duty)'],
  ['50', 'Cost of computer hardware/system, Software/application software including expenditure on excise /customs and sales tax'],
  ['51', 'Cost of computer consumables'],
  ['52', 'Laptop procured by officers'],
  ['53', 'All India Leave Travel Concession (AILTC)'],
  ['54', 'Interest on delayed/non-deposit of NPS contribution'],
  ['60', 'Fuel from stock – home railway locomotives fuelled by foreign railway'],
  ['61', 'Transfers debit/credits of loco performance (GTKMs debits/ credits)'],
  ['63', 'Inter railway adjustment of wages/ labour cost on POH and other repairs from WMS account to revenue heads'],
  ['64', 'Inter-railway Adjustment of debits towards material used in POH and other repairs from WMS account to revenue heads'],
  ['72', 'Central GST (CGST)'],
  ['73', 'State GST (SGST)'],
  ['74', 'Union Territory GST (UTGST)'],
  ['75', 'Integrated GST (IGST)'],
  ['98', 'Credits or recoveries'],
  ['99', 'Other Expenses'],
]

const PrimaryUnits = () => {
  return (
    <FinTopicPage title="Primary Units Overview">
        

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-base leading-relaxed text-slate-800 sm:text-[1.05rem] sm:leading-[1.8]">
            Primary Units (PU), also called Object Heads, are the last two digits in Indian Railways&apos; 8-10 digit
            allocation codes (e.g., Demand-Source-Plan Head-Sub Head-Detailed Head-PU). They classify expenditure by
            element of cost (e.g., salaries, stores, contracts), enabling detailed analysis in revenue, capital
            (Demand 16), and pension budgets per Finance Code Volume II.
          </p>
        </article>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-sky-800">Complete List of Primary Units</h2>
          <p className="mt-6 text-base leading-relaxed text-slate-700 sm:text-[1.05rem] sm:leading-[1.75]">
            Standard PUs from Indian Railway Finance Code (Appendix 1) and allocation rules:
          </p>

          <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm text-slate-800">
              <thead>
                <tr className="bg-linear-to-r from-amber-600 to-orange-600 text-white">
                  <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-white sm:px-5">
                    PU Code
                  </th>
                  <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-white sm:px-5">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody>
                {primaryUnitsList.map(([code, description]) => (
                  <tr key={code} className="border-b border-slate-200 align-top transition-colors last:border-b-0 hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono font-semibold text-slate-800/90 sm:px-5">{code}</td>
                    <td className="px-4 py-3 leading-relaxed sm:px-5">{description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-indigo-800">Usage Examples</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              Track Renewal (PH 31): 16-00-31-21-22-01 → Salaries for renewal works.
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              Fuel: 10-08-00-00-00-24 → HSD/Diesel purchase.
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              PUs adapt slightly by Abstract/Demand but remain consistent for object-wise control.
            </div>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-emerald-800">Key Notes</h2>
          <ul className="mt-6 space-y-4">
            <li className="flex items-start gap-3">
              <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-rose-400" />
              <span className="text-base leading-relaxed text-slate-800 sm:text-[1.05rem] sm:leading-[1.8]">
                Works Budget: Emphasizes 01 (dept. pay), 04 (casual), 21 (contracts).
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-rose-400" />
              <span className="text-base leading-relaxed text-slate-800 sm:text-[1.05rem] sm:leading-[1.8]">
                Revenue: Focuses on fuel (24), power (06), rolling stock (12-16).
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-rose-400" />
              <span className="text-base leading-relaxed text-slate-800 sm:text-[1.05rem] sm:leading-[1.8]">
                Code 99: Residual head; minimized via precise classification.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-rose-400" />
              <span className="text-base leading-relaxed text-slate-800 sm:text-[1.05rem] sm:leading-[1.8]">
                This structure supports CAG audits and performance tracking.
              </span>
            </li>
          </ul>
        </section>
    </FinTopicPage>
  )
}

export default PrimaryUnits