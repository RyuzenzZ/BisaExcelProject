import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { CourseLevel } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date(date))
}

export function getLevelLabel(level: CourseLevel) {
  const labels: Record<CourseLevel, string> = {
    basic: 'Basic',
    intermediate: 'Intermediate',
    advanced: 'Advanced'
  }

  return labels[level]
}
