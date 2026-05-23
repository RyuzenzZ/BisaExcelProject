import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function AboutPage() {
  return (
    <MarketingPageShell
      eyebrow="Tentang"
      title="BisaExcel.id membantu pengguna Indonesia belajar Excel sampai siap kerja."
      description="Platform ini menggabungkan artikel, video bersyllabus, Test Excel, challenge, sertifikat, portofolio, template, kelas, dan inhouse training."
      items={['Belajar dari nol', 'Praktek kasus kerja', 'Portofolio dan sertifikat']}
    />
  )
}
