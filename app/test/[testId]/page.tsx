import { notFound } from 'next/navigation'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { TestSession } from '@/components/test/TestSession'
import { getTestBySlug, testPreviews } from '@/lib/content'

interface TestDetailPageProps {
  params: {
    testId: string
  }
}

export function generateStaticParams() {
  return testPreviews.map((test) => ({ testId: test.slug }))
}

export default function TestDetailPage({ params }: TestDetailPageProps) {
  const test = getTestBySlug(params.testId)

  if (!test) {
    notFound()
  }

  return (
    <main>
      <SiteHeader />
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <TestSession test={test} />
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
