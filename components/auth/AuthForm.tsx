'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { BookOpen, Loader2 } from 'lucide-react'
import {
  loginSchema,
  registerSchema,
  resetPasswordSchema
} from '@/lib/validations/auth'
import {
  createBrowserSupabaseClient,
  isSupabaseConfigured
} from '@/lib/supabase/client'

type AuthMode = 'login' | 'register' | 'reset'

interface AuthFormProps {
  mode: AuthMode
}

const content = {
  login: {
    title: 'Masuk ke akun',
    description: 'Lanjutkan belajar Excel dan cek progress portofolio.',
    submitLabel: 'Masuk',
    success: 'Berhasil masuk. Mengalihkan ke dashboard.'
  },
  register: {
    title: 'Buat akun belajar',
    description: 'Daftar untuk menyimpan progress, test, challenge, dan sertifikat.',
    submitLabel: 'Daftar',
    success: 'Pendaftaran berhasil. Cek email untuk verifikasi akun.'
  },
  reset: {
    title: 'Reset password',
    description: 'Masukkan email akun untuk menerima tautan reset password.',
    submitLabel: 'Kirim tautan reset',
    success: 'Tautan reset password sudah dikirim ke email.'
  }
} satisfies Record<AuthMode, {
  title: string
  description: string
  submitLabel: string
  success: string
}>

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const redirectTo = searchParams.get('redirectTo') ?? '/dashboard'

  async function handleGoogleLogin() {
    setError(null)
    setMessage(null)

    if (!isSupabaseConfigured()) {
      setError('Supabase belum dikonfigurasi. Isi .env.local terlebih dahulu.')
      return
    }

    setIsLoading(true)
    const supabase = createBrowserSupabaseClient()
    const appUrl = window.location.origin
    const { error: authError } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${appUrl}/dashboard`
      }
    })

    if (authError) {
      setError(authError.message)
      setIsLoading(false)
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setMessage(null)

    const formData = new FormData(event.currentTarget)
    const rawData = {
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      password: String(formData.get('password') ?? '')
    }

    const parsed =
      mode === 'register'
        ? registerSchema.safeParse(rawData)
        : mode === 'reset'
          ? resetPasswordSchema.safeParse({ email: rawData.email })
          : loginSchema.safeParse(rawData)

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message ?? 'Input tidak valid.'
      setError(firstError)
      return
    }

    if (!isSupabaseConfigured()) {
      setError('Supabase belum dikonfigurasi. Isi .env.local terlebih dahulu.')
      return
    }

    setIsLoading(true)
    const supabase = createBrowserSupabaseClient()

    if (mode === 'register') {
      const { error: authError } = await supabase.auth.signUp({
        email: rawData.email,
        password: rawData.password,
        options: {
          data: {
            name: rawData.name
          },
          emailRedirectTo: `${window.location.origin}/dashboard`
        }
      })

      if (authError) {
        setError(authError.message)
      } else {
        setMessage(content.register.success)
      }
    }

    if (mode === 'login') {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: rawData.email,
        password: rawData.password
      })

      if (authError) {
        setError(authError.message)
      } else {
        setMessage(content.login.success)
        router.push(redirectTo)
      }
    }

    if (mode === 'reset') {
      const { error: authError } = await supabase.auth.resetPasswordForEmail(
        rawData.email,
        {
          redirectTo: `${window.location.origin}/login`
        }
      )

      if (authError) {
        setError(authError.message)
      } else {
        setMessage(content.reset.success)
      }
    }

    setIsLoading(false)
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl items-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid w-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft lg:grid-cols-[0.9fr_1.1fr]">
        <div className="bg-slate-950 p-8 text-white sm:p-10">
          <div className="flex items-center gap-2 font-bold">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </span>
            BisaExcel.id
          </div>
          <h1 className="mt-10 text-3xl font-bold leading-tight sm:text-4xl">
            Platform belajar Excel dari nol.
          </h1>
          <p className="mt-5 text-sm leading-6 text-slate-300">
            Akun digunakan untuk menyimpan progress video, riwayat Test Excel,
            challenge aktif, sertifikat, dan portofolio belajar.
          </p>
        </div>

        <div className="p-8 sm:p-10">
          <h2 className="text-2xl font-bold text-slate-950">{content[mode].title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">{content[mode].description}</p>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-lg border border-slate-300 text-sm font-bold text-slate-800 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Masuk dengan Google
          </button>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
            {mode === 'register' ? (
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Nama lengkap
                <input
                  name="name"
                  autoComplete="name"
                  className="h-11 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-light"
                />
              </label>
            ) : null}
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                className="h-11 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-light"
              />
            </label>
            {mode !== 'reset' ? (
              <label className="grid gap-2 text-sm font-medium text-slate-700">
                Password
                <input
                  name="password"
                  type="password"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  className="h-11 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-light"
                />
              </label>
            ) : null}

            {error ? (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
            ) : null}
            {message ? (
              <p className="rounded-lg bg-brand-light px-3 py-2 text-sm text-brand-dark">{message}</p>
            ) : null}

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex h-11 items-center justify-center rounded-lg bg-brand-primary text-sm font-bold text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : content[mode].submitLabel}
            </button>
          </form>

          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {mode !== 'login' ? <Link href="/login" className="font-semibold text-brand-dark">Masuk</Link> : null}
            {mode !== 'register' ? <Link href="/register" className="font-semibold text-brand-dark">Daftar</Link> : null}
            {mode !== 'reset' ? <Link href="/reset-password" className="font-semibold text-brand-dark">Lupa password</Link> : null}
          </div>
        </div>
      </div>
    </div>
  )
}
