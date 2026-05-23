import Image from 'next/image'
import Link from 'next/link'
import { Clock } from 'lucide-react'
import type { Article } from '@/types'
import { formatDate } from '@/lib/utils'

interface ArticleCardProps {
  article: Article
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <Link href={`/belajar/artikel/${article.slug}`} className="block">
        <div className="relative aspect-[16/10]">
          <Image
            src={article.thumbnailUrl}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover"
          />
        </div>
      </Link>
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500">
          <span className="rounded-full bg-brand-light px-2.5 py-1 text-brand-dark">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {article.readMinutes} menit
          </span>
          <span>{formatDate(article.publishedAt)}</span>
        </div>
        <h3 className="mt-4 text-lg font-bold leading-snug text-slate-950">
          <Link href={`/belajar/artikel/${article.slug}`} className="hover:text-brand-dark">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
          {article.excerpt}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <span key={tag} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}
