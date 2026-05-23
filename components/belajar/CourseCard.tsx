import Image from 'next/image'
import Link from 'next/link'
import { FileSpreadsheet, PlayCircle } from 'lucide-react'
import type { Course } from '@/types'
import { getLevelLabel } from '@/lib/utils'
import { ProgressBar } from '@/components/shared/ProgressBar'

interface CourseCardProps {
  course: Course
}

export function CourseCard({ course }: CourseCardProps) {
  const firstLesson = course.chapters[0]?.lessons[0]
  const lessonCount = course.chapters.reduce(
    (total, chapter) => total + chapter.lessons.length,
    0
  )

  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="relative aspect-[16/10]">
        <Image
          src={course.thumbnailUrl}
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
            {getLevelLabel(course.level)}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
            <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {lessonCount} video
          </span>
        </div>
        <h3 className="mt-4 text-lg font-bold text-slate-950">{course.title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{course.description}</p>
        <div className="mt-5">
          <ProgressBar value={course.progressPercent} label="Progress belajar" />
        </div>
        {firstLesson ? (
          <Link
            href={`/course/${course.slug}/lesson/${firstLesson.id}`}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
            Lanjutkan Kursus
          </Link>
        ) : null}
      </div>
    </article>
  )
}
