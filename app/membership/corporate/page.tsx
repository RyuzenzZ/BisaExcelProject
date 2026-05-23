import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function CorporateMembershipPage() {
  return (
    <MarketingPageShell
      eyebrow="Corporate Membership"
      title="Membership untuk tim dan perusahaan."
      description="Paket corporate akan menggabungkan kelas, report progres, sertifikat, dan dashboard admin tim."
      items={['Seat tim', 'Report progres', 'Training request']}
      ctaHref="/kontak"
      ctaLabel="Konsultasi Corporate"
    />
  )
}
