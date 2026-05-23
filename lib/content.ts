import type {
  Article,
  Course,
  DashboardSummary,
  PortfolioChallengeRecord,
  TestDefinition
} from '@/types'

export const articleCategories = [
  'Basic Excel',
  'Formula',
  'Dashboard',
  'Tips & Trick',
  'Shortcut'
] as const

export const articles: Article[] = [
  {
    slug: 'mulai-belajar-excel-dari-nol',
    title: 'Mulai Belajar Excel dari Nol: Peta Jalan 30 Hari',
    excerpt:
      'Urutan belajar Excel yang praktis untuk pemula, dari mengenal workbook sampai membuat laporan sederhana.',
    category: 'Basic Excel',
    tags: ['pemula', 'roadmap', 'worksheet'],
    thumbnailUrl:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
    readMinutes: 6,
    publishedAt: '2026-05-21',
    content: [
      'Belajar Excel paling efektif dimulai dari kebiasaan kerja nyata: merapikan data, menghitung angka, lalu menyajikan ringkasan.',
      'Pada minggu pertama, fokus pada workbook, worksheet, format cell, freeze panes, sort, filter, dan format angka.',
      'Minggu kedua masuk ke rumus dasar seperti SUM, AVERAGE, COUNT, MIN, MAX, IF, dan fungsi teks sederhana.',
      'Minggu ketiga gunakan lookup dan tabel ringkasan. Setelah itu, tutup dengan dashboard kecil yang bisa masuk portofolio.'
    ]
  },
  {
    slug: 'rumus-if-vlookup-untuk-admin',
    title: 'IF dan VLOOKUP untuk Pekerjaan Admin',
    excerpt:
      'Contoh kasus sederhana untuk menentukan status data dan mengambil informasi dari tabel referensi.',
    category: 'Formula',
    tags: ['IF', 'VLOOKUP', 'admin'],
    thumbnailUrl:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80',
    readMinutes: 8,
    publishedAt: '2026-05-20',
    content: [
      'IF membantu membuat keputusan otomatis berdasarkan kondisi tertentu, misalnya status Lulus atau Tidak Lulus.',
      'VLOOKUP dipakai ketika data utama membutuhkan informasi tambahan dari tabel referensi, seperti nama cabang berdasarkan kode.',
      'Kombinasi IF dan VLOOKUP sering muncul dalam pekerjaan admin, finance, HR, dan operasional karena datanya berbentuk daftar.'
    ]
  },
  {
    slug: 'dashboard-penjualan-sederhana',
    title: 'Membuat Dashboard Penjualan Sederhana',
    excerpt:
      'Langkah awal membuat ringkasan penjualan bulanan dengan tabel, chart, dan indikator utama.',
    category: 'Dashboard',
    tags: ['dashboard', 'chart', 'sales'],
    thumbnailUrl:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    readMinutes: 7,
    publishedAt: '2026-05-19',
    content: [
      'Dashboard yang baik menjawab pertanyaan bisnis, bukan sekadar menampilkan grafik.',
      'Untuk kasus penjualan, mulai dari omzet total, jumlah transaksi, produk terlaris, dan tren per bulan.',
      'Pastikan sumber data berbentuk tabel rapi agar Pivot Table dan chart mudah diperbarui.'
    ]
  },
  {
    slug: 'shortcut-excel-yang-sering-dipakai',
    title: 'Shortcut Excel yang Sering Dipakai di Kantor',
    excerpt:
      'Daftar shortcut penting untuk mempercepat input, seleksi data, format cell, dan navigasi worksheet.',
    category: 'Shortcut',
    tags: ['shortcut', 'produktif', 'keyboard'],
    thumbnailUrl:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
    readMinutes: 5,
    publishedAt: '2026-05-18',
    content: [
      'Shortcut membantu pengguna mengurangi klik berulang dan bekerja lebih konsisten.',
      'Mulai dari Ctrl + Arrow untuk navigasi data, Ctrl + Shift + L untuk filter, dan Alt + = untuk AutoSum.',
      'Gunakan shortcut secara bertahap sampai menjadi kebiasaan kerja harian.'
    ]
  }
]

