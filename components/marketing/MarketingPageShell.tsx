import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SectionHeader } from '@/components/shared/SectionHeader'

interface MarketingPageShellProps {
  eyebrow: string
  title: string
  description: string
  items?: string[]
  ctaHref?: string
  ctaLabel?: string
}

export function MarketingPageShell({
  eyebrow,
  title,
  description,
  items = [],
  ctaHref = '/test-excel',
  ctaLabel = 'Mulai Test Excel'
}: MarketingPageShellProps) {
  return (
    <main>
      <SiteHeader />
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow={eyebrow} title={title} description={description} />
          <Link
            href={ctaHref}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
          >
            {ctaLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
      {items.length > 0 ? (
        <section className="py-12">
          <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
            {items.map((item) => (
              <article
                key={item}
                className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
              >
                <h2 className="font-bold text-slate-950">{item}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Halaman ini sudah disiapkan dalam struktur baru dan akan diisi
                  bertahap sesuai prioritas produk.
                </p>
              </article>
            ))}
          </div>
        </section>
      ) : null}
      <SiteFooter />
    </main>
  )
}
