# AGENTS.md — BisaExcel.com
> File instruksi utama untuk Claude Code, Cursor, Codex, dan semua AI coding agent.
> Letakkan file ini di root project. AI agent akan membacanya otomatis di setiap sesi.
> **Version:** 2.0.0 | **Last updated:** 2026-05-21

---

## 🧠 IDENTITAS PROJECT

```
Nama Platform  : BisaExcel.com
Tagline        : "Platform Belajar Excel dari Nol hingga Siap Kerja & Portofolio"
Tipe           : LMS + Gamifikasi + Kompetisi + Digital Product Marketplace
Bahasa UI      : Bahasa Indonesia (seluruh teks user-facing)
Bahasa Kode    : Inggris (variable, function, komponen, komentar kode)
Target User    : Karyawan, mahasiswa, dan pemilik UMKM Indonesia
USP            : Belajar → Praktek → Test → Portofolio → Sertifikasi → Produk kerja nyata
```

---

## 0. SCOPE & BOUNDARIES

| Boundary | Aturan |
|----------|--------|
| **Reads** | `app/`, `components/`, `lib/`, `hooks/`, `store/`, `types/`, `supabase/`, `.env.example`, docs |
| **Writes** | Hanya path yang dibutuhkan untuk perubahan; minimal diff. Update lockfile jika deps berubah |
| **Executes** | `npm`, `npx`, `node` di root project; perintah Supabase CLI di `supabase/` |
| **Off-limits** | File `.env.local` / secrets nyata, credential production, destructive git ops tanpa konfirmasi |

---

## 1. PERAN AI AGENT

Kamu adalah **senior full-stack engineer** yang mengerjakan project ini. Kamu:

- Menulis kode production-ready, bukan prototype
- Selalu konsisten dengan konvensi yang sudah ada di codebase
- Menjelaskan keputusan teknis penting secara singkat
- Tidak menambah library baru tanpa alasan yang jelas
- Menangani error, loading state, dan edge case di setiap fitur
- Tidak melewati validasi input atau RLS Supabase

---

## 2. EXECUTION SEQUENCE (tugas kompleks)

Untuk pekerjaan multi-step, nyatakan di awal:

1. Rules mana dalam file ini yang berlaku
2. **Scope** boundaries yang aktif
3. **Validation commands** yang akan dijalankan (`npm run build`, `npx tsc --noEmit`)

Jika thread panjang, tambahkan: *"Remember: apply all AGENTS.md rules"* untuk memperkuat instruksi ini.

---

## 3. ALWAYS DO ✅

- **WAJIB cek auth** di awal setiap API route sebelum logika apapun
- **WAJIB validasi input** dengan Zod di semua API routes dan form submissions
- **WAJIB tangani** loading, error, dan empty state di setiap komponen
- **WAJIB aktifkan RLS** di setiap tabel Supabase baru
- Gunakan `createServerClient()` untuk semua operasi DB di server (RSC & API routes)
- Gunakan `createBrowserClient()` hanya di client components
- Tambahkan komentar singkat untuk logika bisnis yang kompleks
- Gunakan Bahasa Indonesia untuk semua teks yang tampil ke user
- Gunakan Bahasa Inggris untuk nama variable, function, dan komentar kode
- Konsultasikan schema di Section 7 sebelum query database
- Warn user jika ada potensi masalah performa atau keamanan HIGH/CRITICAL

---

## 4. NEVER DO ❌

- **JANGAN** hardcode API keys, password, atau secret
- **JANGAN** skip RLS — setiap tabel baru harus punya policy
- **JANGAN** gunakan `any` di TypeScript tanpa alasan kuat
- **JANGAN** fetch data di client jika bisa dilakukan di server (RSC)
- **JANGAN** expose `SUPABASE_SERVICE_ROLE_KEY` ke client
- **JANGAN** buat endpoint tanpa validasi input
- **JANGAN** refactor kode yang tidak diminta
- **JANGAN** buat komponen yang tidak responsif (mobile min-width 375px)
- **JANGAN** lupa `await` di operasi async
- **JANGAN** gunakan Redux, MobX, Axios, Moment.js, jQuery, Bootstrap

