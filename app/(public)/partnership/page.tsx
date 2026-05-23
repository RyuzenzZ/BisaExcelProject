import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function PartnershipPage() {
  return (
    <MarketingPageShell
      eyebrow="Partnership"
      title="Kolaborasi konten, training, dan produk digital Excel."
      description="Halaman partnership disiapkan untuk kreator, perusahaan, komunitas, dan lembaga yang ingin bekerja sama dengan BisaExcel.id."
      items={['Kolaborasi kelas', 'Program komunitas', 'Produk digital']}
      ctaHref="/kontak"
      ctaLabel="Hubungi Kami"
    />
  )
}
