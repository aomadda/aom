import React from 'react'
import { FinTopicPage } from './FinTopicShell'

const revenueReceiptHeads = [
  '1001: Indian Railways - Miscellaneous Receipts',
  '1002: Indian Railways - Commercial Lines - Revenue Receipts (includes sub-heads/abstracts for coaching earnings, goods earnings, sundry other earnings, etc.)',
  '1003: Indian Railways - Strategic Lines - Revenue Receipts',
]

const expenditureHeads = [
  '3001: Indian Railways - Policy Formulation, Direction, Research and other Miscellaneous Organisation (covers Railway Board, RDSO, etc.)',
  '3002: Indian Railways - Commercial Lines - Working Expenses',
  '3003: Indian Railways - Strategic Lines - Working Expenses',
  '3004: Indian Railways - Open Line Works (Revenue)',
  '3005: Payments to General Revenues (e.g., dividends, contributions)',
  '3006: Appropriation from Railway Surplus',
  '3007: Repayment of Loans taken from General Revenues',
]

const abstractHeads = [
  'Abstract A: General Superintendence and Services',
  'Abstract B: Repairs and Maintenance of Permanent Way and Works',
  'Abstract C: Repairs and Maintenance of Motive Power',
  'Abstract D: Repairs and Maintenance of Carriage and Wagon',
  'Abstract E: Repairs and Maintenance of Plant and Equipment',
  'Abstract F: Operating Expenses - Rolling Stock and Equipment',
  'Abstract G: Operating Expenses - Traffic',
  'Abstract H: Operating Expenses - Fuel',
  'Abstract J: Staff Welfare and Amenities',
  'Abstract K: Miscellaneous Working Expenses',
  'Abstract L: Provident Fund, Pension and Other Retirement Benefits',
  'Abstract M: Appropriation to Funds',
  'Abstract N: Suspense',
]

const capitalHeads = [
  '5002: Capital Outlay on Indian Railways - Commercial Lines (main head for most plan expenditure; includes sub-major/minor heads for assets)',
  '5003: Capital Outlay on Indian Railways - Strategic Lines',
]

const planHeadExamples = [
  '11: New Lines (Construction)',
  '14: Gauge Conversion',
  '15: Doubling',
  '16: Traffic Facilities (e.g., yard remodelling)',
  '21: Rolling Stock',
  '31: Track Renewals',
  '32: Bridge Works',
  '33: Signalling and Telecommunication Works',
  '35: Electrification Projects',
  '51: Staff Quarters',
  '53: Passenger Amenities',
  '(and others like road safety works, workshops, etc.; full list in Finance Code or Appendix IV).',
]

const otherRelatedHeads = [
  '0021: Income Tax (deductions related to railways)',
  '0049: Interest Receipts (e.g., on advances to staff)',
  '7002: Loans to Railways (to funds like DF, Capital Fund, etc.)',
  '7610: Loans to Government Servants (HBA, scooter, computer, etc.)',
  '8009: State Railway Provident Fund (SRPF)',
  '8011: Insurance and Pension Funds (e.g., CGEIS)',
  '8115: Depreciation/Renewal Reserve Funds (DRF)',
  '8121: General and Other Reserve Funds (e.g., Staff Benefit Fund - SBF)',
  '8337: Deposits of Railways',
  '8445: Railway Deposits (e.g., EMD, SD, unpaid wages)',
  '8660: Suspense Accounts - Railways',
  '8670: Cheques and Bills',
  '8671: Departmental Balances',
  '8672: Permanent Cash Imprest',
  '8675: Deposits with Reserve Bank',
  '8677: Remittances Into Bank (RIB)',
  '8787: Adjusting Account with Railways',
  '8790: Accounts with States, etc. (Railways)',
  '8797: Exchange Accounts (Transfer Transactions)',
]

const MajorHeads = () => {
  return (
    <FinTopicPage title="Major Heads Overview">
        

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-base leading-relaxed text-slate-800 sm:text-[1.05rem] sm:leading-[1.8]">
            Major Heads in Indian Railways form the top level of the government&apos;s List of Major and Minor Heads of
            Account, as detailed in the Indian Railway Finance Code Volume I & II and Account Code. They classify
            revenues, expenses, capital outlays, loans, and funds into distinct categories for budgeting and auditing,
            with nearly 30 key heads specific to railways.
          </p>
        </article>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-sky-800">
            Complete List of Key Major Heads
          </h2>
          <p className="mt-6 text-base leading-relaxed text-slate-700 sm:text-[1.05rem] sm:leading-[1.75]">
            The following table lists the primary Major Heads used in Indian Railways financial rules, grouped by type
            (revenue, expenditure, capital, etc.). Bolded ones are most frequently referenced.
          </p>
        </section>

        <section className="mt-8 space-y-8">
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-[15px] font-semibold leading-7 text-indigo-800">
              Revenue Receipt Heads (under Consolidated Fund - Revenue Account)
            </h2>
            <ul className="mt-6 space-y-4">
              {revenueReceiptHeads.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400" />
                  <span className="text-base leading-relaxed text-slate-800 sm:text-[1.05rem] sm:leading-[1.8]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-[15px] font-semibold leading-7 text-emerald-800">
              Expenditure Heads (Revenue Account - Working Expenses)
            </h2>
            <ul className="mt-6 space-y-4">
              {expenditureHeads.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-400" />
                  <span className="text-base leading-relaxed text-slate-800 sm:text-[1.05rem] sm:leading-[1.8]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-[15px] font-semibold leading-7 text-amber-800">
              Sub-Major Heads/Abstracts under 3002/3003 (Ordinary Working Expenses - 13 abstracts): These break down
              revenue working expenses.
            </h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {abstractHeads.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-[15px] font-semibold leading-7 text-violet-800">Capital Heads (Capital Account)</h2>
            <ul className="mt-6 space-y-4">
              {capitalHeads.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-fuchsia-400" />
                  <span className="text-base leading-relaxed text-slate-800 sm:text-[1.05rem] sm:leading-[1.8]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-base leading-relaxed text-slate-700 sm:text-[1.05rem] sm:leading-[1.75]">
              Expenditure under 5002/5003 is further classified by Plan Heads (treated as minor heads), such as:
            </p>

            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {planHeadExamples.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-[15px] font-semibold leading-7 text-rose-800">
              Other Related Major Heads (Loans, Funds, Deposits, Suspense, Remittances - often under Public Account)
            </h2>
            <ul className="mt-6 space-y-4">
              {otherRelatedHeads.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-amber-400" />
                  <span className="text-base leading-relaxed text-slate-800 sm:text-[1.05rem] sm:leading-[1.8]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-cyan-800">Allocation Structure</h2>
          <p className="mt-6 text-base leading-relaxed text-slate-800 sm:text-[1.05rem] sm:leading-[1.8]">
            Each Major Head breaks down hierarchically: Major Head → Sub-Major Head → Minor Head → Sub Head →
            Detailed Head → Object Head (Primary Unit). Example for PFA&apos;s HRA: 3002-01-200-210-211-04.
          </p>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-orange-800">Summary</h2>
          <p className="mt-6 text-base leading-relaxed text-slate-800 sm:text-[1.05rem] sm:leading-[1.8]">
            These Major Heads enable precise tracking of railway finances under erstwhile demands (e.g., 16 for
            capital works). Updates occur via Railway Board circulars or CAG&apos;s List of Major/Minor Heads, aligning
            with national five-year plans.
          </p>
        </section>
    </FinTopicPage>
  )
}

export default MajorHeads