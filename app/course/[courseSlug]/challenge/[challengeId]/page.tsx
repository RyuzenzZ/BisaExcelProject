import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function CourseChallengePage() {
  return (
    <MarketingPageShell
      eyebrow="Course Challenge"
      title="Challenge dalam course sedang disiapkan."
      description="Challenge course akan berisi mini task berbasis pekerjaan nyata dan terhubung ke portofolio."
      items={['Upload file', 'Rubric penilaian', 'Portofolio otomatis']}
    />
  )
}
