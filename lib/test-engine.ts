import type {
  CertificateRecord,
  CourseLevel,
  PortfolioSnapshot,
  PortfolioTestRecord,
  QuestionResult,
  TestAttemptResult,
  TestDefinition
} from '@/types'
import { portfolioChallenges } from '@/lib/content'

export type TestAnswers = Record<string, string>

function normalizeAnswer(answer: string) {
  return answer
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/'/g, '"')
}

function isAnswerCorrect(answer: string, acceptedAnswers: string[]) {
  const normalizedAnswer = normalizeAnswer(answer)

  return acceptedAnswers.some(
    (acceptedAnswer) => normalizeAnswer(acceptedAnswer) === normalizedAnswer
  )
}

export function gradeTestAttempt(
  test: TestDefinition,
  answers: TestAnswers,
  userName: string
): TestAttemptResult {
  const totalPoints = test.questions.reduce(
    (total, question) => total + question.points,
    0
  )

  const questionResults: QuestionResult[] = test.questions.map((question) => {
    const answer = answers[question.id] ?? ''
    const isCorrect = isAnswerCorrect(answer, question.acceptedAnswers)

    return {
      questionId: question.id,
      isCorrect,
      earnedPoints: isCorrect ? question.points : 0,
      skill: question.skill,
      correctAnswer: question.acceptedAnswers[0] ?? '',
      explanation: question.explanation
    }
  })

  const earnedPoints = questionResults.reduce(
    (total, result) => total + result.earnedPoints,
    0
  )
  const scorePercent = Math.round((earnedPoints / totalPoints) * 100)
  const unlockedSkills = Array.from(
    new Set(
      questionResults
        .filter((result) => result.isCorrect)
        .map((result) => result.skill)
    )
  )

  return {
    testSlug: test.slug,
    testTitle: test.title,
    userName,
    scorePercent,
    earnedPoints,
    totalPoints,
    isPassed: scorePercent >= test.passingScore,
    level: test.level,
    completedAt: new Date().toISOString(),
    unlockedSkills,
    questionResults
  }
}

export function getExcelLevelFromScore(
  scorePercent: number,
  level: CourseLevel
): PortfolioSnapshot['excelLevel'] {
  if (level === 'advanced' && scorePercent >= 80) {
    return 'Advanced'
  }

  if (level === 'intermediate' && scorePercent >= 75) {
    return 'Intermediate'
  }

  if (scorePercent >= 85) {
    return 'Intermediate'
  }

  return 'Beginner'
}

export function buildCertificateFromAttempt(
  attempt: TestAttemptResult
): CertificateRecord {
  const issuedDate = new Date(attempt.completedAt)
  const dateToken = issuedDate
    .toISOString()
    .slice(0, 10)
    .replace(/-/g, '')

  return {
    id: `${attempt.testSlug}-${dateToken}`,
    userName: attempt.userName,
    testTitle: attempt.testTitle,
    scorePercent: attempt.scorePercent,
    level: attempt.level,
    unlockedSkills: attempt.unlockedSkills,
    issuedAt: attempt.completedAt,
    verificationCode: `BE-${dateToken}-${attempt.scorePercent}`
  }
}

export function buildPortfolioSnapshot(
  userName: string,
  attempts: TestAttemptResult[]
): PortfolioSnapshot {
  const passedAttempts = attempts.filter((attempt) => attempt.isPassed)
  const unlockedSkills = Array.from(
    new Set(passedAttempts.flatMap((attempt) => attempt.unlockedSkills))
  )
  const bestAttempt = passedAttempts.toSorted(
    (left, right) => right.scorePercent - left.scorePercent
  )[0]
  const completedTests: PortfolioTestRecord[] = passedAttempts.map((attempt) => ({
    title: attempt.testTitle,
    scorePercent: attempt.scorePercent,
    completedAt: attempt.completedAt
  }))

  const badges = [
    passedAttempts.length > 0 ? 'Test Finisher' : null,
    unlockedSkills.length >= 3 ? 'Formula Ready' : null,
    bestAttempt?.scorePercent === 100 ? 'Perfect Score' : null,
    portfolioChallenges.some((challenge) => challenge.status === 'Selesai')
      ? 'Challenge Starter'
      : null
  ].filter((badge): badge is string => Boolean(badge))

  return {
    userName,
    excelLevel: bestAttempt
      ? getExcelLevelFromScore(bestAttempt.scorePercent, bestAttempt.level)
      : 'Beginner',
    unlockedSkills,
    completedTests,
    completedChallenges: portfolioChallenges,
    badges
  }
}
