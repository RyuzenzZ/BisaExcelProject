'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import {
  AlertCircle,
  Award,
  CheckCircle2,
  Clock,
  FileLock2,
  Loader2,
  XCircle
} from 'lucide-react'
import type { TestAttemptResult, TestDefinition } from '@/types'
import { gradeTestAttempt, type TestAnswers } from '@/lib/test-engine'
import { saveTestAttempt } from '@/lib/progress-storage'
import { getLevelLabel } from '@/lib/utils'

interface TestSessionProps {
  test: TestDefinition
}

function formatRemainingTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

export function TestSession({ test }: TestSessionProps) {
  const initialSeconds = test.durationMinutes * 60
  const [userName, setUserName] = useState('Pelajar BisaExcel')
  const [hasStarted, setHasStarted] = useState(false)
  const [answers, setAnswers] = useState<TestAnswers>({})
  const [remainingSeconds, setRemainingSeconds] = useState(initialSeconds)
  const [attemptResult, setAttemptResult] = useState<TestAttemptResult | null>(
    null
  )
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const answeredCount = useMemo(
    () =>
      test.questions.filter((question) => {
        const answer = answers[question.id]
        return answer && answer.trim().length > 0
      }).length,
    [answers, test.questions]
  )

  useEffect(() => {
    if (!hasStarted || attemptResult) {
      return
    }

    const intervalId = window.setInterval(() => {
      setRemainingSeconds((currentSeconds) => {
        if (currentSeconds <= 1) {
          window.clearInterval(intervalId)
          return 0
        }

        return currentSeconds - 1
      })
    }, 1000)

    return () => window.clearInterval(intervalId)
  }, [hasStarted, attemptResult])

  useEffect(() => {
    if (hasStarted && remainingSeconds === 0 && !attemptResult) {
      submitAttempt(true)
    }
    // submitAttempt intentionally reads latest state and is kept out to avoid
    // resubmitting on every answer change while the timer is already zero.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasStarted, remainingSeconds, attemptResult])

  function updateAnswer(questionId: string, value: string) {
    setAnswers((currentAnswers) => ({
      ...currentAnswers,
      [questionId]: value
    }))
  }

  function submitAttempt(isTimerExpired = false) {
    setError(null)

    if (attemptResult || isSubmitting) {
      return
    }

    if (!isTimerExpired && answeredCount < test.questions.length) {
      setError('Lengkapi semua jawaban sebelum submit test.')
      return
    }

    setIsSubmitting(true)
    const result = gradeTestAttempt(test, answers, userName.trim() || 'Pelajar')
    saveTestAttempt(result)
    setAttemptResult(result)
    setIsSubmitting(false)
  }

  function startTest() {
    setError(null)

    if (userName.trim().length < 2) {
      setError('Isi nama untuk sertifikat sebelum memulai test.')
      return
    }

    setHasStarted(true)
  }

  const certificateId = attemptResult?.isPassed
    ? `${attemptResult.testSlug}-${attemptResult.completedAt.slice(0, 10).replace(/-/g, '')}`
    : null

  if (!hasStarted) {
    return (
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <section className="rounded-lg border border-slate-200 bg-white p-6">
          <div className="border-b border-slate-200 pb-5">
            <span className="rounded-full bg-brand-light px-3 py-1 text-sm font-semibold text-brand-dark">
              {getLevelLabel(test.level)}
            </span>
            <h1 className="mt-4 text-3xl font-bold leading-tight text-slate-950">
              {test.title}
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {test.description}
            </p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Jumlah soal</p>
              <p className="mt-1 text-2xl font-bold text-slate-950">
                {test.questions.length}
              </p>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Durasi</p>
              <p className="mt-1 text-2xl font-bold text-slate-950">
                {test.durationMinutes} menit
              </p>
            </div>
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Minimal lulus</p>
              <p className="mt-1 text-2xl font-bold text-slate-950">
                {test.passingScore}
              </p>
            </div>
          </div>

          <label className="mt-6 grid gap-2 text-sm font-medium text-slate-700">
            Nama untuk sertifikat
            <input
              value={userName}
              onChange={(event) => setUserName(event.target.value)}
              className="h-11 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-light"
            />
          </label>

          {error ? (
            <div
              role="alert"
              className="mt-5 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-bold">Test belum bisa dimulai</p>
                <p className="mt-1">{error}</p>
              </div>
            </div>
          ) : null}

          <div className="mt-6 rounded-lg border border-slate-200 p-4">
            <h2 className="font-bold text-slate-950">Sebelum mulai</h2>
            <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-600">
              <li>Timer berjalan setelah tombol mulai ditekan.</li>
              <li>Jawab semua soal sebelum submit agar hasil lebih akurat.</li>
              <li>Skill yang benar akan masuk ke sertifikat dan portofolio.</li>
            </ul>
          </div>

          <button
            type="button"
            onClick={startTest}
            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-lg bg-brand-primary text-sm font-bold text-white hover:bg-brand-dark"
          >
            Mulai Test Sekarang
          </button>
        </section>

        <aside className="space-y-6">
          <section className="rounded-lg border border-slate-200 bg-white p-5">
            <Clock className="h-6 w-6 text-brand-primary" aria-hidden="true" />
            <h2 className="mt-3 font-bold text-slate-950">Mode test</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Test dikerjakan langsung di web. Hasil, skor, dan skill akan
              dihitung otomatis setelah submit.
            </p>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2">
              <FileLock2 className="h-5 w-5 text-brand-accent" aria-hidden="true" />
              <h2 className="font-bold text-slate-950">Versi premium</h2>
            </div>
            <div className="mt-4 grid gap-3">
              {test.premiumResources.map((resource) => (
                <div key={resource.title} className="rounded-lg bg-slate-50 p-4">
                  <p className="font-semibold text-slate-950">{resource.title}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {resource.description}
                  </p>
                  <span className="mt-3 inline-flex rounded-full bg-brand-accentLight px-2.5 py-1 text-xs font-semibold text-brand-accentDark">
                    Terkunci
                  </span>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-start">
          <div>
            <span className="rounded-full bg-brand-light px-3 py-1 text-sm font-semibold text-brand-dark">
              {getLevelLabel(test.level)}
            </span>
            <h1 className="mt-4 text-3xl font-bold text-slate-950">{test.title}</h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">{test.description}</p>
          </div>
          <div className="rounded-lg bg-slate-50 px-4 py-3 text-sm font-bold text-slate-950">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-brand-primary" aria-hidden="true" />
              {formatRemainingTime(remainingSeconds)}
            </span>
          </div>
        </div>

        <div className="mt-6 grid gap-6">
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Nama untuk sertifikat
            <input
              value={userName}
              onChange={(event) => setUserName(event.target.value)}
              disabled={Boolean(attemptResult)}
              className="h-11 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-light disabled:bg-slate-100"
            />
          </label>

          {test.questions.map((question, questionIndex) => {
            const questionResult = attemptResult?.questionResults.find(
              (result) => result.questionId === question.id
            )

            return (
              <article
                key={question.id}
                className="rounded-lg border border-slate-200 p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-brand-dark">
                      Soal {questionIndex + 1} - {question.skill}
                    </p>
                    <h2 className="mt-2 font-bold leading-7 text-slate-950">
                      {question.prompt}
                    </h2>
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                    {question.points} poin
                  </span>
                </div>

                {question.type === 'multiple_choice' ? (
                  <div className="mt-4 grid gap-3">
                    {question.options?.map((option) => (
                      <label
                        key={option.value}
                        className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 px-3 py-3 text-sm text-slate-700 hover:border-brand-primary"
                      >
                        <input
                          type="radio"
                          name={question.id}
                          value={option.value}
                          checked={answers[question.id] === option.value}
                          onChange={(event) =>
                            updateAnswer(question.id, event.target.value)
                          }
                          disabled={Boolean(attemptResult)}
                          className="mt-1"
                        />
                        <span>{option.label}</span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <input
                    value={answers[question.id] ?? ''}
                    onChange={(event) =>
                      updateAnswer(question.id, event.target.value)
                    }
                    disabled={Boolean(attemptResult)}
                    placeholder="Tulis jawaban atau rumus Excel"
                    className="mt-4 h-11 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-light disabled:bg-slate-100"
                  />
                )}

                {questionResult ? (
                  <div
                    className={
                      questionResult.isCorrect
                        ? 'mt-4 rounded-lg bg-brand-light p-4 text-sm text-brand-dark'
                        : 'mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-700'
                    }
                  >
                    <p className="flex items-center gap-2 font-bold">
                      {questionResult.isCorrect ? (
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                      )}
                      {questionResult.isCorrect ? 'Benar' : 'Belum tepat'}
                    </p>
                    <p className="mt-2">{questionResult.explanation}</p>
                  </div>
                ) : null}
              </article>
            )
          })}
        </div>

        {error ? (
          <div
            role="alert"
            className="mt-5 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-bold">Jawaban belum lengkap</p>
              <p className="mt-1">{error}</p>
            </div>
          </div>
        ) : null}

        {!attemptResult ? (
          <button
            type="button"
            onClick={() => submitAttempt()}
            disabled={isSubmitting}
            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-lg bg-brand-primary text-sm font-bold text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              'Submit Jawaban'
            )}
          </button>
        ) : null}
      </section>

      <aside className="space-y-6">
        <section className="rounded-lg border border-slate-200 bg-white p-5">
          <h2 className="font-bold text-slate-950">Progress test</h2>
          <p className="mt-2 text-sm text-slate-600">
            {answeredCount} dari {test.questions.length} soal terjawab
          </p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-brand-primary"
              style={{
                width: `${Math.round((answeredCount / test.questions.length) * 100)}%`
              }}
            />
          </div>
        </section>

        {attemptResult ? (
          <section className="rounded-lg border border-slate-200 bg-white p-5">
            <Award className="h-6 w-6 text-brand-primary" aria-hidden="true" />
            <h2 className="mt-3 text-xl font-bold text-slate-950">
              Nilai {attemptResult.scorePercent}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {attemptResult.isPassed
                ? 'Selamat, sertifikat otomatis terbuka.'
                : `Target lulus minimal ${test.passingScore}. Coba ulang setelah belajar lagi.`}
            </p>
            {attemptResult.unlockedSkills.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {attemptResult.unlockedSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand-dark"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : null}
            {certificateId ? (
              <Link
                href={`/competency/sertifikat/${certificateId}`}
                className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
              >
                Lihat Sertifikat
              </Link>
            ) : null}
          </section>
        ) : null}

        <section className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2">
            <FileLock2 className="h-5 w-5 text-brand-accent" aria-hidden="true" />
            <h2 className="font-bold text-slate-950">Versi premium</h2>
          </div>
          <div className="mt-4 grid gap-3">
            {test.premiumResources.map((resource) => (
              <div key={resource.title} className="rounded-lg bg-slate-50 p-4">
                <p className="font-semibold text-slate-950">{resource.title}</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {resource.description}
                </p>
                <span className="mt-3 inline-flex rounded-full bg-brand-accentLight px-2.5 py-1 text-xs font-semibold text-brand-accentDark">
                  Terkunci
                </span>
              </div>
            ))}
          </div>
        </section>
      </aside>
    </div>
  )
}
