import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function ContactPage() {
  return (
    <MarketingPageShell
      eyebrow="Kontak"
      title="Hubungi tim BisaExcel.id"
      description="Gunakan halaman ini untuk pertanyaan kelas, inhouse training, partnership, dan kebutuhan belajar Excel untuk tim."
      items={['Konsultasi kelas', 'Inhouse training', 'Partnership']}
      ctaHref="/inhouse-training"
      ctaLabel="Konsultasi Training"
    />
  )
}
