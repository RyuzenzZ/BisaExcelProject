import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function TestLeaderboardPage() {
  return (
    <MarketingPageShell
      eyebrow="Leaderboard Test"
      title="Leaderboard per test."
      description="Leaderboard test akan menampilkan skor terbaik, waktu pengerjaan, dan ranking pengguna."
      items={['Skor terbaik', 'Waktu tercepat', 'Ranking mingguan']}
    />
  )
}
