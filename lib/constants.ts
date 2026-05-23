export const XP_RULES = {
  VIDEO_COMPLETED: 10,
  ARTICLE_READ: 5,
  TEST_PASSED: 50,
  TEST_PERFECT: 75,
  CHALLENGE_SUBMITTED: 25,
  CHALLENGE_PASSED: 100,
  COURSE_COMPLETED: 100,
  QUIZ_DAILY: 20,
  QUIZ_DAILY_STREAK_DOUBLE: 40,
  STREAK_7_DAYS: 50,
  STREAK_30_DAYS: 200,
  TOURNAMENT_WIN: 500,
  TOURNAMENT_TOP3: 200,
  TOURNAMENT_PARTICIPATE: 25,
  REFERRAL_SUCCESS: 100,
  TEMPLATE_PURCHASED: 0
} as const

export type XPAction = keyof typeof XP_RULES

export const LEVEL_XP_THRESHOLDS = [
  { level: 1, minXp: 0 },
  { level: 2, minXp: 100 },
  { level: 3, minXp: 250 },
  { level: 4, minXp: 450 },
  { level: 5, minXp: 700 },
  { level: 6, minXp: 1000 },
  { level: 7, minXp: 1350 },
  { level: 8, minXp: 1750 },
  { level: 9, minXp: 2200 },
  { level: 10, minXp: 2700 },
  { level: 11, minXp: 3250 },
  { level: 12, minXp: 3850 },
  { level: 13, minXp: 4500 },
  { level: 14, minXp: 5200 },
  { level: 15, minXp: 5950 },
  { level: 16, minXp: 6750 },
  { level: 17, minXp: 7600 },
  { level: 18, minXp: 8500 },
  { level: 19, minXp: 9450 },
  { level: 20, minXp: 10450 },
  { level: 21, minXp: 11500 },
  { level: 22, minXp: 12600 },
  { level: 23, minXp: 13750 },
  { level: 24, minXp: 14950 },
  { level: 25, minXp: 16200 },
  { level: 26, minXp: 17500 }
] as const

export const LEVEL_TITLES: Record<number, string> = {
  1: 'Pemula Excel',
  6: 'Pengguna Excel',
  11: 'Excel Expert',
  16: 'Excel Master',
  21: 'Excel Grandmaster',
  26: 'Excel Legend'
}

export function getLevelFromXp(xpTotal: number) {
  const normalizedXp = Math.max(0, xpTotal)
  const threshold = [...LEVEL_XP_THRESHOLDS]
    .reverse()
    .find((item) => normalizedXp >= item.minXp)

  return threshold?.level ?? 1
}

export function getLevelTitle(level: number) {
  const titleLevel = Object.keys(LEVEL_TITLES)
    .map(Number)
    .sort((left, right) => right - left)
    .find((minimumLevel) => level >= minimumLevel)

  return LEVEL_TITLES[titleLevel ?? 1]
}

export function getXpRequiredForNextLevel(level: number) {
  const nextThreshold = LEVEL_XP_THRESHOLDS.find(
    (threshold) => threshold.level === level + 1
  )

  return nextThreshold?.minXp ?? null
}
