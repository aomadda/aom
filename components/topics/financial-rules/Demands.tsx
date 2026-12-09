import React from 'react'
import { FinTopicPage } from './FinTopicShell'

const demandsList = [
  ['1', 'Railway Board '],
  ['2', 'Miscellaneous Expenditure (General) '],
  ['3', 'General Superintendence and Services on Railways (Abstract A / SMH 01) '],
  ['4', 'Repairs and Maintenance of Permanent Way and Works (Abstract B / SMH 02) '],
  ['5', 'Repairs and Maintenance of Motive Power (Abstract C / SMH 03) '],
  ['6', 'Repairs and Maintenance of Carriages and Wagons (Abstract D / SMH 04) '],
  ['7', 'Repairs and Maintenance of Plant and Equipment (Abstract E / SMH 05) '],
  ['8', 'Operating Expenses - Rolling Stock and Equipment (Abstract F / SMH 06) '],
  ['9', 'Operating Expenses - Traffic (Abstract G / SMH 07) '],
  ['10', 'Operating Expenses - Fuel (Abstract H / SMH 08) '],
  ['11', 'Staff Welfare and Amenities (Abstract J / SMH 09) '],
  ['12', 'Miscellaneous Working Expenses (Abstract K / SMH 10) '],
  ['13', 'Provident Fund, Pension and Other Retirement Benefits (Abstract L / SMH 11) '],
  ['14', 'Appropriation to Funds (Abstract M) '],
  ['15', 'Dividend to General Revenues, Repayment of Loans from General Revenues and Amortization of Over Capitalisation '],
  ['16', 'Assets - Acquisition, Construction and Replacement (Capital Works; consolidated all capital sources)'],
]

const notes = [
  'Pre-1979: More granular; post-restructuring, Demands 3-12 map to core working expenses (Abstracts A-K).',
  'Demand 16: Single grant for all capital/plan expenditure (e.g., New Lines, Track Renewals) from sources like Capital, DRF, CF.',
  'Numerical Mapping: Abstracts use codes like A=03, B=04 (for computerization), matching Demand Nos. 3-12.',
  'Authorities control expenditure per Demand (e.g., PCE for 4, PFA for pensions).',
  'This structure supports performance budgeting and aligns with CAG audits.',
]

const Demands = () => {
  return (
    <FinTopicPage title="Demands for Grants Overview">
        

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-base leading-relaxed text-slate-800 sm:text-[1.05rem] sm:leading-[1.8]">
            In Indian Railways Financial Rules (Indian Railway Finance Code Vol. I & II), Demands for Grants represent
            parliamentary approvals for expenditure from the Consolidated Fund, restructured from April 1, 1979, into
            16 main Demands. They classify revenue, capital (now consolidated into Demand 16), pension, and
            miscellaneous expenses, corresponding to Sub-Major Heads under 3002/3003.
          </p>
        </article>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-sky-800">Complete List of Demands</h2>
          <p className="mt-6 text-base leading-relaxed text-slate-700 sm:text-[1.05rem] sm:leading-[1.75]">
            The standard list from Finance Code appendices:
          </p>

          <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm text-slate-800">
              <thead>
                <tr className="bg-linear-to-r from-amber-600 to-orange-600 text-white">
                  <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-white sm:px-5">
                    Demand No.
                  </th>
                  <th className="px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-white sm:px-5">
                    Name of Demand
                  </th>
                </tr>
              </thead>
              <tbody>
                {demandsList.map(([number, demand]) => (
                  <tr key={number} className="border-b border-slate-200 align-top transition-colors last:border-b-0 hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono font-semibold text-slate-800/90 sm:px-5">{number}</td>
                    <td className="px-4 py-3 leading-relaxed sm:px-5">{demand}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-[15px] font-semibold leading-7 text-indigo-800">Key Changes and Notes</h2>
          <ul className="mt-6 space-y-4">
            {notes.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-orange-400" />
                <span className="text-base leading-relaxed text-slate-800 sm:text-[1.05rem] sm:leading-[1.8]">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </section>
    </FinTopicPage>
  )
}

export default Demands