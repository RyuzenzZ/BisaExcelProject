import type { Metadata } from 'next'
import { ArticleCard } from '@/components/belajar/ArticleCard'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { articles } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Tips & Trick Excel - BisaExcel.id',
  description: 'Konten singkat dan praktis seputar shortcut, formula, error fixing, dan produktivitas Excel.'
}

export default function TipsPage() {
  const tipsArticles = articles.filter((article) =>
    ['Tips & Trick', 'Shortcut'].includes(article.category)
  )

  return (
    <main>
      <SiteHeader />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Tips & Trick"
            title="Konten cepat untuk produktivitas Excel"
            description="Shortcut, formula unik, error fixing, dan tips ringan untuk konten viral dan engagement."
          />
        </div>
      </section>
      <section className="py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {tipsArticles.length > 0 ? (
            tipsArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))
          ) : (
            <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600 md:col-span-3">
              Konten tips akan ditambahkan dari editor artikel.
            </div>
          )}
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
