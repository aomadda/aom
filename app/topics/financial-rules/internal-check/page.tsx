import { FinTopicPage, FinCard, FinTable } from '@/components/topics/financial-rules/FinTopicShell'

export const metadata = {
  title: 'Internal Check Vs Internal Audit | AOM Adda',
}

const rows = [
  [
    '1',
    'Check of Day to Day transactions. Work of One person is proved independently or complementary to the work of another',
    'Selected few topics - Checking in all aspects to ensure effectiveness of System, Compliance of policies & Prevention of frauds.',
  ],
  [
    '2',
    'Checking by the Same section staff',
    'Review activity carried out by Persons totally independent of Internal check personnel',
  ],
  ['3', 'Frequency Daily/Regular Basis', 'Frequency - Periodic Basis'],
  ['4', 'Built in device', 'Not built in device'],
  [
    '5',
    'Object: Early detection of fraud or prevention of frauds at the time of passing Bills',
    'Suggests System improvement & ensure compliance, service to the Management, Compliance of policies',
  ],
  [
    '6',
    'Checking every aspect',
    'Checking few selected topics thoroughly(in all aspects) in order to achieve the object of System improvement/Service to Management',
  ],
  ['7', 'Object: Narrow', 'Object: Broad'],
  ['8', 'Basis: Transaction/Bill/Event', 'Basis: System as a whole'],
]

const InternalCheckPage = () => {
  return (
    <FinTopicPage title="Internal Check Vs Internal Audit">
      <FinCard>
        <FinTable headers={['', 'Internal Check', 'Internal Audit']} rows={rows} />
      </FinCard>
    </FinTopicPage>
  )
}

export default InternalCheckPage
