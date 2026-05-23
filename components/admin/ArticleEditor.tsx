'use client'

import { useMemo, useState } from 'react'
import { articleCategories } from '@/lib/content'
import type { ArticleCategory } from '@/types'

interface ArticleDraft {
  title: string
  category: ArticleCategory
  tags: string
  excerpt: string
  content: string
  thumbnailUrl: string
}

const initialDraft: ArticleDraft = {
  title: 'Judul artikel belajar Excel',
  category: 'Basic Excel',
  tags: 'excel, pemula, latihan',
  excerpt: 'Ringkasan singkat artikel untuk SEO dan kartu preview.',
  content:
    'Tulis paragraf artikel di sini.\n\nPisahkan paragraf dengan baris kosong agar mudah dibaca.',
  thumbnailUrl:
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80'
}

export function ArticleEditor() {
  const [draft, setDraft] = useState<ArticleDraft>(initialDraft)

  const paragraphs = useMemo(
    () => draft.content.split('\n').filter((paragraph) => paragraph.trim().length > 0),
    [draft.content]
  )

  function updateDraft(field: keyof ArticleDraft, value: string) {
    setDraft((currentDraft) => ({
      ...currentDraft,
      [field]: value
    }))
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
      <form className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="grid gap-5">
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Judul artikel
            <input
              value={draft.title}
              onChange={(event) => updateDraft('title', event.target.value)}
              className="h-11 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-light"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Kategori
            <select
              value={draft.category}
              onChange={(event) =>
                updateDraft('category', event.target.value as ArticleCategory)
              }
              className="h-11 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-light"
            >
              {articleCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Tag
            <input
              value={draft.tags}
              onChange={(event) => updateDraft('tags', event.target.value)}
              className="h-11 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-light"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Thumbnail URL
            <input
              value={draft.thumbnailUrl}
              onChange={(event) => updateDraft('thumbnailUrl', event.target.value)}
              className="h-11 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-light"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Ringkasan
            <textarea
              value={draft.excerpt}
              onChange={(event) => updateDraft('excerpt', event.target.value)}
              rows={3}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-light"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Isi artikel
            <textarea
              value={draft.content}
              onChange={(event) => updateDraft('content', event.target.value)}
              rows={12}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-light"
            />
          </label>
        </div>
      </form>

      <aside className="rounded-lg border border-slate-200 bg-white p-6">
        <p className="text-sm font-semibold uppercase text-brand-dark">Preview artikel</p>
        <h2 className="mt-3 text-2xl font-bold text-slate-950">{draft.title}</h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">{draft.excerpt}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-brand-dark">
            {draft.category}
          </span>
          {draft.tags.split(',').map((tag) => (
            <span key={tag.trim()} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
              #{tag.trim()}
            </span>
          ))}
        </div>
        <div className="mt-5 space-y-4 text-sm leading-6 text-slate-700">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </aside>
    </div>
  )
}
