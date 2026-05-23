import { createServerClient, type SetAllCookies } from '@supabase/ssr'
import { type NextRequest, NextResponse } from 'next/server'

const protectedPrefixes = [
  '/admin',
  '/course',
  '/dashboard',
  '/competency',
  '/portofolio',
  '/sertifikat',
  '/kelas',
  '/challenge'
] as const

const premiumPrefixes = [
  '/course',
  '/competency',
  '/portofolio',
  '/sertifikat',
  '/kelas',
  '/challenge'
] as const

const adminPrefixes = ['/admin'] as const

function matchesPrefix(pathname: string, prefixes: readonly string[]) {
  return prefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  )
}

function isActivePremiumPlan(plan: string | null, planExpiresAt: string | null) {
  if (plan !== 'pro' && plan !== 'team') {
    return false
  }

  if (!planExpiresAt) {
    return true
  }

  return new Date(planExpiresAt).getTime() > Date.now()
}

function unavailableResponse() {
  return new NextResponse(
    '<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Konfigurasi belum siap</title></head><body style="margin:0;font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;background:#02140f;color:#effff5"><main style="min-height:100vh;display:grid;place-items:center;padding:24px"><section style="max-width:560px;border:1px solid rgba(116,255,168,.18);border-radius:12px;padding:28px;background:rgba(6,31,24,.76)"><p style="margin:0 0 8px;color:#7cff9c;font-weight:700;text-transform:uppercase;font-size:13px">BisaExcel.id</p><h1 style="margin:0;font-size:28px;line-height:1.2">Konfigurasi autentikasi belum siap.</h1><p style="margin:14px 0 0;line-height:1.7;color:#a7c8b6">Halaman ini membutuhkan login, tetapi Supabase belum dikonfigurasi. Isi environment variable Supabase terlebih dahulu, lalu jalankan ulang server.</p></section></main></body></html>',
    {
      status: 503,
      headers: {
        'content-type': 'text/html; charset=utf-8'
      }
    }
  )
}

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  const isProtectedRoute = matchesPrefix(pathname, protectedPrefixes)

  if (!isProtectedRoute) {
    return NextResponse.next()
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    return unavailableResponse()
  }

  let response = NextResponse.next({ request })

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet: Parameters<SetAllCookies>[0]) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
        response = NextResponse.next({ request })
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options)
        })
      }
    }
  })

  const {
    data: { user }
  } = await supabase.auth.getUser()

  if (!user) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    url.searchParams.set('redirectTo', pathname)
    return NextResponse.redirect(url)
  }

  if (matchesPrefix(pathname, adminPrefixes)) {
    const role = user.app_metadata?.role

    if (role !== 'admin') {
      const url = request.nextUrl.clone()
      url.pathname = '/dashboard'
      return NextResponse.redirect(url)
    }
  }

  if (matchesPrefix(pathname, premiumPrefixes)) {
    const { data: profile, error: profileError } = await supabase
      .from('users')
      .select('plan, plan_expires_at')
      .eq('id', user.id)
      .maybeSingle()

    if (profileError || !isActivePremiumPlan(profile?.plan ?? null, profile?.plan_expires_at ?? null)) {
      const url = request.nextUrl.clone()
      url.pathname = '/membership'
      url.searchParams.set('redirectTo', pathname)
      return NextResponse.redirect(url)
    }
  }

  return response
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/course/:path*',
    '/dashboard/:path*',
    '/competency/:path*',
    '/portofolio/:path*',
    '/sertifikat/:path*',
    '/kelas/:path*',
    '/challenge/:path*'
  ]
}
