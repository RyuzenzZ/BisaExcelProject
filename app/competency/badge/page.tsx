import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function BadgePage() {
  return (
    <MarketingPageShell
      eyebrow="Badge"
      title="Badge skill Excel."
      description="Badge akan terbuka dari aktivitas belajar, test, challenge, streak, dan pencapaian portfolio."
      items={['Formula Ready', 'Test Finisher', 'Challenge Starter']}
    />
  )
}
