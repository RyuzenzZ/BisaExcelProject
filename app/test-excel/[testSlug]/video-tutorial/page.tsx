import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function TestVideoTutorialPage() {
  return (
    <MarketingPageShell
      eyebrow="Video Tutorial"
      title="Video tutorial penyelesaian test."
      description="Route ini disiapkan untuk video pembahasan premium per test."
      items={['Walkthrough soal', 'Formula alternatif', 'Studi kasus kerja']}
    />
  )
}
