import type { Metadata } from 'next'
import Link from 'next/link'
import { Building2, Crown, Monitor, UserRoundCheck } from 'lucide-react'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SectionHeader } from '@/components/shared/SectionHeader'

const programs = [
  {
    title: 'Kelas Online',
    href: '/kelas',
    icon: Monitor,
    description: 'Kelas live untuk belajar Excel dengan arahan instruktur.'
  },
  {
    title: 'Kelas Offline & Private',
    href: '/kelas',
    icon: UserRoundCheck,
    description: 'Sesi tatap muka atau mentoring personal untuk kebutuhan spesifik.'
  },
  {
    title: 'Inhouse Training',
    href: '/inhouse-training',
    icon: Building2,
    description: 'Pelatihan Excel untuk perusahaan, HR, L&D, dan lembaga.'
  },
  {
    title: 'Membership Premium',
    href: '/membership',
    icon: Crown,
    description: 'Akses jawaban, tutorial, template, challenge, dan sertifikat premium.'
  }
]

export const metadata: Metadata = {
  title: 'Program BisaExcel.id',
  description:
    'Program lanjutan BisaExcel.id: kelas online, offline, private, inhouse training, dan membership premium.'
}

export default function ProgramPage() {
  return (
    <main>
      <SiteHeader />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Program"
            title="Kelas, inhouse, dan premium dalam satu jalur"
            description="Halaman ini menggabungkan layanan lanjutan dari struktur BisaExcel.id agar navbar tetap ringkas."
          />
        </div>
      </section>
      <section className="py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          {programs.map((program) => (
            <Link
              key={program.title}
              href={program.href}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm hover:border-brand-primary"
            >
              <program.icon className="h-6 w-6 text-brand-primary" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-bold text-slate-950">
                {program.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {program.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
