import { railwayGkQuizzes } from '@/assets/quizzes/railway-gk'
import AomExamTest from '@/components/aom-tests/AomExamTest'
import type { AomExamQuestion } from '@/lib/aom-exam'

const QUIZ_ID = 'railway-gk'

export default function RailwayGkQuizPage() {
  const questions = (railwayGkQuizzes.quizzes ?? []) as AomExamQuestion[]

  return (
    <AomExamTest
      title="Railway GK"
      categoryId="railway-gk"
      quizId={QUIZ_ID}
      questions={questions}
      backHref="/quizzes"
      backLabel="Back to Quizzes"
    />
  )
}
