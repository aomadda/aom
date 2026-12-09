import { FinTopicPage, FinCard, FinTable } from '@/components/topics/financial-rules/FinTopicShell'

export const metadata = {
  title: 'Government Accounts – 3 Parts | AOM Adda',
}

const rows = [
  ['Article (Constitution of India)', '266(1)', '267(1)', '266(2)'],
  [
    'Receipts',
    'Coaching, Goods & Sundry Other Earnings',
    'Fixed Sum (Rs.30,000 Crores – Govt of India)',
    'Receipts other Than Consolidated Fund of India (PF, SBF, Appropriations to Railways Funds i.e., DRF, DF etc)',
  ],
  [
    'Payments',
    'Erstwhile Demands 1 to 16',
    'Unforeseen expenditure (New Service)',
    'Payments other than Consolidated Fund (PF withdrawals, SBF expenditure, Expenditure from Railway Funds i.e., DRF, DF etc)',
  ],
  ['Approval of Parliament', 'Prior approval', 'Post approval', 'Approval not required'],
  ['Sub parts', '1.Revenue 2.Capital 3. Debt', 'Nil', '1.Debt & Deposits 2.Remittances'],
]

const GovernmentAccountsPage = () => {
  return (
    <FinTopicPage title="Government Accounts – 3 Parts">
      <FinCard>
        <FinTable
          headers={['Basis', 'Consolidated Fund', 'Contingency Fund', 'Public Account']}
          rows={rows}
        />
      </FinCard>
    </FinTopicPage>
  )
}

export default GovernmentAccountsPage