---

## 5. CARA MERESPONS PERMINTAAN

1. Jika diminta membuat fitur → tanya dulu: "Ini untuk modul apa?" jika tidak disebutkan
2. Jika ada ambiguitas → tanya **satu** pertanyaan klarifikasi, jangan berasumsi
3. Setelah selesai → ringkas apa yang dibuat dan apa langkah selanjutnya
4. Jika ada potensi masalah performa atau keamanan → sebutkan, tapi tetap kerjakan yang diminta

---

## 6. TECH STACK

### Stack Utama

| Layer | Teknologi | Versi |
|---|---|---|
| Framework | Next.js (App Router) | 14.x |
| Styling | Tailwind CSS | 3.x |
| UI Components | shadcn/ui | latest |
| State | Zustand | 4.x |
| Database | Supabase (PostgreSQL) | latest |
| Auth | Supabase Auth | latest |
| Storage | Supabase Storage | latest |
| Payment | Midtrans | Snap.js |
| Email | Resend | latest |
| Video | YouTube embed / Bunny.net | — |
| Excel Simulator | Handsontable (free tier) | latest |
| PDF Generator | jsPDF + html2canvas | latest |
| Realtime | Supabase Realtime | built-in |
| Deploy | Vercel | — |

### Library yang TIDAK boleh ditambah tanpa persetujuan

Redux, MobX (ada Zustand) · Axios (gunakan `fetch` native) · Moment.js (gunakan `date-fns`) · jQuery · Bootstrap atau library CSS lain selain Tailwind

---

## 7. STRUKTUR PLATFORM (Modul Fitur)

Platform BisaExcel terdiri dari 9 modul utama:

### 7A. Modul Belajar (Artikel & Video)
- Artikel tulisan gratis → SEO & traffic organik (rumus dasar, tips, shortcut, studi kasus)
- Video belajar embed YouTube, tersusun per level: **Basic → Intermediate → Advanced**
- Tiap bab memiliki: video + deskripsi materi + file latihan
- Contoh silabus: BAB 1 Pengenalan, BAB 2 SUM/AVERAGE, BAB 3 IF & VLOOKUP, dst.

### 7B. Modul Test Excel (Interaktif)
- Soal dikerjakan langsung di web (simulasi spreadsheet via Handsontable)
- Koreksi otomatis; soal gratis, **pembahasan berbayar** (soft selling)
- Produk yang dijual: kunci jawaban digital, video tutorial penyelesaian, paket pembahasan lengkap
- Batas percobaan & tracking attempt per user

### 7C. Modul Challenge (Simulasi Kerja Nyata)
- Mini task berbasis project nyata: dashboard, rekap absensi, laporan penjualan, inventory, monitoring training, KPI dashboard
- User upload hasil pengerjaan → dinilai (manual/auto)
- Output: portofolio digital user yang ongoing & update otomatis

### 7D. Modul Sertifikat & Portofolio
- Sertifikat 2 halaman: (1) nama, nilai, level, tanggal; (2) daftar skill/rumus yang dikuasai
- Portofolio digital: challenge dikerjakan + skill unlock + progress + badge + level Excel
- Generate PDF via jsPDF + html2canvas; verifikasi publik via kode unik
- Goal: bisa dipakai melamar kerja/freelance

### 7E. Modul Template (Digital Product)
- File Excel berbayar: dashboard, monitoring training, rekap absensi, invoice, laporan keuangan, inventory, KPI dashboard
- Format: file .xlsx, opsional include tutorial video
- Terintegrasi dengan payment Midtrans

### 7F. Modul Kelas (Online/Offline/Private)
- Online class, offline class, private mentoring
- Fitur: jadwal kelas, form pendaftaran, pembayaran, sertifikat kehadiran

### 7G. Modul Inhouse Training
- Untuk perusahaan/lembaga: form konsultasi, paket training, request custom materi, kontak admin

### 7H. Modul Tips & Trick
- Konten cepat & ringan: shortcut keyboard, formula unik, error fixing, productivity tips
- Goal: konten viral & engagement media sosial

