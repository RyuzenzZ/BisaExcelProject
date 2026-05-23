import type { Metadata } from 'next'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { TestPreviewCard } from '@/components/test/TestPreviewCard'
import { testPreviews } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Test Excel - BisaExcel',
  description:
    'Daftar test Excel untuk mengukur kemampuan rumus dasar, lookup, dan kasus kerja.'
}

export default function TestPage() {
  return (
    <main>
      <SiteHeader />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Test Excel"
            title="Ukur kemampuan sebelum masuk challenge"
            description="Fase awal menampilkan katalog test dengan level, jumlah soal, dan estimasi waktu."
          />
        </div>
      </section>
      <section className="py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {testPreviews.map((test) => (
            <TestPreviewCard key={test.slug} test={test} />
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
