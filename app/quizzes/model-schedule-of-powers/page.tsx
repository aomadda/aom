import { modelScheduleOfPowersQuizzes } from '@/assets/quizzes/model-schedule-of-powers'
import AomExamTest from '@/components/aom-tests/AomExamTest'
import type { AomExamQuestion } from '@/lib/aom-exam'

const QUIZ_ID = 'model-schedule-of-powers'

export default function ModelScheduleOfPowersQuizPage() {
  const questions = (modelScheduleOfPowersQuizzes.quizzes ?? []) as AomExamQuestion[]

  return (
    <AomExamTest
      title="Model Schedule of Powers"
      categoryId="model-schedule-of-powers"
      quizId={QUIZ_ID}
      questions={questions}
      backHref="/quizzes"
      backLabel="Back to Quizzes"
    />
  )
}
