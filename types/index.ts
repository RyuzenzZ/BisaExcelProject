export type CourseLevel = 'basic' | 'intermediate' | 'advanced'
export type CurriculumMethod = 'E-Learning' | 'Live Training' | 'Webinar'

export type ArticleCategory =
  | 'Basic Excel'
  | 'Formula'
  | 'Dashboard'
  | 'Tips & Trick'
  | 'Shortcut'

export interface Article {
  slug: string
  title: string
  excerpt: string
  category: ArticleCategory
  tags: string[]
  thumbnailUrl: string
  readMinutes: number
  publishedAt: string
  content: string[]
}

export interface LessonFile {
  title: string
  url: string
}

export interface Lesson {
  id: string
  title: string
  durationMinutes: number
  youtubeId: string
  description: string
  files: LessonFile[]
}

export interface Chapter {
  title: string
  description: string
  lessons: Lesson[]
}

export interface Course {
  slug: string
  title: string
  description: string
  level: CourseLevel
  thumbnailUrl: string
  progressPercent: number
  chapters: Chapter[]
}

export interface TestPreview {
  slug: string
  title: string
  level: CourseLevel
  questionCount: number
  durationMinutes: number
  description: string
}

export type TestQuestionType = 'multiple_choice' | 'short_answer'

export interface TestOption {
  value: string
  label: string
}

export interface TestQuestion {
  id: string
  type: TestQuestionType
  prompt: string
  skill: string
  points: number
  options?: TestOption[]
  acceptedAnswers: string[]
  explanation: string
}

export interface PremiumResource {
  title: string
  description: string
  type: 'answer_key' | 'video_tutorial'
  isLocked: boolean
}

export interface TestDefinition extends TestPreview {
  passingScore: number
  questions: TestQuestion[]
  premiumResources: PremiumResource[]
}

export interface QuestionResult {
  questionId: string
  isCorrect: boolean
  earnedPoints: number
  skill: string
  correctAnswer: string
  explanation: string
}

export interface TestAttemptResult {
  testSlug: string
  testTitle: string
  userName: string
  scorePercent: number
  earnedPoints: number
  totalPoints: number
  isPassed: boolean
  level: CourseLevel
  completedAt: string
  unlockedSkills: string[]
  questionResults: QuestionResult[]
}

export interface CertificateRecord {
  id: string
  userName: string
  testTitle: string
  scorePercent: number
  level: CourseLevel
  unlockedSkills: string[]
  issuedAt: string
  verificationCode: string
}

export interface PortfolioTestRecord {
  title: string
  scorePercent: number
  completedAt: string
}

export interface PortfolioChallengeRecord {
  title: string
  status: 'Selesai' | 'Berjalan'
  skills: string[]
}

export interface PortfolioSnapshot {
  userName: string
  excelLevel: 'Beginner' | 'Intermediate' | 'Advanced'
  unlockedSkills: string[]
  completedTests: PortfolioTestRecord[]
  completedChallenges: PortfolioChallengeRecord[]
  badges: string[]
}

export interface DashboardSummary {
  name: string
  email: string
  avatarUrl: string | null
  learningProgress: number
  lastWatchedLesson: string
  completedTests: number
  activeChallenges: number
  certificates: number
}

export interface CurriculumModule {
  title: string
  method: CurriculumMethod
  duration?: string
  status?: 'Done' | 'Planned'
  topics: string[]
}

export interface BonusResource {
  title: string
  description: string
  url: string
}

export interface PlatformService {
  title: string
  model: 'Free' | 'Pay' | 'Kontak langsung' | 'TBD'
  description: string
  href: string
}
