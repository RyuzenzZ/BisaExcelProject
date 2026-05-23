'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import {
  BadgeCheck,
  BriefcaseBusiness,
  ClipboardCheck,
  Share2,
  Sparkles
} from 'lucide-react'
import type { PortfolioSnapshot, TestAttemptResult } from '@/types'
import { buildPortfolioSnapshot } from '@/lib/test-engine'
import { getStoredTestAttempts } from '@/lib/progress-storage'
import { formatDate } from '@/lib/utils'

export function PortfolioView() {
  const [attempts, setAttempts] = useState<TestAttemptResult[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    setAttempts(getStoredTestAttempts())
    setIsLoaded(true)
  }, [])

  const portfolio: PortfolioSnapshot = useMemo(
    () => buildPortfolioSnapshot('Pelajar BisaExcel', attempts),
    [attempts]
  )

  async function copyPortfolioLink() {
    await window.navigator.clipboard.writeText(window.location.href)
    setMessage('Link portofolio berhasil disalin.')
  }

  if (!isLoaded) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-600">
        Memuat portofolio...
      </div>
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <aside className="space-y-6">
        <section className="rounded-lg border border-slate-200 bg-white p-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-light text-xl font-bold text-brand-dark">
            BE
          </div>
          <h1 className="mt-5 text-2xl font-bold text-slate-950">
            {portfolio.userName}
          </h1>
          <p className="mt-2 text-sm text-slate-600">CV Skill Excel</p>
          <div className="mt-5 rounded-lg bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Level Excel</p>
            <p className="mt-1 text-2xl font-bold text-slate-950">
              {portfolio.excelLevel}
            </p>
          </div>
          <button
            type="button"
            onClick={copyPortfolioLink}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-brand-primary hover:text-brand-dark"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            Salin Link Portofolio
          </button>
          {message ? (
            <p className="mt-3 rounded-lg bg-brand-light px-3 py-2 text-sm text-brand-dark">
              {message}
            </p>
          ) : null}
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-brand-accent" aria-hidden="true" />
            <h2 className="font-bold text-slate-950">Badge level</h2>
          </div>
          {portfolio.badges.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {portfolio.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full bg-brand-accentLight px-3 py-1 text-xs font-semibold text-brand-accentDark"
                >
                  {badge}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Badge akan muncul setelah test atau challenge selesai.
            </p>
          )}
        </section>
      </aside>

      <div className="space-y-6">
        <section className="rounded-lg border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2">
            <BadgeCheck className="h-5 w-5 text-brand-primary" aria-hidden="true" />
            <h2 className="text-xl font-bold text-slate-950">Skill unlock</h2>
          </div>
          {portfolio.unlockedSkills.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-2">
              {portfolio.unlockedSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-brand-light px-3 py-1.5 text-sm font-semibold text-brand-dark"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-lg border border-dashed border-slate-300 p-5">
              <p className="text-sm leading-6 text-slate-600">
                Belum ada skill yang terbuka. Selesaikan test dengan nilai lulus
                untuk mulai membangun portofolio.
              </p>
              <Link
                href="/test-excel"
                className="mt-4 inline-flex rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
              >
                Mulai Test
              </Link>
            </div>
          )}
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-brand-primary" aria-hidden="true" />
            <h2 className="text-xl font-bold text-slate-950">Test selesai</h2>
          </div>
          {portfolio.completedTests.length > 0 ? (
            <div className="mt-4 divide-y divide-slate-200">
              {portfolio.completedTests.map((test) => (
                <div
                  key={`${test.title}-${test.completedAt}`}
                  className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-semibold text-slate-950">{test.title}</p>
                    <p className="text-sm text-slate-500">
                      Selesai {formatDate(test.completedAt)}
                    </p>
                  </div>
                  <span className="rounded-full bg-brand-light px-3 py-1 text-sm font-semibold text-brand-dark">
                    Nilai {test.scorePercent}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Belum ada test lulus yang masuk portofolio.
            </p>
          )}
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2">
            <BriefcaseBusiness className="h-5 w-5 text-brand-primary" aria-hidden="true" />
            <h2 className="text-xl font-bold text-slate-950">Challenge</h2>
          </div>
          <div className="mt-4 grid gap-4">
            {portfolio.completedChallenges.map((challenge) => (
              <article
                key={challenge.title}
                className="rounded-lg border border-slate-200 p-4"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-bold text-slate-950">{challenge.title}</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {challenge.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
                    {challenge.status}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
