import { FinTopicPage, FinCard, FinP } from '@/components/topics/financial-rules/FinTopicShell'

export const metadata = {
  title: 'History Book | AOM Adda',
}

const notes = [
  'Maintained for Road vehicles',
  'Comprehensive record for chronological log detailing the complete life cycle of the vehicle from its commissioning to decommissioning. Log',
  'All maintenance activities, repairs etc',
  'Log details such as mileage, routes serviced etc',
  'Accidents details and other important events',
  'Identification details such as Registration number, model, chasis number, manufacturing date & commissioning date',
  "The meticulous upkeep of the History Book is vital for the efficient management of Indian Railways' extensive fleet of road vehicles, ensuring safety, reliability, and longevity.",
]

const HistoryBookPage = () => {
  return (
    <FinTopicPage title="History Book">
      <FinCard>
        {notes.map((note) => (
          <FinP key={note}>{note}</FinP>
        ))}
      </FinCard>
    </FinTopicPage>
  )
}

export default HistoryBookPage
