import Link from 'next/link'
import { Download, PlayCircle } from 'lucide-react'
import { notFound } from 'next/navigation'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { ProgressBar } from '@/components/shared/ProgressBar'
import { courses, getLesson } from '@/lib/content'

interface LessonPageProps {
  params: {
    slug: string
    lessonId: string
  }
}

export function generateStaticParams() {
  return courses.flatMap((course) =>
    course.chapters.flatMap((chapter) =>
      chapter.lessons.map((lesson) => ({
        slug: course.slug,
        lessonId: lesson.id
      }))
    )
  )
}

export default function LessonPage({ params }: LessonPageProps) {
  const { course, lesson, nextLesson } = getLesson(params.slug, params.lessonId)

  if (!course || !lesson) {
    notFound()
  }

  return (
    <main>
      <SiteHeader />
      <section className="bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-brand-dark">{course.title}</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">{lesson.title}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
            {lesson.description}
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
          <div>
            <div className="aspect-video overflow-hidden rounded-lg bg-slate-950">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube.com/embed/${lesson.youtubeId}`}
                title={lesson.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="mt-6 rounded-lg border border-slate-200 bg-white p-5">
              <h2 className="font-bold text-slate-950">File latihan</h2>
              <div className="mt-4 grid gap-3">
                {lesson.files.map((file) => (
                  <a
                    key={file.title}
                    href={file.url}
                    className="inline-flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 hover:border-brand-primary hover:text-brand-dark"
                  >
                    {file.title}
                    <Download className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-5">
            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <ProgressBar value={course.progressPercent} label="Progress kursus" />
              {nextLesson ? (
                <Link
                  href={`/course/${course.slug}/lesson/${nextLesson.id}`}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
                >
                  <PlayCircle className="h-4 w-4" aria-hidden="true" />
                  Lesson Berikutnya
                </Link>
              ) : (
                <Link
                  href="/test-excel"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
                >
                  Lanjut ke Test
                </Link>
              )}
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <h2 className="font-bold text-slate-950">Playlist / Syllabus</h2>
              <div className="mt-4 space-y-4">
                {course.chapters.map((chapter) => (
                  <div key={chapter.title}>
                    <p className="text-sm font-bold text-slate-800">{chapter.title}</p>
                    <p className="mt-1 text-xs text-slate-500">{chapter.description}</p>
                    <div className="mt-2 space-y-2">
                      {chapter.lessons.map((item) => (
                        <Link
                          key={item.id}
                          href={`/course/${course.slug}/lesson/${item.id}`}
                          className="block rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-100"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
