import type { CertificateRecord, TestAttemptResult } from '@/types'
import { buildCertificateFromAttempt } from '@/lib/test-engine'

const TEST_ATTEMPTS_KEY = 'bisaexcel:test-attempts'
const CERTIFICATES_KEY = 'bisaexcel:certificates'

function readJsonArray<T>(key: string): T[] {
  if (typeof window === 'undefined') {
    return []
  }

  const rawValue = window.localStorage.getItem(key)

  if (!rawValue) {
    return []
  }

  try {
    const parsedValue = JSON.parse(rawValue)
    return Array.isArray(parsedValue) ? (parsedValue as T[]) : []
  } catch {
    return []
  }
}

function writeJsonArray<T>(key: string, value: T[]) {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(key, JSON.stringify(value))
}

export function getStoredTestAttempts() {
  return readJsonArray<TestAttemptResult>(TEST_ATTEMPTS_KEY)
}

export function saveTestAttempt(attempt: TestAttemptResult) {
  const attempts = getStoredTestAttempts()
  const nextAttempts = [
    attempt,
    ...attempts.filter(
      (storedAttempt) =>
        !(
          storedAttempt.testSlug === attempt.testSlug &&
          storedAttempt.completedAt === attempt.completedAt
        )
    )
  ]

  writeJsonArray(TEST_ATTEMPTS_KEY, nextAttempts)

  if (attempt.isPassed) {
    saveCertificate(buildCertificateFromAttempt(attempt))
  }
}

export function getStoredCertificates() {
  return readJsonArray<CertificateRecord>(CERTIFICATES_KEY)
}

export function saveCertificate(certificate: CertificateRecord) {
  const certificates = getStoredCertificates()
  const nextCertificates = [
    certificate,
    ...certificates.filter(
      (storedCertificate) => storedCertificate.id !== certificate.id
    )
  ]

  writeJsonArray(CERTIFICATES_KEY, nextCertificates)
}

export function getStoredCertificateById(id: string) {
  return getStoredCertificates().find((certificate) => certificate.id === id)
}
