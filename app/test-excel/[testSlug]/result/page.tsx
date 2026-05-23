import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function TestResultPage() {
  return (
    <MarketingPageShell
      eyebrow="Hasil Test"
      title="Hasil Test Excel."
      description="Halaman hasil akan menampilkan skor, status lulus, skill unlock, dan rekomendasi pembahasan."
      items={['Skor', 'Skill unlock', 'Rekomendasi belajar']}
    />
  )
}