export const courses: Course[] = [
  {
    slug: 'excel-basic-siap-kerja',
    title: 'Excel Basic Siap Kerja',
    description:
      'Kuasai fondasi Excel, rumus dasar, format data, dan workflow laporan kantor.',
    level: 'basic',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    progressPercent: 35,
    chapters: [
      {
        title: 'BAB 1 - Pengenalan Excel',
        description: 'Workbook, worksheet, cell, range, dan format data.',
        lessons: [
          {
            id: 'lesson-1',
            title: 'Mengenal Workbook dan Worksheet',
            durationMinutes: 12,
            youtubeId: 'dQw4w9WgXcQ',
            description:
              'Pelajaran awal untuk memahami struktur file Excel dan cara bekerja dengan data tabel.',
            files: [{ title: 'File latihan workbook dasar', url: '#' }]
          },
          {
            id: 'lesson-2',
            title: 'Format Cell dan Tabel Rapi',
            durationMinutes: 15,
            youtubeId: 'dQw4w9WgXcQ',
            description:
              'Belajar format angka, tanggal, border, alignment, dan tabel agar data mudah dibaca.',
            files: [{ title: 'Template latihan format data', url: '#' }]
          }
        ]
      },
      {
        title: 'BAB 2 - Rumus Dasar',
        description: 'SUM, AVERAGE, COUNT, MIN, MAX, dan IF dasar.',
        lessons: [
          {
            id: 'lesson-3',
            title: 'SUM, AVERAGE, dan COUNT',
            durationMinutes: 18,
            youtubeId: 'dQw4w9WgXcQ',
            description:
              'Gunakan rumus agregasi yang paling sering dipakai untuk rekap pekerjaan harian.',
            files: [{ title: 'Dataset penjualan sederhana', url: '#' }]
          }
        ]
      }
    ]
  },
  {
    slug: 'excel-dashboard-praktis',
    title: 'Excel Dashboard Praktis',
    description:
      'Bangun dashboard laporan yang mudah dipahami menggunakan Pivot Table dan chart.',
    level: 'intermediate',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    progressPercent: 0,
    chapters: [
      {
        title: 'BAB 1 - Data Source',
        description: 'Menyiapkan tabel sumber untuk dashboard.',
        lessons: [
          {
            id: 'lesson-1',
            title: 'Membersihkan Data Penjualan',
            durationMinutes: 20,
            youtubeId: 'dQw4w9WgXcQ',
            description:
              'Rapikan data mentah agar siap dipakai untuk Pivot Table dan visualisasi.',
            files: [{ title: 'Data mentah penjualan', url: '#' }]
          }
        ]
      }
    ]
  }
]

