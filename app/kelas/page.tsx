import type { Metadata } from 'next'
import Link from 'next/link'
import { Monitor, UsersRound, UserRoundCheck } from 'lucide-react'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SectionHeader } from '@/components/shared/SectionHeader'

const classTypes = [
  {
    title: 'Kelas Online',
    icon: Monitor,
    description: 'Belajar live dari rumah dengan materi terstruktur dan rekaman kelas.'
  },
  {
    title: 'Kelas Offline',
    icon: UsersRound,
    description: 'Sesi tatap muka untuk batch kecil, komunitas, atau kebutuhan kantor.'
  },
  {
    title: 'Private Mentoring',
    icon: UserRoundCheck,
    description: 'Pendampingan personal untuk kasus pekerjaan, test kerja, atau portofolio.'
  }
]

export const metadata: Metadata = {
  title: 'Kelas Excel Online Offline Private - BisaExcel.id',
  description: 'Pilihan kelas Excel online, offline, dan private mentoring.'
}

export default function ClassPage() {
  return (
    <main>
      <SiteHeader />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Kelas"
            title="Kelas Excel online, offline, dan private"
            description="Jalur belajar berbayar untuk pengguna yang butuh pendampingan langsung."
          />
        </div>
      </section>
      <section className="py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {classTypes.map((classType) => (
            <article key={classType.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <classType.icon className="h-6 w-6 text-brand-primary" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-bold text-slate-950">{classType.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{classType.description}</p>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link href="/inhouse-training" className="inline-flex rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark">
            Konsultasi Kelas
          </Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
