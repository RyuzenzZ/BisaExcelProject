import type { Metadata } from 'next'
import Link from 'next/link'
import { CalendarDays, Trophy, UploadCloud } from 'lucide-react'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SectionHeader } from '@/components/shared/SectionHeader'

const challenges = [
  {
    title: 'Dashboard Penjualan Bulanan',
    level: 'Intermediate',
    deadline: '7 hari',
    description: 'Bangun dashboard dari sheet transaksi sampai ringkasan visual.',
    skills: ['Pivot Table', 'Chart', 'Slicer']
  },
  {
    title: 'Monitoring Training HR',
    level: 'Advanced',
    deadline: '10 hari',
    description: 'Buat file monitoring training untuk HR/L&D lengkap dengan status peserta.',
    skills: ['Dashboard', 'COUNTIFS', 'Conditional Formatting']
  },
  {
    title: 'Rekap Absensi Karyawan',
    level: 'Basic',
    deadline: '5 hari',
    description: 'Rapikan data absensi dan buat rekap keterlambatan per karyawan.',
    skills: ['COUNTIF', 'Filter', 'Format Table']
  }
]

export const metadata: Metadata = {
  title: 'Challenge Excel - BisaExcel.id',
  description:
    'Mini task Excel untuk membangun portofolio nyata dari dashboard, absensi, training, dan laporan kerja.'
}

export default function ChallengePage() {
  return (
    <main>
      <SiteHeader />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Challenge"
            title="Mini task Excel untuk portofolio nyata"
            description="Challenge berisi pengerjaan Excel dari sheet awal sampai output kerja yang bisa masuk portofolio."
          />
        </div>
      </section>
      <section className="py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {challenges.map((challenge) => (
            <article key={challenge.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <Trophy className="h-6 w-6 text-brand-primary" aria-hidden="true" />
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-brand-light px-2.5 py-1 text-xs font-semibold text-brand-dark">
                  {challenge.level}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  {challenge.deadline}
                </span>
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-950">{challenge.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{challenge.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {challenge.skills.map((skill) => (
                  <span key={skill} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
                    {skill}
                  </span>
                ))}
              </div>
              <button className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-brand-primary hover:text-brand-dark">
                <UploadCloud className="h-4 w-4" aria-hidden="true" />
                Upload File
              </button>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/competency/portfolio" className="text-sm font-bold text-brand-dark hover:text-brand-primary">
            Lihat output di portofolio
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