export const testPreviews: TestDefinition[] = [
  {
    slug: 'test-rumus-dasar',
    title: 'Test Rumus Excel Dasar',
    level: 'basic',
    questionCount: 30,
    durationMinutes: 30,
    description:
      'Uji pemahaman rumus dasar, fungsi teks, lookup, logika, shortcut, dan ekstensi file Excel.',
    passingScore: 70,
    questions: [
      {
        id: 'q-basic-1',
        type: 'multiple_choice',
        prompt: 'Rumus untuk menjumlahkan data di Excel adalah...',
        skill: 'SUM',
        points: 1,
        options: [
          { value: 'a', label: '=PLUS()' },
          { value: 'b', label: '=SUM()' },
          { value: 'c', label: '=TOTAL()' },
          { value: 'd', label: '=COUNT()' }
        ],
        acceptedAnswers: ['b'],
        explanation: 'SUM digunakan untuk menjumlahkan data angka di Excel.'
      },
      {
        id: 'q-basic-2',
        type: 'multiple_choice',
        prompt: 'Rumus untuk mencari nilai rata-rata adalah...',
        skill: 'AVERAGE',
        points: 1,
        options: [
          { value: 'a', label: '=MEAN()' },
          { value: 'b', label: '=MID()' },
          { value: 'c', label: '=AVERAGE()' },
          { value: 'd', label: '=AVG()' }
        ],
        acceptedAnswers: ['c'],
        explanation: 'AVERAGE digunakan untuk menghitung nilai rata-rata.'
      },
      {
        id: 'q-basic-3',
        type: 'multiple_choice',
        prompt: 'Simbol yang digunakan untuk memulai rumus di Excel adalah...',
        skill: 'Formula Dasar',
        points: 1,
        options: [
          { value: 'a', label: '#' },
          { value: 'b', label: '%' },
          { value: 'c', label: '=' },
          { value: 'd', label: '&' }
        ],
        acceptedAnswers: ['c'],
        explanation: 'Rumus Excel dimulai dengan tanda sama dengan.'
      },
      {
        id: 'q-basic-4',
        type: 'multiple_choice',
        prompt: 'Rumus untuk mencari nilai tertinggi adalah...',
        skill: 'MAX',
        points: 1,
        options: [
          { value: 'a', label: '=HIGH()' },
          { value: 'b', label: '=TOP()' },
          { value: 'c', label: '=UP()' },
          { value: 'd', label: '=MAX()' }
        ],
        acceptedAnswers: ['d'],
        explanation: 'MAX digunakan untuk mencari nilai tertinggi.'
      },
      {
        id: 'q-basic-5',
        type: 'multiple_choice',
        prompt: 'Rumus untuk mencari nilai terendah adalah...',
        skill: 'MIN',
        points: 1,
        options: [
          { value: 'a', label: '=MIN()' },
          { value: 'b', label: '=LOW()' },
          { value: 'c', label: '=SMALL()' },
          { value: 'd', label: '=DOWN()' }
        ],
        acceptedAnswers: ['a'],
        explanation: 'MIN digunakan untuk mencari nilai terendah.'
      },
      {
        id: 'q-basic-6',
        type: 'multiple_choice',
        prompt: 'Fungsi COUNT digunakan untuk...',
        skill: 'COUNT',
        points: 1,
        options: [
          { value: 'a', label: 'Menghitung huruf' },
          { value: 'b', label: 'Menghitung jumlah sel berisi angka' },
          { value: 'c', label: 'Menghapus data' },
          { value: 'd', label: 'Menggabungkan data' }
        ],
        acceptedAnswers: ['b'],
        explanation: 'COUNT menghitung jumlah sel yang berisi angka.'
      },
      {
        id: 'q-basic-7',
        type: 'multiple_choice',
        prompt: 'Rumus untuk menggabungkan teks adalah...',
        skill: 'CONCATENATE',
        points: 1,
        options: [
          { value: 'a', label: '=JOIN()' },
          { value: 'b', label: '=TEXT()' },
          { value: 'c', label: '=CONCATENATE()' },
          { value: 'd', label: '=MERGE()' }
        ],
        acceptedAnswers: ['c'],
        explanation: 'CONCATENATE digunakan untuk menggabungkan teks.'
      },
      {
        id: 'q-basic-8',
        type: 'multiple_choice',
        prompt: 'Jika ingin mengetahui jumlah data berdasarkan syarat tertentu menggunakan...',
        skill: 'COUNTIF',
        points: 1,
        options: [
          { value: 'a', label: '=SUM()' },
          { value: 'b', label: '=COUNTIF()' },
          { value: 'c', label: '=IF()' },
          { value: 'd', label: '=MATCH()' }
        ],
        acceptedAnswers: ['b'],
        explanation: 'COUNTIF menghitung jumlah data yang memenuhi syarat tertentu.'
      },
      {
        id: 'q-basic-9',
        type: 'multiple_choice',
        prompt: 'Rumus IF digunakan untuk...',
        skill: 'IF',
        points: 1,
        options: [
          { value: 'a', label: 'Menjumlahkan data' },
          { value: 'b', label: 'Membuat logika kondisi' },
          { value: 'c', label: 'Menghapus data' },
          { value: 'd', label: 'Mengurutkan data' }
        ],
        acceptedAnswers: ['b'],
        explanation: 'IF digunakan untuk membuat logika kondisi benar atau salah.'
      },
      {
        id: 'q-basic-10',
        type: 'multiple_choice',
        prompt: 'Rumus yang benar untuk logika IF adalah...',
        skill: 'IF',
        points: 1,
        options: [
          { value: 'a', label: '=IF(A1>70,"Lulus","Tidak")' },
          { value: 'b', label: '=IF(A1>70:Lulus:Tidak)' },
          { value: 'c', label: '=IF(A1>70=Lulus,Tidak)' },
          { value: 'd', label: '=IF(A1>70)(Lulus)(Tidak)' }
        ],
        acceptedAnswers: ['a'],
        explanation: 'Sintaks IF yang benar berisi kondisi, nilai jika benar, dan nilai jika salah.'
      },
      {
        id: 'q-basic-11',
        type: 'multiple_choice',
        prompt: 'Fungsi VLOOKUP digunakan untuk...',
        skill: 'VLOOKUP',
        points: 1,
        options: [
          { value: 'a', label: 'Menghapus tabel' },
          { value: 'b', label: 'Mencari data secara vertikal' },
          { value: 'c', label: 'Membuat grafik' },
          { value: 'd', label: 'Mengubah warna sel' }
        ],
        acceptedAnswers: ['b'],
        explanation: 'VLOOKUP mencari data secara vertikal berdasarkan kolom pertama tabel referensi.'
      },
      {
        id: 'q-basic-12',
        type: 'multiple_choice',
        prompt: 'Fungsi HLOOKUP digunakan untuk...',
        skill: 'HLOOKUP',
        points: 1,
        options: [
          { value: 'a', label: 'Mencari data horizontal' },
          { value: 'b', label: 'Menghitung angka' },
          { value: 'c', label: 'Membuat tabel' },
          { value: 'd', label: 'Menghapus kolom' }
        ],
        acceptedAnswers: ['a'],
        explanation: 'HLOOKUP mencari data secara horizontal pada baris tabel referensi.'
      },
      {
        id: 'q-basic-13',
        type: 'multiple_choice',
        prompt: 'Rumus untuk menghitung jumlah sel kosong adalah...',
        skill: 'COUNTBLANK',
        points: 1,
        options: [
          { value: 'a', label: '=COUNTBLANK()' },
          { value: 'b', label: '=EMPTY()' },
          { value: 'c', label: '=BLANK()' },
          { value: 'd', label: '=NULL()' }
        ],
        acceptedAnswers: ['a'],
        explanation: 'COUNTBLANK menghitung jumlah sel kosong dalam range.'
      },
      {
        id: 'q-basic-14',
        type: 'multiple_choice',
        prompt: 'Shortcut untuk menyimpan file Excel adalah...',
        skill: 'Shortcut',
        points: 1,
        options: [
          { value: 'a', label: 'Ctrl + A' },
          { value: 'b', label: 'Ctrl + P' },
          { value: 'c', label: 'Ctrl + S' },
          { value: 'd', label: 'Ctrl + Z' }
        ],
        acceptedAnswers: ['c'],
        explanation: 'Ctrl + S digunakan untuk menyimpan file.'
      },
      {
        id: 'q-basic-15',
        type: 'multiple_choice',
        prompt: 'Shortcut untuk copy data adalah...',
        skill: 'Shortcut',
        points: 1,
        options: [
          { value: 'a', label: 'Ctrl + C' },
          { value: 'b', label: 'Ctrl + X' },
          { value: 'c', label: 'Ctrl + V' },
          { value: 'd', label: 'Ctrl + D' }
        ],
        acceptedAnswers: ['a'],
        explanation: 'Ctrl + C digunakan untuk menyalin data.'
      },
      {
        id: 'q-basic-16',
        type: 'multiple_choice',
        prompt: 'Shortcut untuk paste data adalah...',
        skill: 'Shortcut',
        points: 1,
        options: [
          { value: 'a', label: 'Ctrl + C' },
          { value: 'b', label: 'Ctrl + P' },
          { value: 'c', label: 'Ctrl + V' },
          { value: 'd', label: 'Ctrl + X' }
        ],
        acceptedAnswers: ['c'],
        explanation: 'Ctrl + V digunakan untuk menempelkan data.'
      },
      {
        id: 'q-basic-17',
        type: 'multiple_choice',
        prompt: 'Rumus LEFT digunakan untuk...',
        skill: 'LEFT',
        points: 1,
        options: [
          { value: 'a', label: 'Mengambil teks dari kiri' },
          { value: 'b', label: 'Mengambil angka' },
          { value: 'c', label: 'Menghapus data' },
          { value: 'd', label: 'Menjumlahkan data' }
        ],
        acceptedAnswers: ['a'],
        explanation: 'LEFT mengambil sejumlah karakter dari sisi kiri teks.'
      },
      {
        id: 'q-basic-18',
        type: 'multiple_choice',
        prompt: 'Rumus RIGHT digunakan untuk...',
        skill: 'RIGHT',
        points: 1,
        options: [
          { value: 'a', label: 'Mengambil teks dari kanan' },
          { value: 'b', label: 'Menghapus teks' },
          { value: 'c', label: 'Mengubah warna' },
          { value: 'd', label: 'Mengurutkan data' }
        ],
        acceptedAnswers: ['a'],
        explanation: 'RIGHT mengambil sejumlah karakter dari sisi kanan teks.'
      },
      {
        id: 'q-basic-19',
        type: 'multiple_choice',
        prompt: 'Fungsi MID digunakan untuk...',
        skill: 'MID',
        points: 1,
        options: [
          { value: 'a', label: 'Mengambil teks tengah' },
          { value: 'b', label: 'Menghapus sel' },
          { value: 'c', label: 'Menggabungkan sel' },
          { value: 'd', label: 'Mengurutkan angka' }
        ],
        acceptedAnswers: ['a'],
        explanation: 'MID mengambil karakter dari bagian tengah teks berdasarkan posisi awal dan jumlah karakter.'
      },
      {
        id: 'q-basic-20',
        type: 'multiple_choice',
        prompt: 'Rumus TODAY() digunakan untuk...',
        skill: 'TODAY',
        points: 1,
        options: [
          { value: 'a', label: 'Menampilkan jam' },
          { value: 'b', label: 'Menampilkan tanggal hari ini' },
          { value: 'c', label: 'Menghitung umur' },
          { value: 'd', label: 'Membuat kalender' }
        ],
        acceptedAnswers: ['b'],
        explanation: 'TODAY menampilkan tanggal hari ini.'
      },
      {
        id: 'q-basic-21',
        type: 'multiple_choice',
        prompt: 'Fungsi NOW() digunakan untuk...',
        skill: 'NOW',
        points: 1,
        options: [
          { value: 'a', label: 'Menampilkan tanggal dan waktu saat ini' },
          { value: 'b', label: 'Menampilkan angka' },
          { value: 'c', label: 'Menghapus jam' },
          { value: 'd', label: 'Membuat tabel' }
        ],
        acceptedAnswers: ['a'],
        explanation: 'NOW menampilkan tanggal dan waktu saat ini.'
      },
      {
        id: 'q-basic-22',
        type: 'multiple_choice',
        prompt: 'Rumus untuk menghitung jumlah berdasarkan syarat adalah...',
        skill: 'SUMIF',
        points: 1,
        options: [
          { value: 'a', label: '=SUMIF()' },
          { value: 'b', label: '=TOTALIF()' },
          { value: 'c', label: '=COUNTIF()' },
          { value: 'd', label: '=IFSUM()' }
        ],
        acceptedAnswers: ['a'],
        explanation: 'SUMIF menjumlahkan data yang memenuhi syarat tertentu.'
      },
      {
        id: 'q-basic-23',
        type: 'multiple_choice',
        prompt: 'Rumus LEN digunakan untuk...',
        skill: 'LEN',
        points: 1,
        options: [
          { value: 'a', label: 'Menghitung jumlah karakter' },
          { value: 'b', label: 'Menghapus karakter' },
          { value: 'c', label: 'Menggabungkan karakter' },
          { value: 'd', label: 'Membuat karakter' }
        ],
        acceptedAnswers: ['a'],
        explanation: 'LEN menghitung jumlah karakter dalam teks.'
      },
      {
        id: 'q-basic-24',
        type: 'multiple_choice',
        prompt: 'Fungsi UPPER digunakan untuk...',
        skill: 'UPPER',
        points: 1,
        options: [
          { value: 'a', label: 'Mengubah huruf menjadi besar' },
          { value: 'b', label: 'Menghapus huruf' },
          { value: 'c', label: 'Mengubah angka' },
          { value: 'd', label: 'Menebalkan huruf' }
        ],
        acceptedAnswers: ['a'],
        explanation: 'UPPER mengubah teks menjadi huruf besar.'
      },
      {
        id: 'q-basic-25',
        type: 'multiple_choice',
        prompt: 'Fungsi LOWER digunakan untuk...',
        skill: 'LOWER',
        points: 1,
        options: [
          { value: 'a', label: 'Mengubah huruf menjadi kecil' },
          { value: 'b', label: 'Membuat huruf besar' },
          { value: 'c', label: 'Menghapus huruf' },
          { value: 'd', label: 'Menjumlahkan huruf' }
        ],
        acceptedAnswers: ['a'],
        explanation: 'LOWER mengubah teks menjadi huruf kecil.'
      },
      {
        id: 'q-basic-26',
        type: 'multiple_choice',
        prompt: 'Rumus untuk membulatkan angka adalah...',
        skill: 'ROUND',
        points: 1,
        options: [
          { value: 'a', label: '=ROUND()' },
          { value: 'b', label: '=BULAT()' },
          { value: 'c', label: '=AVG()' },
          { value: 'd', label: '=MAX()' }
        ],
        acceptedAnswers: ['a'],
        explanation: 'ROUND digunakan untuk membulatkan angka.'
      },
      {
        id: 'q-basic-27',
        type: 'multiple_choice',
        prompt: 'Fungsi TRIM digunakan untuk...',
        skill: 'TRIM',
        points: 1,
        options: [
          { value: 'a', label: 'Menghapus spasi berlebih' },
          { value: 'b', label: 'Menghapus angka' },
          { value: 'c', label: 'Menambahkan spasi' },
          { value: 'd', label: 'Membuat tabel' }
        ],
        acceptedAnswers: ['a'],
        explanation: 'TRIM menghapus spasi berlebih pada teks.'
      },
      {
        id: 'q-basic-28',
        type: 'multiple_choice',
        prompt: 'Fungsi AND digunakan untuk...',
        skill: 'AND',
        points: 1,
        options: [
          { value: 'a', label: 'Menggabungkan kondisi logika' },
          { value: 'b', label: 'Menghapus data' },
          { value: 'c', label: 'Membuat grafik' },
          { value: 'd', label: 'Mengurutkan angka' }
        ],
        acceptedAnswers: ['a'],
        explanation: 'AND menguji beberapa kondisi dan bernilai benar jika semua kondisi benar.'
      },
      {
        id: 'q-basic-29',
        type: 'multiple_choice',
        prompt: 'Fungsi OR digunakan untuk...',
        skill: 'OR',
        points: 1,
        options: [
          { value: 'a', label: 'Menjumlahkan angka' },
          { value: 'b', label: 'Logika salah satu kondisi benar' },
          { value: 'c', label: 'Menghapus sel' },
          { value: 'd', label: 'Mengubah warna tabel' }
        ],
        acceptedAnswers: ['b'],
        explanation: 'OR bernilai benar jika minimal salah satu kondisi benar.'
      },
      {
        id: 'q-basic-30',
        type: 'multiple_choice',
        prompt: 'Ekstensi file Microsoft Excel modern adalah...',
        skill: 'File Excel',
        points: 1,
        options: [
          { value: 'a', label: '.docx' },
          { value: 'b', label: '.pptx' },
          { value: 'c', label: '.xlsx' },
          { value: 'd', label: '.txt' }
        ],
        acceptedAnswers: ['c'],
        explanation: '.xlsx adalah ekstensi file Microsoft Excel modern.'
      }
    ],
    premiumResources: [
      {
        title: 'Kunci jawaban lengkap rumus dasar',
        description: 'Pembahasan tiap soal dan alasan jawaban benar.',
        type: 'answer_key',
        isLocked: true
      },
      {
        title: 'Video tutorial penyelesaian test basic',
        description: 'Walkthrough pengerjaan dari awal sampai submit.',
        type: 'video_tutorial',
        isLocked: true
      }
    ]
  },
  {
    slug: 'test-vlookup-if',
    title: 'Test IF dan VLOOKUP',
    level: 'intermediate',
    questionCount: 5,
    durationMinutes: 30,
    description: 'Latihan kasus lookup data dan logika status pekerjaan kantor.',
    passingScore: 75,
    questions: [
      {
        id: 'q-lookup-1',
        type: 'short_answer',
        prompt: 'Tulis rumus VLOOKUP untuk mencari kode di A2 pada tabel F2:H10 dan mengambil kolom ke-3, exact match.',
        skill: 'VLOOKUP',
        points: 20,
        acceptedAnswers: ['=vlookup(a2,f2:h10,3,false)', '=vlookup(a2;f2:h10;3;false)', '=vlookup(a2,f2:h10,3,0)'],
        explanation: 'Exact match memakai FALSE atau 0 agar kode yang dicari harus sama.'
      },
      {
        id: 'q-lookup-2',
        type: 'multiple_choice',
        prompt: 'Argumen FALSE pada VLOOKUP berarti...',
        skill: 'VLOOKUP',
        points: 20,
        options: [
          { value: 'a', label: 'Mencari data perkiraan' },
          { value: 'b', label: 'Mencari data yang sama persis' },
          { value: 'c', label: 'Mengurutkan tabel otomatis' },
          { value: 'd', label: 'Menghapus data duplikat' }
        ],
        acceptedAnswers: ['b'],
        explanation: 'FALSE memastikan pencarian exact match.'
      },
      {
        id: 'q-lookup-3',
        type: 'short_answer',
        prompt: 'Tulis rumus IF untuk memberi label "Bonus" jika penjualan D2 lebih dari 10000000, selain itu "Normal".',
        skill: 'IF',
        points: 20,
        acceptedAnswers: [
          '=if(d2>10000000,"bonus","normal")',
          '=if(d2>10000000;"bonus";"normal")'
        ],
        explanation: 'IF dipakai untuk klasifikasi berdasarkan angka penjualan.'
      },
      {
        id: 'q-lookup-4',
        type: 'multiple_choice',
        prompt: 'Kombinasi IF dan VLOOKUP paling tepat dipakai untuk...',
        skill: 'Analisis Data',
        points: 20,
        options: [
          { value: 'a', label: 'Mengambil data referensi lalu menentukan status' },
          { value: 'b', label: 'Membuat grafik 3D' },
          { value: 'c', label: 'Mengunci file dengan password' },
          { value: 'd', label: 'Mengirim email massal' }
        ],
        acceptedAnswers: ['a'],
        explanation: 'Lookup mengambil data referensi, IF memberi keputusan berdasarkan kondisi.'
      },
      {
        id: 'q-lookup-5',
        type: 'short_answer',
        prompt: 'Tulis nama fitur Excel untuk merangkum data besar berdasarkan kategori tanpa rumus manual.',
        skill: 'Pivot Table',
        points: 20,
        acceptedAnswers: ['pivot table', 'pivottable'],
        explanation: 'Pivot Table membantu membuat ringkasan data berdasarkan kategori.'
      }
    ],
    premiumResources: [
      {
        title: 'Kunci jawaban IF dan VLOOKUP',
        description: 'Pembahasan formula dan variasi delimiter koma/titik koma.',
        type: 'answer_key',
        isLocked: true
      },
      {
        title: 'Video tutorial lookup data kantor',
        description: 'Simulasi kasus admin dengan tabel referensi.',
        type: 'video_tutorial',
        isLocked: true
      }
    ]
  }
]

