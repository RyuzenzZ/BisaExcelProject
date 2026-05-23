import type { Metadata } from 'next'
import { CheckCircle2 } from 'lucide-react'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SectionHeader } from '@/components/shared/SectionHeader'

const benefits = [
  'Akses semua kunci jawaban Test Excel',
  'Akses semua video tutorial pembahasan',
  'Download semua template Excel',
  'Akses semua challenge',
  'Sertifikat premium'
]

export const metadata: Metadata = {
  title: 'Membership Premium - BisaExcel.id',
  description:
    'Membership premium untuk akses jawaban, video tutorial, template, challenge, dan sertifikat premium.'
}

export default function MembershipPage() {
  return (
    <main>
      <SiteHeader />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Membership"
            title="Premium untuk recurring income"
            description="Membership menjadi jalur akses semua jawaban, template, challenge, dan sertifikat premium."
          />
        </div>
      </section>
      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <article className="rounded-lg border border-brand-primary bg-white p-6 shadow-soft">
            <span className="rounded-full bg-brand-light px-3 py-1 text-sm font-semibold text-brand-dark">
              Paket Pro
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-950">Rp99.000 / bulan</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Cocok untuk pengguna yang serius latihan test kerja, membangun
              portofolio, dan memakai template siap kerja.
            </p>
            <div className="mt-6 grid gap-3">
              {benefits.map((benefit) => (
                <p key={benefit} className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                  {benefit}
                </p>
              ))}
            </div>
            <button className="mt-6 inline-flex w-full justify-center rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark">
              Aktifkan Premium
            </button>
          </article>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
