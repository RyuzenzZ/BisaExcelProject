import type { Metadata } from 'next'
import Link from 'next/link'
import {
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  Layers3,
  PlayCircle,
  Route,
  Timer,
  Video
} from 'lucide-react'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { bonusResources, curriculumModules } from '@/lib/structure-content'
import type { CurriculumModule } from '@/types'

export const metadata: Metadata = {
  title: 'Kurikulum Excel Lengkap - BisaExcel.id',
  description:
    'Kurikulum belajar Excel dari pengenalan, formula, lookup, tanggal, Pivot Table, sampai live training product digital.'
}

const playlistUrl =
  'https://www.youtube.com/playlist?list=PLNZ8iqpnPoyEziIGVjl8Nu7Sv_t0k7IP2'

const webinarModules = curriculumModules.filter(
  (module) => module.method === 'Webinar'
)
const eLearningModules = curriculumModules.filter(
  (module) => module.method === 'E-Learning'
)
const liveTrainingModules = curriculumModules.filter(
  (module) => module.method === 'Live Training'
)

const curriculumStats = [
  { label: 'Webinar khusus', value: webinarModules.length.toString() },
  { label: 'Modul e-learning', value: eLearningModules.length.toString() },
  { label: 'Live training', value: liveTrainingModules.length.toString() },
  { label: 'Bonus resource', value: bonusResources.length.toString() }
]

const designNotes = [
  {
    title: 'Video bersyllabus',
    description:
      'Konten video disusun per modul, bukan kumpulan video acak, agar pengguna tahu urutan belajar.'
  },
  {
    title: 'File latihan per BAB',
    description:
      'File latihan ditempatkan di bab terkait supaya pengguna langsung praktek setelah menonton.'
  },
  {
    title: 'Terhubung ke Test Excel',
    description:
      'Kurikulum menyiapkan pengguna untuk Test Excel, sertifikat, portofolio, dan produk pembahasan.'
  }
]

function CurriculumCard({
  module,
  index
}: {
  module: CurriculumModule
  index: number
}) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-light text-sm font-bold text-brand-dark">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-brand-light px-2.5 py-1 text-xs font-semibold text-brand-dark">
                {module.method}
              </span>
              {module.status ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {module.status === 'Done' ? 'Selesai' : 'Direncanakan'}
                </span>
              ) : null}
              {module.duration ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-accentLight px-2.5 py-1 text-xs font-semibold text-brand-accentDark">
                  <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                  {module.duration}
                </span>
              ) : null}
            </div>
            <h3 className="mt-3 text-lg font-bold leading-snug text-slate-950">
              {module.title}
            </h3>
          </div>
        </div>
        <Link
          href="/belajar/video"
          className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-brand-dark hover:text-brand-primary"
        >
          Lihat Video
          <PlayCircle className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {module.topics.map((topic) => (
          <span
            key={topic}
            className="rounded-md bg-slate-50 px-3 py-2 text-sm leading-5 text-slate-700"
          >
            {topic}
          </span>
        ))}
      </div>
    </article>
  )
}

function CurriculumGroup({
  title,
  description,
  modules,
  icon: Icon
}: {
  title: string
  description: string
  modules: CurriculumModule[]
  icon: typeof Video
}) {
  return (
    <section className="grid gap-5">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand-dark">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-xl font-bold text-slate-950">{title}</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
        </div>
      </div>
      <div className="grid gap-4">
        {modules.map((module, index) => (
          <CurriculumCard key={module.title} module={module} index={index} />
        ))}
      </div>
    </section>
  )
}

export default function CurriculumPage() {
  return (
    <main>
      <SiteHeader />

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-dark">
              Bagian 2 - Kurikulum Excel Lengkap
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-950 sm:text-5xl">
              Roadmap belajar Excel dari pengenalan sampai portofolio kerja.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Urutan ini mengikuti master document: webinar khusus, e-learning
              modul 1 sampai 9, Mastering Pivot Table, live training, dan bonus
              resource pendukung.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={playlistUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-dark"
              >
                Buka Playlist YouTube
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/test-excel"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-800 hover:border-brand-primary hover:text-brand-dark"
              >
                Lanjut ke Test Excel
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {curriculumStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-slate-200 bg-slate-50 p-5"
              >
                <p className="text-3xl font-bold text-slate-950">{stat.value}</p>
                <p className="mt-2 text-sm font-medium text-slate-600">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Catatan desain"
            title="Kurikulum diarahkan ke praktek, test, dan output nyata"
            description="Catatan dari master document diterjemahkan ke tampilan: pengguna harus paham alur belajar, tahu posisi latihan, dan melihat hubungan kurikulum dengan Test Excel."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {designNotes.map((note) => (
              <article
                key={note.title}
                className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
              >
                <FileSpreadsheet className="h-6 w-6 text-brand-primary" aria-hidden="true" />
                <h2 className="mt-4 font-bold text-slate-950">{note.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {note.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[300px_1fr] lg:px-8">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
              <Route className="h-6 w-6 text-brand-primary" aria-hidden="true" />
              <h2 className="mt-4 text-xl font-bold text-slate-950">
                Urutan belajar
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Mulai dari fondasi Excel, naik ke fungsi inti, lanjut lookup,
                tanggal, Pivot Table, lalu praktik template kerja.
              </p>
              <div className="mt-5 grid gap-2 text-sm font-semibold text-slate-700">
                <span>1. Webinar VLOOKUP</span>
                <span>2. E-learning modul 1-9</span>
                <span>3. Pivot Table</span>
                <span>4. Live training kerja nyata</span>
              </div>
            </div>
          </aside>

          <div className="grid gap-10">
            <CurriculumGroup
              title="Webinar khusus"
              description="Sesi fokus untuk menguatkan lookup, salah satu skill yang sering muncul dalam pekerjaan admin dan test kerja."
              modules={webinarModules}
              icon={Video}
            />
            <CurriculumGroup
              title="E-learning"
              description="Materi inti dibuat bertahap dari pengenalan, rumus, text, lookup, sampai fungsi tanggal."
              modules={eLearningModules}
              icon={Layers3}
            />
            <CurriculumGroup
              title="Live training"
              description="Sesi praktik untuk Pivot Table, product digital, rekap UMKM, dan template yang bisa masuk portofolio."
              modules={liveTrainingModules}
              icon={PlayCircle}
            />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Bonus resources"
            title="Resource pendukung dari master document"
            description="Bonus tetap ditampilkan sebagai asset belajar, latihan mandiri, dan lead magnet untuk pengguna baru."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {bonusResources.map((resource) => (
              <a
                key={resource.title}
                href={resource.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm hover:border-brand-primary"
              >
                <h3 className="font-bold text-slate-950">{resource.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {resource.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-dark">
                  Buka resource
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
