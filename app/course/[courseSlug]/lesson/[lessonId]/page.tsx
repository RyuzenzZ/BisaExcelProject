import LegacyLessonPage, {
  generateStaticParams as generateLegacyStaticParams
} from '@/app/belajar/video/[slug]/[lessonId]/page'

interface CourseLessonPageProps {
  params: {
    courseSlug: string
    lessonId: string
  }
}

export function generateStaticParams() {
  return generateLegacyStaticParams().map((params) => ({
    courseSlug: params.slug,
    lessonId: params.lessonId
  }))
}

export default function CourseLessonPage({ params }: CourseLessonPageProps) {
  return (
    <LegacyLessonPage
      params={{ slug: params.courseSlug, lessonId: params.lessonId }}
    />
  )
}
