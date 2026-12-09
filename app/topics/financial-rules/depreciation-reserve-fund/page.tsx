import { FinTopicPage, FinCard, FinH2, FinP, FinList } from '@/components/topics/financial-rules/FinTopicShell'

export const metadata = {
  title: 'DRF – Depreciation Reserve Fund | AOM Adda',
}

const notes = [
  'Established in 1924 (April 1st) - The Oldest Working Railway Fund',
  'The Previous Name - The Programme Revenue . The first two numerals (Capital classification of 8 Digits) - 21',
  'The Uniqueness is, Source is Revenue i.e., erstwhile Demand Number 14 (Internal i.e., from Railway’s Revenue) and the expenditure is Capital i.e., erstwhile Demand No.16',
  'Erstwhile Demand No.14 is now renamed as SMH - Sub Major Head 12 (under Major Head 3002 - Indian Railways Commercial Lines - Working Expenses)',
  'This is a Minor Head under the Major Head 8115 - Depreciation / Renewal Reserve Funds',
  'DRF Account will be maintained in the books of the Railway and in the office of the Railway Board',
]

const credits = [
  'Contributed annually from the Railway Revenues (as per the recommendations of RCC – Railway Convention Committee)',
  'The amount realized from the disposal of the original cost (at the Debit of Capital or DF)',
  'The amount of Interest earned on the balance of the Fund.',
]

const debits = [
  'The cost of replacements & renewals (incl: cost of dismantling, handling & shifting)',
  'The cost of replacement of Ballast (incl: improvement type)',
  'The cost at debit of Capital or DF of an Asset (other than Land) which is abandoned or disposed without being replaced.',
  'Modernization of Rolling Stock',
]

const DepreciationReserveFundPage = () => {
  return (
    <FinTopicPage title="DRF – Depreciation Reserve Fund">
      <FinCard>
        {notes.map((note) => (
          <FinP key={note}>{note}</FinP>
        ))}
      </FinCard>
      <FinCard>
        <FinH2 tone={2}>Credits:</FinH2>
        <FinList color={2} items={credits.map((text, index) => ({ mark: String(index + 1), text }))} />
      </FinCard>
      <FinCard>
        <FinH2 tone={3}>Debits:</FinH2>
        <FinList color={3} items={debits.map((text, index) => ({ mark: String(index + 1), text }))} />
      </FinCard>
      <FinCard>
        <FinP>Balance will be carried from year to year.</FinP>
      </FinCard>
    </FinTopicPage>
  )
}

export default DepreciationReserveFundPage
