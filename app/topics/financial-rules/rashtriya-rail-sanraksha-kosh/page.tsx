import { FinTopicPage, FinCard, FinH2, FinP, FinList } from '@/components/topics/financial-rules/FinTopicShell'

export const metadata = {
  title: 'RRSK – Rashtriya Rail Sanraksha Kosh | AOM Adda',
}

const notes = [
  'Dedicated fund for Railway Safety',
  'Based on the recommendations of High Level Safety Review Committee, 2012 headed by Shri Anil Kakodkar, former chairman of Atomic Energy Commission.',
  'Established in the year 2017-18. Period – Five years.',
  'Now extended to another five years from 2022-23 to 2026-27',
]

const works = [
  'Track renewals &upgradation',
  'Bridge rehabilitation',
  'Elimination of LC gates on BG routes',
  'Construction of ROBs/RUBs',
  'Replacement & Improvement of Signaling system.',
  'Improvement & up gradation of Rolling Stock.',
  'Replacement of Electrical assets',
  'HRD – Human Resources Development.',
]

const RashtriyaRailSanrakshaKoshPage = () => {
  return (
    <FinTopicPage title="RRSK – Rashtriya Rail Sanraksha Kosh">
      <FinCard>
        {notes.map((note) => (
          <FinP key={note}>{note}</FinP>
        ))}
      </FinCard>
      <FinCard>
        <FinH2 tone={3}>RRSK Works</FinH2>
        <FinList color={3} items={works.map((text, index) => ({ mark: String(index + 1), text }))} />
      </FinCard>
    </FinTopicPage>
  )
}

export default RashtriyaRailSanrakshaKoshPage
