'use client'

import AomExamTest from '@/components/aom-tests/AomExamTest'
import type { AomExamQuestion } from '@/lib/aom-exam'

type AomSpecialQuizPageProps = {
  title: string
  quizId: string
  questions: AomExamQuestion[]
}

function playableQuestions(questions: AomExamQuestion[]) {
  return questions.filter(
    (question) =>
      question.question.trim().length > 0 &&
      question.options.some((option) => option.trim().length > 0),
  )
}

export default function AomSpecialQuizPage({
  title,
  quizId,
  questions,
}: AomSpecialQuizPageProps) {
  return (
    <AomExamTest
      title={title}
      categoryId="aom-special"
      quizId={quizId}
      questions={playableQuestions(questions)}
      backHref="/quizzes/aom-special"
      backLabel="Back to AOM Special"
    />
  )
}
