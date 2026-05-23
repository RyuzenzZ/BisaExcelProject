import type { Metadata } from 'next'
import { Building2, Mail, Phone } from 'lucide-react'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SectionHeader } from '@/components/shared/SectionHeader'

export const metadata: Metadata = {
  title: 'Inhouse Training Excel - BisaExcel.id',
  description:
    'Training Excel inhouse untuk perusahaan, HR, Learning & Development, dan lembaga.'
}

export default function InhousePage() {
  return (
    <main>
      <SiteHeader />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Inhouse"
            title="Training Excel untuk perusahaan dan lembaga"
            description="Program bisa disesuaikan untuk kebutuhan admin, finance, HR, Learning & Development, UMKM, dan dashboard kerja."
          />
        </div>
      </section>
      <section className="py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8">
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <Building2 className="h-7 w-7 text-brand-primary" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold text-slate-950">Paket custom materi</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Materi dapat diambil dari kurikulum lengkap BisaExcel.id atau dibuat khusus
              sesuai kebutuhan data dan workflow perusahaan.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {['Dashboard KPI', 'Monitoring training', 'Rekap absensi', 'Laporan penjualan', 'Pivot Table', 'Lookup data'].map((item) => (
                <div key={item} className="rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-700">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <aside className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-950">Kontak admin</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Gunakan kontak ini sebagai placeholder sampai form konsultasi dan CRM siap.
            </p>
            <div className="mt-5 space-y-3 text-sm text-slate-700">
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-brand-primary" aria-hidden="true" /> admin@bisaexcel.id</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-brand-primary" aria-hidden="true" /> WhatsApp Admin</p>
            </div>
          </aside>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
