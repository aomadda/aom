import { FinTopicPage, FinCard, FinH2, FinP, FinTable } from '@/components/topics/financial-rules/FinTopicShell'

export const metadata = {
  title: 'Revenue Expenditure | AOM Adda',
}

const notes = [
  'Revenue in nature, but the firm derives benefits for a period of more than one year.',
  'But we cannot categorize this expenditure as Capital. Because such expenditures do not result in the acquisition of an Asset.',
  'Hence, these expenses are proportionately deferred over the period for which its benefits are derived. (More than one Year) . Complies Matching Principle',
  'Best example is Heavy Advertisement expenses incurred during launch of New product to reach the public. But the results (i.e., Sales) showing its benefits over the period of 2 to 3 years.',
  'Treatment: Deferred Revenue expenditure shown as Asset in Balance Sheet till it was written off in Profit & Loss Account for a period of 3 to 5 years.',
]

const comparison = [
  ['Daily operations & maintenance', 'Assets – acquiring, upgrading & extending the life'],
  ['For Running the Business or Organisation', 'Expanding or improving the Business'],
  ['Less than a Financial Year', 'More than a Financial year'],
  ['Expired cost', 'Unexpired cost'],
  ['Accounted in Profit & Loss Account as expenditure', 'Shown in Balance Sheet as an Asset'],
  ['Recurring', 'Non recurring or One time'],
]

const RevenueExpenditurePage = () => {
  return (
    <FinTopicPage title="Revenue Expenditure">
      <FinCard>
        {notes.map((note) =>
          note.startsWith('Treatment:') ? (
            <FinP key={note}>
              <strong className="font-semibold">Treatment:</strong> {note.slice('Treatment:'.length).trim()}
            </FinP>
          ) : (
            <FinP key={note}>{note}</FinP>
          ),
        )}
      </FinCard>
      <FinCard>
        <FinH2 tone={6}>Revenue Expenditure Vs Capital Expenditure</FinH2>
        <FinTable headers={['Revenue Expenditure', 'Capital Expenditure']} rows={comparison} />
      </FinCard>
    </FinTopicPage>
  )
}

export default RevenueExpenditurePage
