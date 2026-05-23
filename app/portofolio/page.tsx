import type { Metadata } from 'next'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { PortfolioView } from '@/components/portofolio/PortfolioView'
import { SectionHeader } from '@/components/shared/SectionHeader'

export const metadata: Metadata = {
  title: 'Portofolio Skill Excel - BisaExcel',
  description:
    'Portofolio digital untuk menampilkan skill unlock, test selesai, challenge selesai, badge, dan level Excel.'
}

export default function PortfolioPage() {
  return (
    <main>
      <SiteHeader />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Portofolio"
            title="CV Skill Excel yang terus bertambah"
            description="Portofolio merangkum skill unlock, test selesai, challenge, badge, dan level Beginner sampai Advanced."
          />
        </div>
      </section>
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PortfolioView />
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
