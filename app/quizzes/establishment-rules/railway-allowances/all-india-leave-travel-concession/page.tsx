import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { allIndiaLeaveTravelConcession } from '@/assets/quizzes/establishment-rules/railway-allowances/all-india-leave-travel-concession'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="All India Leave Travel Concession"
      quizId="all-india-leave-travel-concession"
      questions={allIndiaLeaveTravelConcession.questions ?? []}
    />
  )
}
