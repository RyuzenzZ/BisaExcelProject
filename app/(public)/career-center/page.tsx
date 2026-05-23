import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function CareerCenterPage() {
  return (
    <MarketingPageShell
      eyebrow="Career Center"
      title="Career Center untuk kesiapan test kerja dan portofolio Excel."
      description="Fitur ini akan menghubungkan hasil belajar, Test Excel, sertifikat, dan portofolio dengan kebutuhan karier pengguna."
      items={['Latihan test kerja', 'Portofolio skill', 'Persiapan interview data']}
      ctaHref="/test-excel"
      ctaLabel="Latihan Test Excel"
    />
  )
}
