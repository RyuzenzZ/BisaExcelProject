import Link from 'next/link'
import { ClipboardCheck, Timer } from 'lucide-react'
import type { TestPreview } from '@/types'
import { getLevelLabel } from '@/lib/utils'

interface TestPreviewCardProps {
  test: TestPreview
}

export function TestPreviewCard({ test }: TestPreviewCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <span className="rounded-full bg-brand-accentLight px-2.5 py-1 text-xs font-semibold text-brand-accentDark">
          {getLevelLabel(test.level)}
        </span>
        <ClipboardCheck className="h-5 w-5 text-brand-primary" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-lg font-bold text-slate-950">{test.title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{test.description}</p>
      <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-600">
        <span>{test.questionCount} soal</span>
        <span className="inline-flex items-center gap-1">
          <Timer className="h-4 w-4" aria-hidden="true" />
          {test.durationMinutes} menit
        </span>
      </div>
      <Link
        href={`/test-excel/${test.slug}`}
        className="mt-5 inline-flex w-full items-center justify-center rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-brand-primary hover:text-brand-dark"
      >
        Mulai Test
      </Link>
    </article>
  )
}