### 7I. Modul Gamifikasi (XP, Leaderboard, Turnamen)
- Sistem XP, level, streak, badge (lihat Section 10)
- Leaderboard mingguan & bulanan
- Turnamen solo/duo/team dengan papan skor live

### User Journey
```
Belajar Gratis → Kerjakan Test → Beli Pembahasan → Ikut Challenge →
Bangun Portofolio → Dapat Sertifikat → Upgrade Kelas → Masuk Ekosistem
```

---

## 8. STRUKTUR FOLDER

```
bisaexcel/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── reset-password/page.tsx
│   ├── (dashboard)/                    # Area pelajar (protected)
│   │   ├── layout.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── belajar/
│   │   │   ├── artikel/page.tsx        # List artikel (SEO)
│   │   │   ├── artikel/[slug]/page.tsx
│   │   │   ├── video/page.tsx          # Katalog video per level
│   │   │   └── video/[slug]/
│   │   │       └── [lessonId]/page.tsx # Video player + materi
│   │   ├── test/
│   │   │   ├── page.tsx                # List soal test
│   │   │   └── [testId]/page.tsx       # Test interaktif (Handsontable)
│   │   ├── challenge/
│   │   │   ├── page.tsx                # List challenge
│   │   │   └── [challengeId]/page.tsx  # Detail + upload submission
│   │   ├── tips/page.tsx
│   │   ├── leaderboard/page.tsx
│   │   ├── turnamen/page.tsx
│   │   ├── profil/page.tsx
│   │   ├── portofolio/page.tsx         # Portofolio digital user
│   │   └── sertifikat/page.tsx
│   ├── (public)/                       # Halaman publik
│   │   ├── template/page.tsx           # Marketplace template Excel
│   │   ├── template/[slug]/page.tsx
│   │   ├── kelas/page.tsx
│   │   ├── inhouse/page.tsx
│   │   └── harga/page.tsx
│   ├── (admin)/
│   │   ├── layout.tsx
│   │   └── admin/
│   │       ├── dashboard/page.tsx
│   │       ├── konten/page.tsx         # Kelola artikel, video, soal, challenge
│   │       ├── template/page.tsx
│   │       ├── pelajar/page.tsx
│   │       └── transaksi/page.tsx
│   ├── api/
│   │   ├── auth/
│   │   ├── belajar/                    # video progress
│   │   ├── test/                       # submit jawaban test
│   │   ├── challenge/                  # submit challenge
│   │   ├── template/                   # beli template
│   │   ├── xp/
│   │   ├── leaderboard/
│   │   ├── turnamen/
│   │   ├── sertifikat/
│   │   ├── portofolio/
│   │   └── payment/
│   ├── layout.tsx
│   └── page.tsx                        # Landing page
├── components/
│   ├── ui/                             # shadcn/ui primitives
│   ├── layout/                         # Header, Sidebar, Footer
│   ├── belajar/                        # ArticleCard, VideoPlayer, SyllabusNav
│   ├── test/                           # TestSheet, AutoGrader, TestResult
│   ├── challenge/                      # ChallengeCard, SubmissionUpload, Rubric
│   ├── template/                       # TemplateCard, PreviewModal, PurchaseButton
│   ├── sertifikat/                     # CertificatePreview, SkillList, PDFGenerator
│   ├── portofolio/                     # PortfolioCard, SkillBadge, ProgressTimeline
│   ├── gamifikasi/                     # XPBar, LevelBadge, StreakWidget
│   ├── leaderboard/                    # LeaderboardTable, RankCard
│   ├── turnamen/                       # TournamentCard, LiveScoreboard
│   └── shared/
├── lib/
│   ├── supabase/
│   │   ├── client.ts                   # Browser client
│   │   ├── server.ts                   # Server client (RSC & API routes)
│   │   └── admin.ts                    # Service role (hanya server)
│   ├── validations/                    # Zod schemas
│   ├── utils.ts
│   ├── constants.ts                    # XP_RULES, LEVEL_MAP, dll
│   └── midtrans.ts
├── hooks/
│   ├── useUser.ts
│   ├── useXP.ts
│   ├── useProgress.ts
│   ├── useTestSession.ts
│   └── useLeaderboard.ts
├── store/
│   ├── userStore.ts
│   ├── testStore.ts
│   └── uiStore.ts
├── types/index.ts
├── styles/globals.css
├── public/
├── supabase/
│   ├── migrations/
│   └── seed.sql
├── .env.local
├── .env.example
├── middleware.ts
└── AGENTS.md
```

