import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function CompetencyReportPage() {
  return (
    <MarketingPageShell
      eyebrow="Report"
      title="Report perkembangan skill Excel."
      description="Report akan menampilkan progres belajar, skill yang dikuasai, riwayat test, dan rekomendasi materi berikutnya."
      items={['Progress belajar', 'Skill gap', 'Rekomendasi latihan']}
    />
  )
}
