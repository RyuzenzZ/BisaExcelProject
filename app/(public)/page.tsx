import Link from 'next/link'
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileText,
  GraduationCap,
  PlayCircle,
  Trophy
} from 'lucide-react'
import { ArticleCard } from '@/components/belajar/ArticleCard'
import { CourseCard } from '@/components/belajar/CourseCard'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SectionHeader } from '@/components/shared/SectionHeader'
import { TestPreviewCard } from '@/components/test/TestPreviewCard'
import { articles, courses, testPreviews } from '@/lib/content'
import { platformServices } from '@/lib/structure-content'

const benefits = [
  {
    title: 'Belajar dari nol',
    description: 'Materi disusun dari dasar Excel, rumus, sampai dashboard kerja.',
    icon: GraduationCap
  },
  {
    title: 'Praktek dengan file latihan',
    description: 'Setiap bab punya latihan agar pengguna langsung mengerjakan kasus.',
    icon: FileText
  },
  {
    title: 'Uji skill dengan test',
    description: 'Test membantu mengukur kesiapan sebelum masuk challenge.',
    icon: CheckCircle2
  },
  {
    title: 'Bangun portofolio',
    description: 'Challenge kerja nyata menjadi bukti kemampuan yang bisa dibagikan.',
    icon: Trophy
  }
]

const testimonials = [
  {
    name: 'Rani',
    role: 'Admin Operasional',
    quote:
      'Saya jadi paham urutan belajar Excel dan bisa mulai membuat laporan mingguan sendiri.'
  },
  {
    name: 'Fajar',
    role: 'Mahasiswa Akuntansi',
    quote:
      'Materinya praktis. Test dan challenge membuat saya tahu bagian mana yang perlu dilatih.'
  },
  {
    name: 'Nadia',
    role: 'Pemilik UMKM',
    quote:
      'Template latihan dashboard membantu saya membaca penjualan tanpa menunggu bantuan orang lain.'
  }
]

const faqs = [
  {
    question: 'Apakah bisa mulai tanpa pengalaman Excel?',
    answer:
      'Bisa. Alur belajar dimulai dari workbook, worksheet, format data, lalu naik ke rumus dan dashboard.'
  },
  {
    question: 'Apakah materi menggunakan Bahasa Indonesia?',
    answer:
      'Ya. Seluruh pengalaman belajar dan instruksi untuk pengguna dibuat dalam Bahasa Indonesia.'
  },
  {
    question: 'Apakah ada portofolio setelah belajar?',
    answer:
      'Ada. Challenge dirancang untuk menghasilkan bukti kerja seperti laporan penjualan, dashboard, dan rekap data.'
  }
]