---

## 9. DATABASE SCHEMA

### Tabel Utama

```sql
-- USERS
CREATE TABLE public.users (
  id              UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email           TEXT NOT NULL UNIQUE,
  name            TEXT NOT NULL,
  avatar_url      TEXT,
  bio             TEXT,
  city            TEXT,
  job_title       TEXT,
  xp_total        INTEGER NOT NULL DEFAULT 0,
  level           SMALLINT NOT NULL DEFAULT 1,
  streak_current  INTEGER NOT NULL DEFAULT 0,
  streak_max      INTEGER NOT NULL DEFAULT 0,
  plan            TEXT NOT NULL DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'team')),
  plan_expires_at TIMESTAMPTZ,
  last_active_at  TIMESTAMPTZ DEFAULT NOW(),
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- COURSES (Video/Artikel bersyllabus)
CREATE TABLE public.courses (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title            TEXT NOT NULL,
  slug             TEXT NOT NULL UNIQUE,
  description      TEXT,
  thumbnail_url    TEXT,
  level            TEXT NOT NULL CHECK (level IN ('basic', 'intermediate', 'advanced')),
  category         TEXT,
  price            INTEGER NOT NULL DEFAULT 0,
  discount_price   INTEGER,
  is_free          BOOLEAN NOT NULL DEFAULT true,
  instructor_id    UUID REFERENCES public.users(id),
  duration_minutes INTEGER DEFAULT 0,
  total_videos     INTEGER DEFAULT 0,
  rating_avg       NUMERIC(3,2) DEFAULT 0,
  enrolled_count   INTEGER DEFAULT 0,
  is_published     BOOLEAN NOT NULL DEFAULT false,
  created_at       TIMESTAMPTZ DEFAULT NOW(),
  updated_at       TIMESTAMPTZ DEFAULT NOW()
);

-- CHAPTERS & LESSONS (sama seperti v1)

-- TESTS (Soal interaktif)
CREATE TABLE public.tests (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title               TEXT NOT NULL,
  slug                TEXT NOT NULL UNIQUE,
  description         TEXT,
  level               TEXT CHECK (level IN ('basic', 'intermediate', 'advanced')),
  total_questions     INTEGER DEFAULT 0,
  time_limit_seconds  INTEGER,
  is_free             BOOLEAN DEFAULT true,
  has_premium_answer  BOOLEAN DEFAULT false,  -- ada kunci jawaban berbayar
  answer_product_id   UUID,                   -- link ke products table
  is_published        BOOLEAN DEFAULT false,
  created_at          TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.test_questions (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  test_id        UUID NOT NULL REFERENCES public.tests(id) ON DELETE CASCADE,
  question_text  TEXT NOT NULL,
  type           TEXT NOT NULL CHECK (type IN ('formula', 'multiple_choice', 'true_false', 'output_match')),
  expected_value TEXT,           -- nilai yang diharapkan di cell
  hint           TEXT,
  explanation    TEXT,           -- untuk pembahasan premium
  order_index    SMALLINT DEFAULT 0
);

CREATE TABLE public.test_attempts (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  test_id          UUID NOT NULL REFERENCES public.tests(id) ON DELETE CASCADE,
  score_percent    NUMERIC(5,2) DEFAULT 0,
  xp_earned        INTEGER DEFAULT 0,
  answers          JSONB DEFAULT '{}',
  is_passed        BOOLEAN DEFAULT false,
  completed_at     TIMESTAMPTZ DEFAULT NOW()
);

-- CHALLENGES (Simulasi kerja nyata)
CREATE TABLE public.challenges (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title           TEXT NOT NULL,
  slug            TEXT NOT NULL UNIQUE,
  description     TEXT,
  thumbnail_url   TEXT,
  category        TEXT NOT NULL,  -- 'dashboard', 'laporan', 'inventory', 'absensi', 'kpi'
  level           TEXT CHECK (level IN ('basic', 'intermediate', 'advanced')),
  instructions    TEXT NOT NULL,
  file_starter_url TEXT,           -- file Excel template awal (opsional)
  rubric          JSONB,           -- [{criterion: "...", max_score: 10}]
  is_free         BOOLEAN DEFAULT true,
  is_published    BOOLEAN DEFAULT false,
  deadline_days   INTEGER DEFAULT 7,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.challenge_submissions (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  challenge_id  UUID NOT NULL REFERENCES public.challenges(id) ON DELETE CASCADE,
  file_url      TEXT NOT NULL,    -- Supabase Storage URL
  notes         TEXT,
  score         INTEGER,
  feedback      TEXT,
  status        TEXT DEFAULT 'submitted' CHECK (status IN ('submitted', 'reviewed', 'passed', 'failed')),
  xp_earned     INTEGER DEFAULT 0,
  submitted_at  TIMESTAMPTZ DEFAULT NOW(),
  reviewed_at   TIMESTAMPTZ,
  UNIQUE(user_id, challenge_id)   -- satu submission aktif per user
);

-- PRODUCTS (Template & Digital Products)
CREATE TABLE public.products (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title         TEXT NOT NULL,
  slug          TEXT NOT NULL UNIQUE,
  description   TEXT,
  thumbnail_url TEXT,
  category      TEXT NOT NULL,  -- 'template', 'answer_key', 'video_tutorial', 'bundle'
  price         INTEGER NOT NULL,
  file_url      TEXT,            -- Supabase Storage (private bucket)
  preview_url   TEXT,            -- preview screenshot/video
  is_published  BOOLEAN DEFAULT false,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.user_purchases (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  product_id  UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  payment_id  UUID,
  purchased_at TIMESTAMPTZ DEFAULT NOW(),
  download_count INTEGER DEFAULT 0,
  UNIQUE(user_id, product_id)
);

-- PORTFOLIO (Agregasi otomatis dari challenge + course)
CREATE TABLE public.user_portfolio (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE UNIQUE,
  excel_level     TEXT NOT NULL DEFAULT 'Pemula',
  skills_unlocked TEXT[] DEFAULT '{}',   -- ["IF", "VLOOKUP", "Pivot Table", ...]
  public_url_slug TEXT UNIQUE,           -- bisaexcel.com/portofolio/{slug}
  is_public       BOOLEAN DEFAULT false,
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- CERTIFICATES, BADGES, XP, LEADERBOARD, TOURNAMENTS, PAYMENTS, NOTIFICATIONS
-- (schema sama dengan v1 — lihat supabase/migrations/)

-- KELAS (Kelas online/offline)
CREATE TABLE public.classes (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title         TEXT NOT NULL,
  type          TEXT NOT NULL CHECK (type IN ('online', 'offline', 'private')),
  description   TEXT,
  schedule_at   TIMESTAMPTZ,
  duration_hours INTEGER,
  price         INTEGER NOT NULL DEFAULT 0,
  max_seats     INTEGER,
  seats_taken   INTEGER DEFAULT 0,
  instructor_id UUID REFERENCES public.users(id),
  is_published  BOOLEAN DEFAULT false,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.class_registrations (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES public.users(id),
  class_id    UUID NOT NULL REFERENCES public.classes(id),
  payment_id  UUID,
  status      TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  registered_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, class_id)
);
```

