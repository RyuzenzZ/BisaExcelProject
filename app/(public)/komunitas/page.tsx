import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function CommunityPage() {
  return (
    <MarketingPageShell
      eyebrow="Komunitas"
      title="Komunitas belajar Excel untuk latihan, diskusi, dan update challenge."
      description="Halaman komunitas disiapkan sebagai tempat pengguna mengikuti update materi, tips, dan sesi latihan bersama."
      items={['Diskusi Excel', 'Update challenge', 'Event belajar']}
    />
  )
}
