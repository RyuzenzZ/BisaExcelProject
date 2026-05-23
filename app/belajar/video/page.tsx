import type { Metadata } from 'next'
import { CourseCard } from '@/components/belajar/CourseCard'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { courses } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Video Belajar Excel - BisaExcel',
  description:
    'Katalog video belajar Excel dengan struktur kursus, BAB, sub BAB, progress belajar, dan file latihan.'
}

export default function VideoPage() {
  return (
    <main>
      <SiteHeader />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Video belajar"
            title="Kursus Excel tersusun dari BAB sampai file latihan"
            description="Setiap kursus memiliki playlist, progres belajar, embed YouTube, dan file latihan per bab."
          />
        </div>
      </section>
      <section className="py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {courses.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
