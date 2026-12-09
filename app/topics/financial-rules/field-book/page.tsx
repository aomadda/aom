import { FinTopicPage, FinCard, FinP } from '@/components/topics/financial-rules/FinTopicShell'

export const metadata = {
  title: 'Field Book / Level Books - 1317 E | AOM Adda',
}

const notes = [
  'For recording of earth work cross-sections levels by SSE',
  'Test Check by AEN – 20 % ( 100% - in case of levels along the centre line of alignment)',
  'All the corrections in the field book must be initialed by the Assistant Engineer.',
  'The signature of the contractor or his authorised agent should be taken on every field book accepting the correctness of levels recorded therein.',
  'Machine numbered',
  'Maintained, accounted and kept in the safe custody in the same was as Measurement Books.',
]

const FieldBookPage = () => {
  return (
    <FinTopicPage title="Field Book / Level Books - 1317 E">
      <FinCard>
        {notes.map((note) => (
          <FinP key={note}>{note}</FinP>
        ))}
      </FinCard>
    </FinTopicPage>
  )
}

export default FieldBookPage
