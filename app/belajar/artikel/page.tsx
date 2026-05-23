import type { Metadata } from 'next'
import Link from 'next/link'
import { Search } from 'lucide-react'
import { ArticleCard } from '@/components/belajar/ArticleCard'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { articleCategories, articles } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Artikel Belajar Excel - BisaExcel',
  description:
    'Kumpulan artikel belajar Excel berbahasa Indonesia untuk pemula, formula, dashboard, tips, dan shortcut.'
}

interface ArticlePageProps {
  searchParams: {
    q?: string
    category?: string
  }
}

export default function ArticlePage({ searchParams }: ArticlePageProps) {
  const query = searchParams.q?.trim().toLowerCase() ?? ''
  const selectedCategory = searchParams.category

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      !selectedCategory || article.category === selectedCategory
    const searchableText = [
      article.title,
      article.excerpt,
      article.category,
      ...article.tags
    ]
      .join(' ')
      .toLowerCase()
    const matchesQuery = !query || searchableText.includes(query)

    return matchesCategory && matchesQuery
  })

  return (
    <main>
      <SiteHeader />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Artikel belajar"
            title="Cari materi Excel yang bisa langsung dipraktikkan"
            description="Artikel disusun untuk SEO sekaligus membantu pengguna memahami fondasi sebelum masuk video, test, dan challenge."
          />

          <form className="mt-8 grid gap-3 md:grid-cols-[1fr_auto]">
            <label className="relative block">
              <span className="sr-only">Cari artikel</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                name="q"
                defaultValue={searchParams.q}
                placeholder="Cari artikel, tag, atau kategori"
                className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-light"
              />
            </label>
            <button className="h-11 rounded-lg bg-brand-primary px-5 text-sm font-bold text-white hover:bg-brand-dark">
              Cari Artikel
            </button>
          </form>

          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/belajar/artikel"
              className="rounded-full border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-brand-primary hover:text-brand-dark"
            >
              Semua
            </Link>
            {articleCategories.map((category) => (
              <Link
                key={category}
                href={`/belajar/artikel?category=${encodeURIComponent(category)}`}
                className="rounded-full border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-brand-primary hover:text-brand-dark"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredArticles.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
              <h2 className="font-bold text-slate-950">Artikel belum ditemukan</h2>
              <p className="mt-2 text-sm text-slate-600">
                Coba gunakan kata kunci lain atau pilih kategori berbeda.
              </p>
            </div>
          )}
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
