import { notFound } from 'next/navigation'
import Link from 'next/link'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { getCourseBySlug } from '@/lib/content'

interface CoursePageProps {
  params: {
    courseSlug: string
  }
}

export default function CoursePage({ params }: CoursePageProps) {
  const course = getCourseBySlug(params.courseSlug)
  const firstLesson = course?.chapters[0]?.lessons[0]

  if (!course) {
    notFound()
  }

  return (
    <main>
      <SiteHeader />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Course"
            title={course.title}
            description={course.description}
          />
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/course/${course.slug}/syllabus`}
              className="inline-flex justify-center rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-brand-primary hover:text-brand-dark"
            >
              Lihat Syllabus
            </Link>
            {firstLesson ? (
              <Link
                href={`/course/${course.slug}/lesson/${firstLesson.id}`}
                className="inline-flex justify-center rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
              >
                Mulai Lesson
              </Link>
            ) : null}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
