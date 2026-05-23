import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function CourseQuizPage() {
  return (
    <MarketingPageShell
      eyebrow="Quiz"
      title="Quiz course sedang disiapkan."
      description="Route quiz sudah masuk struktur baru dan akan dihubungkan ke engine penilaian setelah schema quiz final."
      items={['Validasi jawaban', 'Skor otomatis', 'XP course']}
    />
  )
}