export default function HomePage() {
  return (
    <main>
      <SiteHeader />

      <section className="relative min-h-[82vh] overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(34,197,94,0.22),transparent_24rem),radial-gradient(circle_at_85%_35%,rgba(214,255,107,0.13),transparent_26rem),linear-gradient(120deg,#011b15,#06180f_46%,#18200a)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(167,255,194,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(167,255,194,0.055)_1px,transparent_1px)] bg-[length:64px_64px]" data-parallax />
        <div className="absolute left-1/2 top-20 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-primary/10 blur-3xl" data-parallax />
        <div className="relative mx-auto flex min-h-[78vh] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-white" data-motion="hero">
            <p className="text-sm font-semibold uppercase text-brand-accent">
              BisaExcel.id
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Platform belajar Excel dari nol.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100">
              Belajar lewat artikel, video YouTube bersyllabus, Test Excel
              auto-correct, sertifikat, portofolio, challenge, template, kelas,
              dan inhouse training.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-primary px-5 py-3 text-sm font-bold text-slate-950 hover:bg-brand-accent"
              >
                Mulai Belajar
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/belajar/video"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-950 hover:bg-slate-100"
              >
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
                Lihat Video
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            ['Belajar Gratis', 'Artikel dan video bersyllabus dari dasar sampai Pivot Table.'],
            ['Test Excel', 'Soal free dengan koreksi otomatis, jawaban dan tutorial berbayar.'],
            ['Output Nyata', 'Sertifikat halaman skill dan portofolio yang bisa terus diperbarui.']
          ].map(([title, description]) => (
            <div key={title} className="rounded-lg border border-slate-200 p-5">
              <p className="text-lg font-bold text-slate-950">{title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Struktur platform"
            title="Satu ekosistem belajar, test, dan produk kerja Excel"
            description="Arah platform mengikuti master document: edukasi free, Test Excel sebagai fitur pembeda, lalu soft selling jawaban, tutorial, template, kelas, dan inhouse."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {platformServices.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm hover:border-brand-primary"
              >
                <span className="rounded-full bg-brand-light px-2.5 py-1 text-xs font-semibold text-brand-dark">
                  {service.model}
                </span>
                <h3 className="mt-4 font-bold text-slate-950">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {service.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Preview video"
              title="Mulai dari kursus yang tersusun per BAB"
              description="Video belajar dibuat seperti syllabus kerja: pahami konsep, praktek di file latihan, lalu lanjut ke test."
            />
            <Link href="/belajar/video" className="inline-flex items-center gap-2 text-sm font-bold text-brand-dark">
              Semua video
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {courses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Preview artikel"
              title="Artikel belajar untuk traffic dan fondasi skill"
              description="Konten awal fokus pada Basic Excel, Formula, Dashboard, Tips & Trick, dan Shortcut."
            />
            <Link href="/belajar/artikel" className="inline-flex items-center gap-2 text-sm font-bold text-brand-dark">
              Semua artikel
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Preview test"
              title="Test Excel sebagai fitur pembeda"
              description="Soal bisa dikerjakan gratis, sementara kunci jawaban dan video tutorial menjadi produk digital berbayar secara soft selling."
            />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {testPreviews.map((test) => (
              <TestPreviewCard key={test.slug} test={test} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Benefit"
            title="Belajar, test, dapat sertifikat, lalu bangun portofolio"
            description="Sertifikat dan portofolio ditempatkan sebagai output dari Test Excel, bukan sekadar halaman statis."
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="rounded-lg border border-slate-200 p-5">
                <benefit.icon className="h-6 w-6 text-brand-primary" aria-hidden="true" />
                <h3 className="mt-4 font-bold text-slate-950">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <SectionHeader
              eyebrow="Testimoni"
              title="Dibuat untuk pengguna yang butuh skill kerja nyata"
              description="Konten dan latihan diarahkan ke kebutuhan karyawan, mahasiswa, dan pemilik UMKM Indonesia."
            />
            <div className="mt-8 rounded-lg border border-slate-200 bg-white p-5">
              <BarChart3 className="h-6 w-6 text-brand-primary" aria-hidden="true" />
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Target utama Fase 1 adalah membuat pengguna cepat paham value
                platform: belajar Excel dari nol, mengerjakan Test Excel,
                membeli pembahasan saat dibutuhkan, lalu membangun portofolio.
              </p>
            </div>
          </div>
          <div className="grid gap-4">
            {testimonials.map((testimonial) => (
              <figure key={testimonial.name} className="rounded-lg border border-slate-200 bg-white p-5">
                <blockquote className="text-sm leading-6 text-slate-700">
                  &quot;{testimonial.quote}&quot;
                </blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-bold text-slate-950">{testimonial.name}</span>
                  <span className="text-slate-500"> - {testimonial.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="FAQ"
            title="Pertanyaan umum"
            description="Jawaban singkat untuk pengguna baru sebelum mulai belajar."
          />
          <div className="mt-8 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
            {faqs.map((faq) => (
              <div key={faq.question} className="p-5">
                <h3 className="font-bold text-slate-950">{faq.question}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
