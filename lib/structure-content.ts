import type { BonusResource, CurriculumModule, PlatformService } from '@/types'

export const platformServices: PlatformService[] = [
  {
    title: 'Konten Edukasi Tulisan',
    model: 'Free',
    description: 'Artikel belajar Excel untuk membaca, SEO, tips praktis, dan fondasi sebelum masuk test.',
    href: '/belajar/artikel'
  },
  {
    title: 'Konten Edukasi Video',
    model: 'Free',
    description: 'Video YouTube bersyllabus dengan file latihan di dalam bab terkait.',
    href: '/belajar/video'
  },
  {
    title: 'Test Excel',
    model: 'Free',
    description: 'Soal gratis dengan auto-correct. Kunci jawaban dan video tutorial dijual secara soft selling.',
    href: '/test-excel'
  },
  {
    title: 'Challenge',
    model: 'TBD',
    description: 'Mini task Excel dari pekerjaan nyata untuk membangun portofolio ongoing.',
    href: '/challenge'
  },
  {
    title: 'Template',
    model: 'Pay',
    description: 'Produk digital seperti dashboard, monitoring training, dan template produktivitas kerja.',
    href: '/templates'
  },
  {
    title: 'Kelas',
    model: 'Pay',
    description: 'Kelas online, offline, dan private untuk pendalaman materi Excel.',
    href: '/kelas'
  },
  {
    title: 'Inhouse',
    model: 'Kontak langsung',
    description: 'Training Excel untuk kebutuhan perusahaan, HR, L&D, dan lembaga.',
    href: '/inhouse-training'
  },
  {
    title: 'Tips & Trick',
    model: 'Free',
    description: 'Konten singkat dan praktis untuk produktivitas Excel harian.',
    href: '/tips'
  }
]

