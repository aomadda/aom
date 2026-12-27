import { railwayStatisticsQuizzes } from '@/assets/quizzes/railway-statistics'
import AomExamTest from '@/components/aom-tests/AomExamTest'
import type { AomExamQuestion } from '@/lib/aom-exam'

const QUIZ_ID = 'railway-statistics'

export default function RailwayStatisticsQuizPage() {
  const questions = (railwayStatisticsQuizzes.quizzes ?? []) as AomExamQuestion[]

  return (
    <AomExamTest
      title="Railway Statistics"
      categoryId="railway-statistics"
      quizId={QUIZ_ID}
      questions={questions}
      backHref="/quizzes"
      backLabel="Back to Quizzes"
    />
  )
}
