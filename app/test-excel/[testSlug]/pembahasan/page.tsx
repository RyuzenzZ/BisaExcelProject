import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function TestDiscussionPage() {
  return (
    <MarketingPageShell
      eyebrow="Pembahasan"
      title="Pembahasan premium Test Excel."
      description="Route ini disiapkan untuk kunci jawaban berbayar dan pembahasan tiap soal."
      items={['Kunci jawaban', 'Penjelasan rumus', 'Tips penyelesaian']}
    />
  )
}
