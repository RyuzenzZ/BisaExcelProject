import { CertificateDetailLoader } from '@/components/sertifikat/CertificateDetailLoader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'

interface CertificateDetailPageProps {
  params: {
    certificateId: string
  }
}

export default function CertificateDetailPage({
  params
}: CertificateDetailPageProps) {
  return (
    <main>
      <SiteHeader />
      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <CertificateDetailLoader certificateId={params.certificateId} />
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
