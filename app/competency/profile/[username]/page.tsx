import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function PublicProfilePage() {
  return (
    <MarketingPageShell
      eyebrow="Public Profile"
      title="Profil publik portfolio pengguna."
      description="Route profil publik disiapkan untuk membagikan portfolio Excel berdasarkan username."
      items={['Skill unlock', 'Challenge selesai', 'Sertifikat publik']}
    />
  )
}
