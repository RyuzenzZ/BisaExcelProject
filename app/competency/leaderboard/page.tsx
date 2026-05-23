import { MarketingPageShell } from '@/components/marketing/MarketingPageShell'

export default function LeaderboardPage() {
  return (
    <MarketingPageShell
      eyebrow="Leaderboard"
      title="Peringkat XP, test, dan challenge pengguna."
      description="Leaderboard akan menampilkan performa mingguan dan bulanan setelah sistem XP terhubung ke database."
      items={['XP mingguan', 'XP bulanan', 'Challenge terbaik']}
    />
  )
}
