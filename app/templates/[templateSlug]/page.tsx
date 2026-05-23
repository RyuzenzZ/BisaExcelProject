import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function TemplateDetailPage() {
  return (
    <MarketingPageShell
      eyebrow="Template"
      title="Detail template Excel."
      description="Halaman detail template akan menampilkan preview, manfaat, harga, dan akses download setelah pembelian."
      items={['Preview template', 'Manfaat penggunaan', 'Download aman']}
      ctaHref="/templates"
      ctaLabel="Lihat Template"
    />
  )
}