export const curriculumModules: CurriculumModule[] = [
  {
    title: 'Webinar Khusus - Mastering Vlookup',
    method: 'Webinar',
    duration: '90 Menit',
    topics: ['Mastering Vlookup', 'Studi kasus lookup data', 'Q&A formula lookup']
  },
  {
    title: 'Modul 1 - Pengenalan Excel',
    method: 'E-Learning',
    status: 'Done',
    topics: [
      'Berkenalan dengan Excel',
      'Cara memulai Excel',
      'User Interface Excel',
      'Kalibrasi regional setting'
    ]
  },
  {
    title: 'Modul 2 - Excel Dasar',
    method: 'E-Learning',
    status: 'Done',
    topics: [
      'Cara mengisi cell di Excel',
      'Mengenal 3 jenis type data',
      'Flash Fill',
      'Membuat table proper',
      'Format Range & Format Table'
    ]
  },
  {
    title: 'Modul 3 - Operator Matematika',
    method: 'E-Learning',
    status: 'Done',
    topics: [
      'Jenis error pada formula',
      'Alamat cell absolute, semi absolute, dan relatif',
      'Operator matematika',
      'Operator perbandingan',
      'Prioritas operator',
      'Latihan fungsi matematika dan perbandingan'
    ]
  },
  {
    title: 'Modul 4 - Fungsi Matematika',
    method: 'E-Learning',
    topics: [
      'SUM, PRODUCT, SUMPRODUCT',
      'POWER, MODE, MOD, QUOTIENT',
      'Pembulatan: INT, TRUNC, ROUND, ROUNDUP, ROUNDDOWN, MROUND',
      'CEILING, FLOOR, EVEN, ODD',
      'Sort & Filter',
      'Latihan fungsi matematika dan trigonometri'
    ]
  },
  {
    title: 'Modul 5 - Fungsi Statistik',
    method: 'E-Learning',
    topics: [
      'MIN, MEDIAN, MAX, AVERAGE',
      'COUNT, COUNTA, COUNTBLANK',
      'MINIFS, MAXIFS, COUNTIFS, AVERAGEIFS, SUMIFS',
      'Find & Replace',
      'Wildcard',
      'Name Manager'
    ]
  },
  {
    title: 'Modul 6 - Fungsi Logika',
    method: 'E-Learning',
    topics: [
      'IF, IFS, AND, OR',
      'Logika aljabar',
      'SWITCH, CHOOSE',
      'IFERROR, IS',
      'Fitur outline',
      'Latihan fungsi statistik'
    ]
  },
  {
    title: 'Modul 7 - Fungsi Text',
    method: 'E-Learning',
    topics: [
      'LEN, LEFT, MID, RIGHT',
      'FIND, SEARCH, TRIM, CLEAN',
      'UPPER, LOWER, PROPER',
      'SUBSTITUTE, REPLACE',
      'CONCAT, CONCATENATE, TEXTJOIN',
      'TEXTSPLIT, TEXTBEFORE, TEXTAFTER',
      'Text to Column',
      'Latihan fungsi text'
    ]
  },
  {
    title: 'Modul 8 - Lookup & Reference',
    method: 'E-Learning',
    topics: [
      'LOOKUP',
      'VLOOKUP & HLOOKUP',
      'XLOOKUP',
      'INDEX + MATCH',
      'VLOOKUP multi kriteria',
      'Error #N/A pada VLOOKUP',
      'Latihan fungsi lookup'
    ]
  },
  {
    title: 'Modul 9 - Fungsi Tanggal',
    method: 'E-Learning',
    topics: [
      'Konsep tanggal dan waktu',
      'TODAY, NOW, DATEDIF',
      'NETWORKDAYS.INTL',
      'WEEKNUM, WEEKDAY',
      'EOMONTH, EDATE, DATE, MONTH, YEAR',
      'Chart & Sparkline',
      'Latihan soal'
    ]
  },
  {
    title: 'Modul 10 - Mastering Pivot Table',
    method: 'Live Training',
    duration: '2,5 Jam',
    topics: ['Pivot Table', 'Pivot Chart', 'Slicer', 'Timeline']
  },
  {
    title: 'Sesi 1 - Product Digital & Rekap UMKM',
    method: 'Live Training',
    duration: '2,5 Jam',
    topics: [
      'Membuat product digital siap jual',
      'Membuat rekapan transaksi untuk UMKM'
    ]
  },
  {
    title: 'Sesi 2 - Template Kerja & Portofolio',
    method: 'Live Training',
    duration: '2,5 Jam',
    topics: [
      'Template siap guna untuk pekerjaan nyata',
      'Template produktivitas kerja dengan Excel'
    ]
  },
  {
    title: 'Sesi 3 - Live Training Ketiga',
    method: 'Live Training',
    duration: '2,5 Jam',
    status: 'Planned',
    topics: [
      'Materi live training ketiga akan dikunci setelah outline final',
      'Fokus tetap pada pekerjaan nyata dan portofolio Excel'
    ]
  }
]

export const bonusResources: BonusResource[] = [
  {
    title: 'E-Book Shortcut Excel Lengkap A-Z',
    description: 'Referensi shortcut Excel lengkap untuk mempercepat kerja harian.',
    url: 'https://drive.google.com/file/d/1-LFHCJHiXPpV7D5pjXPZPqx7DBqOYly5/view?usp=sharing'
  },
  {
    title: 'Paket latihan Excel tanpa klik',
    description: 'Latihan muscle memory dengan timer.',
    url: 'https://drive.google.com/drive/folders/1ivVU-KGM5UKJxRu63-3wCymhTMlcAE_n?usp=sharing'
  },
  {
    title: 'Dashboard Excel interaktif database training',
    description: 'Resource untuk HR Training / Learning & Development, standar BNSP.',
    url: 'https://docs.google.com/spreadsheets/d/1_3iMUwm3ktJqKtsXBLXaYd6SN0XYa1wJ/edit?usp=sharing&ouid=112196008413267631901&rtpof=true&sd=true'
  },
  {
    title: 'Paket soal latihan test kerja & jawaban',
    description: 'Paket latihan test kerja dengan update lifetime.',
    url: 'https://drive.google.com/drive/folders/1dEJE3PN4cG1Rz9peoDNcXIrdU-BVqQWz?usp=sharing'
  },
  {
    title: 'Gratis soal latihan test kerja auto correct',
    description: 'Latihan test kerja berbasis auto correct dan jawaban.',
    url: 'https://drive.google.com/drive/folders/1hv_14PEH4eaIjgDKlaa-wuPbRi3tjwzE?usp=sharing'
  }
]
