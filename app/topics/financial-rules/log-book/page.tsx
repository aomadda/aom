import { FinTopicPage, FinCard, FinP, FinList } from '@/components/topics/financial-rules/FinTopicShell'

export const metadata = {
  title: 'Log Book | AOM Adda',
}

const points = [
  'Regular maintenance schedule & Service dates',
  'Warranty claims',
  'Tracking the expenses',
  'Odometer readings',
]

const LogBookPage = () => {
  return (
    <FinTopicPage title="Log Book">
      <FinCard>
        <FinP>
          Maintaining a vehicle maintenance log book is essential for ensuring the longevity, reliability, and
          value of your four-wheeler. This log book serves as a detailed record of all maintenance activities,
          repairs, and services performed on your vehicle.
        </FinP>
        <FinList
          color={1}
          items={points.map((text, index) => ({ mark: String(index + 1), text }))}
        />
      </FinCard>
    </FinTopicPage>
  )
}

export default LogBookPage
