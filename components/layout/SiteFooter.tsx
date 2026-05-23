import Link from 'next/link'

const footerLinks = [
  { href: '/belajar', label: 'Kurikulum' },
  { href: '/belajar/artikel', label: 'Artikel' },
  { href: '/belajar/video', label: 'Video Belajar' },
  { href: '/test-excel', label: 'Test Excel' },
  { href: '/templates', label: 'Template' },
  { href: '/challenge', label: 'Challenge' },
  { href: '/kelas', label: 'Kelas' },
  { href: '/inhouse-training', label: 'Inhouse' }
]

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.5fr_1fr] lg:px-8">
        <div>
          <p className="text-lg font-bold text-slate-950">BisaExcel.id</p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
            Platform belajar Excel dari nol. Fokus pada artikel, video
            bersyllabus, Test Excel, sertifikat, portofolio, template, kelas,
            dan inhouse training.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          {footerLinks.map((item) => (
            <Link key={item.href} href={item.href} className="text-slate-600 hover:text-brand-dark">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
