import { FinTopicPage, FinCard, FinP } from './FinTopicShell'

const notes = [
  'Online platform launched on 9th August, 2016 – Procurement of Goods & Services by various Government Depts, Organisations, PSUs',
  'Managed by GeM SPV, 100% Government owned, Non Profit company under the Ministry of Commerce & Industry.',
  'Replaced the DGS&D – Directorate General of Supplies & Disposals.',
]

const figures = [
  ['Primary Buyers', '1.6 Lakhs'],
  ['Secondary Buyers', '2.3 Lakhs'],
  ['Service Categories', '330+'],
  ['Order Volume in a Year', '63 Lakhs'],
  ['Order Value in a Year', 'Rs. 4 Lakhs Crores Approx (GMV – Gross Merchandise Value)'],
  ['MSE share', 'Approx 50%'],
  ['Top Buyer', 'Ministry of Defence'],
]

const GovernmentEMarket = () => {
  return (
    <FinTopicPage title="GeM stands for Government electronic Marketplace">
      <FinCard>
        {notes.map((note) => (
          <FinP key={note}>{note}</FinP>
        ))}
        {figures.map(([label, value]) => (
          <FinP key={label}>
            <span className="font-semibold">
              {label}
              {label === 'MSE share' || label === 'Top Buyer' ? ' – ' : ': '}
            </span>
            {value}
          </FinP>
        ))}
      </FinCard>
    </FinTopicPage>
  )
}

export default GovernmentEMarket