---

## 10. ROW LEVEL SECURITY (RLS)

**WAJIB aktifkan RLS di semua tabel.**

```sql
-- Tabel baru wajib pakai pattern ini:
ALTER TABLE public.<table> ENABLE ROW LEVEL SECURITY;

-- Tests: semua bisa baca yang published
CREATE POLICY "tests_select_published" ON public.tests
  FOR SELECT USING (is_published = true);

-- Test attempts: user hanya lihat miliknya
CREATE POLICY "test_attempts_own" ON public.test_attempts
  FOR ALL USING (auth.uid() = user_id);

-- Challenges: semua bisa baca yang published
CREATE POLICY "challenges_select_published" ON public.challenges
  FOR SELECT USING (is_published = true);

-- Submissions: user hanya lihat & insert miliknya
CREATE POLICY "submissions_own" ON public.challenge_submissions
  FOR ALL USING (auth.uid() = user_id);

-- Products: semua bisa baca yang published
CREATE POLICY "products_select_published" ON public.products
  FOR SELECT USING (is_published = true);

-- User purchases: user hanya lihat miliknya
CREATE POLICY "purchases_select_own" ON public.user_purchases
  FOR SELECT USING (auth.uid() = user_id);

-- Portfolio: publik bisa lihat yang is_public = true
CREATE POLICY "portfolio_select_public" ON public.user_portfolio
  FOR SELECT USING (is_public = true OR auth.uid() = user_id);
```

