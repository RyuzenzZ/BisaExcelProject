import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function CompetencyPage() {
  return (
    <MarketingPageShell
      eyebrow="Competency"
      title="Sertifikat, badge, portofolio, leaderboard, dan report skill Excel."
      description="Area kompetensi mengumpulkan output dari Test Excel dan challenge agar pengguna punya bukti kemampuan yang bisa dibagikan."
      items={['Sertifikat', 'Badge', 'Portofolio', 'Leaderboard', 'Report']}
      ctaHref="/test-excel"
      ctaLabel="Mulai Test"
    />
  )
}
