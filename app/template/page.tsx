import type { Metadata } from 'next'
import Link from 'next/link'
import { Download, ShoppingCart } from 'lucide-react'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SectionHeader } from '@/components/shared/SectionHeader'

const templates = [
  {
    title: 'Aplikasi Monitoring Training',
    price: 'Rp149.000',
    description: 'Template untuk HR Training dan Learning & Development dengan dashboard monitoring.',
    tags: ['Training', 'Dashboard', 'HR']
  },
  {
    title: 'Dashboard Excel Interaktif',
    price: 'Rp99.000',
    description: 'Dashboard siap pakai untuk laporan penjualan, KPI, dan monitoring operasional.',
    tags: ['Dashboard', 'KPI', 'Report']
  },
  {
    title: 'Template Produktivitas Kerja',
    price: 'Rp79.000',
    description: 'Paket template kerja untuk tracking tugas, rekap data, dan laporan rutin.',
    tags: ['Produktivitas', 'UMKM', 'Admin']
  }
]

export const metadata: Metadata = {
  title: 'Template Excel Berbayar - BisaExcel.id',
  description:
    'Marketplace template Excel berbayar untuk dashboard, monitoring training, produktivitas, dan pekerjaan nyata.'
}

export default function TemplatePage() {
  return (
    <main>
      <SiteHeader />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Template"
            title="Produk digital Excel siap pakai"
            description="Template adalah jalur monetisasi utama untuk dashboard, monitoring training, dan produktivitas kerja."
          />
        </div>
      </section>
      <section className="py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {templates.map((template) => (
            <article key={template.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <Download className="h-6 w-6 text-brand-primary" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-bold text-slate-950">{template.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{template.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {template.tags.map((tag) => (
                  <span key={tag} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-2xl font-bold text-slate-950">{template.price}</p>
              <Link
                href="/membership"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
              >
                <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                Checkout
              </Link>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