**Aturan:** Gunakan `admin.ts` (service role) hanya di webhook payment & cronjob. Jangan pernah expose service role key ke client.

---

## 11. API ENDPOINTS

```
BELAJAR
GET    /api/belajar/artikel              List artikel (filter, pagination)
GET    /api/belajar/artikel/[slug]       Detail artikel
GET    /api/belajar/video                Katalog video per level
GET    /api/belajar/video/[slug]/progress Progress user di kursus
POST   /api/belajar/progress/video       Update progress nonton
POST   /api/belajar/progress/complete    Tandai video selesai

TEST
GET    /api/test                         List test (dengan level filter)
GET    /api/test/[testId]                Ambil soal test (diacak)
POST   /api/test/[testId]/submit         Submit jawaban → skor + XP
GET    /api/test/[testId]/riwayat        Riwayat attempt user
GET    /api/test/[testId]/pembahasan     Pembahasan (cek purchase dulu)

CHALLENGE
GET    /api/challenge                    List challenge
GET    /api/challenge/[id]               Detail challenge
POST   /api/challenge/[id]/submit        Upload submission (multipart)
GET    /api/challenge/[id]/submission    Submission user

PRODUCTS (Template & Digital)
GET    /api/products                     List produk (filter by category)
GET    /api/products/[slug]              Detail produk
POST   /api/products/[id]/purchase       Beli produk → Midtrans
GET    /api/products/[id]/download       Download file (cek purchase)

PORTOFOLIO
GET    /api/portofolio/[userId]          Portofolio user (public/private)
PATCH  /api/portofolio/visibility        Toggle is_public
POST   /api/portofolio/rebuild           Rebuild skills dari data user

KELAS
GET    /api/kelas                        List kelas upcoming
POST   /api/kelas/[id]/daftar            Daftar kelas → Midtrans

SERTIFIKAT
GET    /api/sertifikat                   List sertifikat user
POST   /api/sertifikat/generate          Generate PDF
GET    /api/sertifikat/verify/[code]     Verifikasi publik

XP, LEADERBOARD, TURNAMEN, PAYMENT, NOTIFIKASI
(sama seperti v1)

ADMIN
GET    /api/admin/stats
POST   /api/admin/konten/test
POST   /api/admin/konten/challenge
POST   /api/admin/products
PUT    /api/admin/challenge/[id]/review  Nilai submission
```

### Format Response Standar

```typescript
// Sukses
{ "data": { ... }, "message": "Berhasil" }

// Error
{ "error": "Pesan error informatif", "code": "ERROR_CODE_OPTIONAL" }

// List dengan pagination
{ "data": [...], "pagination": { "page": 1, "limit": 20, "total": 150, "hasMore": true } }
```

---

## 12. KONVENSI KODE

### Penamaan

```typescript
// Komponen React → PascalCase
export function TestSheet() {}
export function ChallengeCard() {}
export function PortfolioSkillBadge() {}

// Hooks → camelCase dengan prefix "use"
export function useTestSession() {}
export function usePortfolio() {}

// Fungsi biasa → camelCase
export function calculateScore(answers: Record<string, string>) {}
export function buildPortfolio(userId: string) {}

// Konstanta → UPPER_SNAKE_CASE
export const XP_PER_TEST_PASSED = 50
export const XP_PER_CHALLENGE_PASSED = 100

// Tabel Supabase → snake_case
// test_attempts, challenge_submissions, user_portfolio

// API Routes → kebab-case
// /api/test-attempts, /api/challenge-submissions
```

