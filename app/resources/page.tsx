import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'
import { bonusResources } from '@/lib/structure-content'

export default function ResourcesPage() {
  return (
    <MarketingPageShell
      eyebrow="Resources"
      title="Resource belajar Excel, shortcut, latihan, dan file praktik."
      description="Kumpulan resource pendukung dari master document BisaExcel.id untuk mempercepat latihan pengguna."
      items={bonusResources.map((resource) => resource.title)}
      ctaHref="/belajar"
      ctaLabel="Lihat Roadmap"
    />
  )
}