export const portfolioChallenges: PortfolioChallengeRecord[] = [
  {
    title: 'Dashboard Penjualan Bulanan',
    status: 'Berjalan',
    skills: ['Pivot Table', 'Chart', 'Data Cleaning']
  },
  {
    title: 'Rekap Absensi Karyawan',
    status: 'Selesai',
    skills: ['COUNTIF', 'Conditional Formatting']
  }
]

export const dashboardSummary: DashboardSummary = {
  name: 'Pelajar BisaExcel',
  email: 'pelajar@bisaexcel.com',
  avatarUrl: null,
  learningProgress: 42,
  lastWatchedLesson: 'SUM, AVERAGE, dan COUNT',
  completedTests: 2,
  activeChallenges: 1,
  certificates: 0
}

export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug)
}

export function getRelatedArticles(article: Article) {
  return articles
    .filter(
      (item) =>
        item.slug !== article.slug &&
        (item.category === article.category ||
          item.tags.some((tag) => article.tags.includes(tag)))
    )
    .slice(0, 3)
}

export function getCourseBySlug(slug: string) {
  return courses.find((course) => course.slug === slug)
}

export function getTestBySlug(slug: string) {
  return testPreviews.find((test) => test.slug === slug)
}

export function getLesson(courseSlug: string, lessonId: string) {
  const course = getCourseBySlug(courseSlug)
  const lessons = course?.chapters.flatMap((chapter) => chapter.lessons) ?? []
  const lessonIndex = lessons.findIndex((lesson) => lesson.id === lessonId)

  return {
    course,
    lesson: lessons[lessonIndex],
    nextLesson: lessons[lessonIndex + 1] ?? null
  }
}
