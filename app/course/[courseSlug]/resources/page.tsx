import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function CourseResourcesPage() {
  return (
    <MarketingPageShell
      eyebrow="Course Resources"
      title="File latihan dan resource course."
      description="Route ini akan menampung file latihan, template, dan link pendukung untuk setiap course."
      items={['File latihan', 'Template', 'Link referensi']}
    />
  )
}
