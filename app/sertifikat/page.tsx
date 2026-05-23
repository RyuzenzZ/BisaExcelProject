import type { Metadata } from 'next'
import { CertificateList } from '@/components/sertifikat/CertificateList'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SectionHeader } from '@/components/shared/SectionHeader'

export const metadata: Metadata = {
  title: 'Sertifikat Excel - BisaExcel',
  description:
    'Daftar sertifikat otomatis yang terbuka setelah pengguna lulus test Excel.'
}

export default function CertificatePage() {
  return (
    <main>
      <SiteHeader />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Sertifikat otomatis"
            title="Bukti kemampuan setelah lulus test"
            description="Sertifikat berisi nama, nilai, level, daftar rumus yang dikuasai, download PDF, dan share link."
          />
        </div>
      </section>
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CertificateList />
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
