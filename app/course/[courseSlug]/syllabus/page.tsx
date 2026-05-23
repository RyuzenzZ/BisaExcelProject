import { notFound } from 'next/navigation'
import Link from 'next/link'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { getCourseBySlug } from '@/lib/content'

interface CourseSyllabusPageProps {
  params: {
    courseSlug: string
  }
}

export default function CourseSyllabusPage({ params }: CourseSyllabusPageProps) {
  const course = getCourseBySlug(params.courseSlug)

  if (!course) {
    notFound()
  }

  return (
    <main>
      <SiteHeader />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Syllabus"
            title={`Syllabus ${course.title}`}
            description="Urutan BAB, lesson, dan file latihan untuk course ini."
          />
          <div className="mt-8 grid gap-5">
            {course.chapters.map((chapter) => (
              <article key={chapter.title} className="rounded-lg border border-slate-200 bg-white p-5">
                <h2 className="font-bold text-slate-950">{chapter.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{chapter.description}</p>
                <div className="mt-4 grid gap-2">
                  {chapter.lessons.map((lesson) => (
                    <Link
                      key={lesson.id}
                      href={`/course/${course.slug}/lesson/${lesson.id}`}
                      className="rounded-md bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700 hover:text-brand-dark"
                    >
                      {lesson.title}
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