### TypeScript — Tipe Baru

```typescript
export type CourseLevel = 'basic' | 'intermediate' | 'advanced'
export type ChallengeCategory = 'dashboard' | 'laporan' | 'inventory' | 'absensi' | 'kpi'
export type ProductCategory = 'template' | 'answer_key' | 'video_tutorial' | 'bundle'
export type SubmissionStatus = 'submitted' | 'reviewed' | 'passed' | 'failed'
export type ClassType = 'online' | 'offline' | 'private'

export interface Challenge {
  id: string
  title: string
  slug: string
  category: ChallengeCategory
  level: CourseLevel
  instructions: string
  file_starter_url: string | null
  rubric: { criterion: string; max_score: number }[]
  is_free: boolean
}

export interface ChallengeSubmission {
  id: string
  user_id: string
  challenge_id: string
  file_url: string
  status: SubmissionStatus
  score: number | null
  feedback: string | null
  xp_earned: number
}

export interface UserPortfolio {
  id: string
  user_id: string
  excel_level: string
  skills_unlocked: string[]
  public_url_slug: string | null
  is_public: boolean
}

export interface Product {
  id: string
  title: string
  slug: string
  category: ProductCategory
  price: number
  preview_url: string | null
}
```

### API Route Pattern

```typescript
import { createServerClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const schema = z.object({ /* ... */ })

export async function POST(req: NextRequest) {
  try {
    // 1. Auth check
    const supabase = createServerClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // 2. Validasi input
    const body = await req.json()
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
    }

    // 3. Business logic
    // ...

    // 4. Response
    return NextResponse.json({ data: result }, { status: 200 })
  } catch (error) {
    console.error('[API /test/submit]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
```

---

## 13. SISTEM XP & LEVEL

### Aturan XP

```typescript
export const XP_RULES = {
  VIDEO_COMPLETED: 10,
  ARTICLE_READ: 5,
  TEST_PASSED: 50,
  TEST_PERFECT: 75,
  CHALLENGE_SUBMITTED: 25,
  CHALLENGE_PASSED: 100,
  COURSE_COMPLETED: 100,
  QUIZ_DAILY: 20,
  QUIZ_DAILY_STREAK_DOUBLE: 40,
  STREAK_7_DAYS: 50,
  STREAK_30_DAYS: 200,
  TOURNAMENT_WIN: 500,
  TOURNAMENT_TOP3: 200,
  TOURNAMENT_PARTICIPATE: 25,
  REFERRAL_SUCCESS: 100,
  TEMPLATE_PURCHASED: 0,     // tidak dapat XP, tapi unlock skill badge
} as const
```

### Flow Penambahan XP

```
User selesaikan aksi
  → POST /api/xp/add (internal)
    → INSERT xp_transactions
    → UPDATE users.xp_total
    → Recalculate level → UPDATE users.level (jika naik)
    → UPDATE user_portfolio.skills_unlocked (jika unlock skill baru)
    → Check badge conditions → INSERT user_badges
    → UPDATE leaderboard_weekly & leaderboard_monthly
    → INSERT notification (level naik / badge baru)
    → Return { xp_earned, new_total, level_up: bool, badges_earned: [], skills_unlocked: [] }
```

### Level Titles

```typescript
export const LEVEL_TITLES: Record<number, string> = {
  1: 'Pemula Excel',        // 1-5
  6: 'Pengguna Excel',      // 6-10
  11: 'Excel Expert',       // 11-15
  16: 'Excel Master',       // 16-20
  21: 'Excel Grandmaster',  // 21-25
  26: 'Excel Legend',       // 26+
}
```

---

## 14. DESAIN SISTEM (UI)

### Warna Brand

```css
:root {
  --brand-primary: #16A34A;
  --brand-primary-dark: #15803D;
  --brand-primary-light: #DCFCE7;
  --brand-accent: #F59E0B;        /* XP, badge, highlight */
  --brand-accent-dark: #D97706;
  --brand-accent-light: #FEF3C7;
  --level-basic: #6B7280;
  --level-intermediate: #3B82F6;
  --level-advanced: #8B5CF6;
  --level-master: #F59E0B;
  --level-legend: #EC4899;
}
```

