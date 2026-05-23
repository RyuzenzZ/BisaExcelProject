import { ArticleEditor } from '@/components/admin/ArticleEditor'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SectionHeader } from '@/components/shared/SectionHeader'

export default function AdminContentPage() {
  return (
    <main>
      <SiteHeader />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Editor tulisan"
            title="Draft artikel belajar Excel"
            description="Editor awal untuk menyiapkan judul, kategori, tag, thumbnail, ringkasan, dan isi artikel sebelum integrasi database admin."
          />
        </div>
      </section>
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ArticleEditor />
        </div>
      </section>
    </main>
  )
}
