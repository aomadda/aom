import RailwayAllowancesQuiz from '@/components/quizzes/RailwayAllowancesQuiz'
import { festivalAdvance } from '@/assets/quizzes/establishment-rules/railway-allowances/festival-advance'

export default function Page() {
  return (
    <RailwayAllowancesQuiz
      title="Festival Advance"
      quizId="festival-advance"
      questions={festivalAdvance.questions ?? []}
    />
  )
}