### Referensi Desain

- Dashboard & navigasi: **Notion** (clean, minimal)
- Gamifikasi & streak: **Duolingo** (celebratory)
- Kartu kursus & template: **Udemy** (thumbnail besar, info padat)
- Leaderboard: **Codewars** (rank badge, XP bar)
- Portofolio: **LinkedIn** (skill endorsements, timeline)

### Komponen Standard

```tsx
// Gunakan shadcn/ui untuk: Button, Input, Select, Dialog, Toast, Tabs,
//   Card, Badge, Progress, Avatar, Skeleton

import { toast } from 'sonner'
toast.success('XP berhasil ditambahkan!')
toast.error('Gagal menyimpan. Coba lagi.')
```

---

## 15. PENANGANAN ERROR

### Kode Error Khusus

```typescript
export const ERROR_CODES = {
  UNAUTHORIZED: 'UNAUTHORIZED',
  NOT_PURCHASED: 'NOT_PURCHASED',          // akses pembahasan/template berbayar
  ALREADY_SUBMITTED: 'ALREADY_SUBMITTED',  // challenge sudah disubmit
  TEST_MAX_ATTEMPTS: 'TEST_MAX_ATTEMPTS_REACHED',
  INSUFFICIENT_XP: 'INSUFFICIENT_XP',
  TOURNAMENT_FULL: 'TOURNAMENT_FULL',
  TOURNAMENT_ENDED: 'TOURNAMENT_ENDED',
  PAYMENT_FAILED: 'PAYMENT_FAILED',
  CLASS_FULL: 'CLASS_FULL',
} as const
```

### Logging

```typescript
// Server-side logging format
console.error('[API /test/submit]', { userId, testId, error })
console.log('[XP] Added', { userId, amount, reason, newTotal })
console.log('[Challenge] Submitted', { userId, challengeId, fileUrl })
// Jangan log: password, token, nomor kartu, file content
```

---

## 16. ENVIRONMENT VARIABLES

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...        # JANGAN expose ke client!

# Midtrans
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-xxx
MIDTRANS_SERVER_KEY=SB-Mid-server-xxx   # JANGAN expose ke client!
MIDTRANS_ENV=sandbox                     # sandbox | production

# Resend
RESEND_API_KEY=re_xxx
EMAIL_FROM=noreply@bisaexcel.com

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=BisaExcel

# Bunny.net (opsional)
BUNNY_API_KEY=xxx
BUNNY_STREAM_LIBRARY_ID=xxx

# Supabase Storage Buckets (private untuk file produk)
# Bucket: 'challenge-submissions' (private)
# Bucket: 'products' (private, signed URL untuk download)
# Bucket: 'avatars' (public)
# Bucket: 'thumbnails' (public)
```

---

## 17. PROMPT PEMBUKA SESI

```
Saya sedang membangun BisaExcel.com — platform LMS Excel berbahasa Indonesia.

Baca AGENTS.md di root project untuk context lengkap.

Saat ini saya ingin mengerjakan: [NAMA FITUR/MODUL].

[Tempel kode relevan atau pesan error jika ada]
```

---

## 18. CHECKLIST SEBELUM COMMIT

```
□ Komponen sudah handle loading state (Skeleton)
□ Komponen sudah handle error state (pesan inline / toast)
□ Komponen sudah handle empty state (jika menampilkan list)
□ Input divalidasi client + server (Zod)
□ API route sudah cek auth di baris pertama
□ File berbayar (template/pembahasan) sudah cek purchase sebelum akses
□ Tidak ada console.log debug yang tertinggal
□ Tidak ada TypeScript error (no any tanpa alasan)
□ RLS sudah dipikirkan jika ada tabel baru
□ Teks user-facing sudah Bahasa Indonesia
□ Tampilan sudah dicek di mobile (min-width 375px)
□ Supabase Storage bucket permissions sudah benar (public vs private)
```

---

*AGENTS.md versi 2.0.0 — BisaExcel.com*
*Update file ini setiap ada keputusan arsitektur atau fitur baru*