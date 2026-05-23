import Image from 'next/image'
import Link from 'next/link'
import { Award, ClipboardCheck, Flame, FolderKanban, PlayCircle } from 'lucide-react'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { ProgressBar } from '@/components/shared/ProgressBar'
import { courses, dashboardSummary, testPreviews } from '@/lib/content'

const activeChallenge = {
  title: 'Dashboard Penjualan Bulanan',
  deadline: '7 hari tersisa',
  status: 'Belum submit'
}

export default function DashboardPage() {
  const firstCourse = courses[0]
  const firstLesson = firstCourse?.chapters[0]?.lessons[0]

  return (
    <main>
      <SiteHeader />
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
            <aside className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-4">
                {dashboardSummary.avatarUrl ? (
                  <Image
                    src={dashboardSummary.avatarUrl}
                    alt=""
                    width={64}
                    height={64}
                    className="rounded-full"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-light text-xl font-bold text-brand-dark">
                    BE
                  </div>
                )}
                <div>
                  <h1 className="font-bold text-slate-950">{dashboardSummary.name}</h1>
                  <p className="text-sm text-slate-500">{dashboardSummary.email}</p>
                </div>
              </div>
              <div className="mt-6">
                <ProgressBar value={dashboardSummary.learningProgress} label="Progress belajar" />
              </div>
            </aside>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <ClipboardCheck className="h-5 w-5 text-brand-primary" aria-hidden="true" />
                <p className="mt-3 text-sm text-slate-500">Test dikerjakan</p>
                <p className="mt-1 text-3xl font-bold text-slate-950">{dashboardSummary.completedTests}</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <FolderKanban className="h-5 w-5 text-brand-primary" aria-hidden="true" />
                <p className="mt-3 text-sm text-slate-500">Challenge aktif</p>
                <p className="mt-1 text-3xl font-bold text-slate-950">{dashboardSummary.activeChallenges}</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <Award className="h-5 w-5 text-brand-primary" aria-hidden="true" />
                <p className="mt-3 text-sm text-slate-500">Sertifikat</p>
                <p className="mt-1 text-3xl font-bold text-slate-950">{dashboardSummary.certificates}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
            <section className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-brand-dark">Video terakhir ditonton</p>
                  <h2 className="mt-1 text-xl font-bold text-slate-950">
                    {dashboardSummary.lastWatchedLesson}
                  </h2>
                </div>
                <PlayCircle className="h-8 w-8 text-brand-primary" aria-hidden="true" />
              </div>
              {firstCourse && firstLesson ? (
                <Link
                  href={`/course/${firstCourse.slug}/lesson/${firstLesson.id}`}
                  className="mt-6 inline-flex rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
                >
                  Lanjutkan Belajar
                </Link>
              ) : null}
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-6">
              <Flame className="h-6 w-6 text-brand-accent" aria-hidden="true" />
              <h2 className="mt-3 font-bold text-slate-950">{activeChallenge.title}</h2>
              <p className="mt-2 text-sm text-slate-600">{activeChallenge.deadline}</p>
              <p className="mt-1 text-sm font-medium text-slate-800">{activeChallenge.status}</p>
            </section>
          </div>

          <section className="mt-6 rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-slate-950">Riwayat test</h2>
            <div className="mt-4 divide-y divide-slate-200">
              {testPreviews.map((test) => (
                <div key={test.slug} className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-semibold text-slate-950">{test.title}</p>
                    <p className="text-sm text-slate-500">{test.questionCount} soal - {test.durationMinutes} menit</p>
                  </div>
                  <span className="rounded-full bg-brand-light px-3 py-1 text-sm font-semibold text-brand-dark">
                    Selesai
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  )
}
