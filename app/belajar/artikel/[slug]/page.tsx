import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArticleCard } from '@/components/belajar/ArticleCard'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { articles, getArticleBySlug, getRelatedArticles } from '@/lib/content'
import { formatDate } from '@/lib/utils'

interface ArticleDetailPageProps {
  params: {
    slug: string
  }
}

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }))
}

export function generateMetadata({ params }: ArticleDetailPageProps): Metadata {
  const article = getArticleBySlug(params.slug)

  if (!article) {
    return {
      title: 'Artikel Tidak Ditemukan - BisaExcel'
    }
  }

  return {
    title: `${article.title} - BisaExcel`,
    description: article.excerpt
  }
}

export default function ArticleDetailPage({ params }: ArticleDetailPageProps) {
  const article = getArticleBySlug(params.slug)

  if (!article) {
    notFound()
  }

  const relatedArticles = getRelatedArticles(article)

  return (
    <main>
      <SiteHeader />
      <article className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-500">
            <span className="rounded-full bg-brand-light px-3 py-1 text-brand-dark">
              {article.category}
            </span>
            <span>{formatDate(article.publishedAt)}</span>
            <span>{article.readMinutes} menit baca</span>
          </div>
          <h1 className="mt-5 text-3xl font-bold leading-tight text-slate-950 sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">{article.excerpt}</p>
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-lg">
            <Image
              src={article.thumbnailUrl}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 768px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="mt-8 space-y-5 text-base leading-8 text-slate-700">
            {article.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span key={tag} className="rounded-md bg-slate-100 px-2.5 py-1 text-sm text-slate-600">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Artikel terkait" description="Materi lanjutan yang masih relevan dengan topik ini." />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {relatedArticles.map((relatedArticle) => (
              <ArticleCard key={relatedArticle.slug} article={relatedArticle} />
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
