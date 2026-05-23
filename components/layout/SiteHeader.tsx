'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import {
  BookOpen,
  ChevronDown,
  ClipboardCheck,
  LayoutDashboard,
  LogOut,
  Menu,
  X
} from 'lucide-react'
import {
  createBrowserSupabaseClient,
  isSupabaseConfigured
} from '@/lib/supabase/client'

const navItems = [
  {
    href: '/belajar',
    label: 'Belajar',
    matchPrefixes: ['/kurikulum', '/belajar', '/tips'],
    children: [
      { href: '/belajar', label: 'Roadmap Belajar', description: 'Roadmap lengkap dari dasar sampai live training.' },
      { href: '/belajar/artikel', label: 'Artikel Excel', description: 'Materi baca untuk SEO dan belajar cepat.' },
      { href: '/belajar/video', label: 'Video Bersyllabus', description: 'BAB, sub BAB, file latihan, dan progress.' },
      { href: '/tips', label: 'Tips & Trick', description: 'Shortcut, formula praktis, dan error fixing.' }
    ]
  },
  {
    href: '/test-excel',
    label: 'Test Excel',
    matchPrefixes: ['/test-excel', '/test', '/competency', '/sertifikat', '/portofolio'],
    children: [
      { href: '/test-excel', label: 'Mulai Test', description: 'Soal pilihan, input jawaban, timer, dan skor.' },
      { href: '/competency/sertifikat', label: 'Sertifikat', description: 'Output nilai, level, dan rumus yang dikuasai.', requiresAuth: true },
      { href: '/competency/portfolio', label: 'Portofolio', description: 'CV skill Excel yang terus ter-update.', requiresAuth: true }
    ]
  },
  { href: '/templates', label: 'Template', matchPrefixes: ['/template', '/templates'] },
  { href: '/challenge', label: 'Challenge', matchPrefixes: ['/challenge'], requiresAuth: true },
  {
    href: '/membership',
    label: 'Program',
    matchPrefixes: ['/program', '/kelas', '/inhouse', '/membership'],
    children: [
      { href: '/kelas', label: 'Kelas', description: 'Online, offline, dan private mentoring.', requiresAuth: true },
      { href: '/inhouse-training', label: 'Inhouse', description: 'Training Excel untuk tim dan perusahaan.' },
      { href: '/membership', label: 'Membership', description: 'Akses premium untuk aset belajar dan template.' }
    ]
  }
]

type AuthStatus = 'loading' | 'guest' | 'authenticated'

function getNavHref(href: string, requiresAuth: boolean | undefined, authStatus: AuthStatus) {
  if (requiresAuth && authStatus !== 'authenticated') {
    return `/login?redirectTo=${encodeURIComponent(href)}`
  }

  return href
}

export function SiteHeader() {
  const pathname = usePathname()
  const [openMenu, setOpenMenu] = useState<(typeof navItems)[number] | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null)
  const [authStatus, setAuthStatus] = useState<AuthStatus>('loading')
  const navRef = useRef<HTMLElement | null>(null)
  const indicatorRef = useRef<HTMLSpanElement | null>(null)
  const flyoutRef = useRef<HTMLDivElement | null>(null)
  const closeTimerRef = useRef<number | null>(null)
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})

  const activeItem =
    navItems.find((item) =>
      item.matchPrefixes.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
      )
    ) ?? null

  function moveIndicator(target: HTMLElement | null) {
    if (!target || !navRef.current || !indicatorRef.current) {
      return
    }

    const navRect = navRef.current.getBoundingClientRect()
    const targetRect = target.getBoundingClientRect()

    gsap.to(indicatorRef.current, {
      x: targetRect.left - navRect.left,
      width: targetRect.width,
      autoAlpha: 1,
      duration: 0.34,
      ease: 'power3.out'
    })
  }

  function cancelCloseMenu() {
    if (!closeTimerRef.current) {
      return
    }

    window.clearTimeout(closeTimerRef.current)
    closeTimerRef.current = null
  }

  function scheduleCloseMenu() {
    cancelCloseMenu()

    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null)
      moveIndicator(activeItem ? linkRefs.current[activeItem.href] : null)
    }, 850)
  }

  useEffect(() => {
    moveIndicator(activeItem ? linkRefs.current[activeItem.href] : null)

    function handleResize() {
      moveIndicator(activeItem ? linkRefs.current[activeItem.href] : null)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [activeItem])

  useEffect(() => {
    return () => cancelCloseMenu()
  }, [])

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setAuthStatus('guest')
      return
    }

    const supabase = createBrowserSupabaseClient()
    let isMounted = true

    supabase.auth.getUser().then(({ data }) => {
      if (isMounted) {
        setAuthStatus(data.user ? 'authenticated' : 'guest')
      }
    })

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthStatus(session?.user ? 'authenticated' : 'guest')
    })

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
    setExpandedMobileMenu(null)
    setOpenMenu(null)
  }, [pathname])

  useEffect(() => {
    if (!openMenu?.children || !flyoutRef.current) {
      return
    }

    gsap.fromTo(
      flyoutRef.current,
      { autoAlpha: 0, y: 10, scale: 0.98 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.24, ease: 'power3.out' }
    )

    gsap.fromTo(
      flyoutRef.current.querySelectorAll('[data-submenu-item]'),
      { autoAlpha: 0, y: 8 },
      { autoAlpha: 1, y: 0, duration: 0.22, stagger: 0.045, ease: 'power2.out' }
    )
  }, [openMenu])

  async function signOut() {
    if (!isSupabaseConfigured()) {
      setAuthStatus('guest')
      return
    }

    const supabase = createBrowserSupabaseClient()
    await supabase.auth.signOut()
    setAuthStatus('guest')
    window.location.href = '/'
  }

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-300/[0.12] bg-[#02140f]/[0.9] shadow-[0_18px_50px_rgba(0,0,0,0.32)] backdrop-blur-2xl">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-emerald-300/30 to-transparent" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2 font-bold text-emerald-50">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary text-[#02140f] shadow-[0_0_26px_rgba(34,197,94,0.28)] transition-transform duration-300 group-hover:rotate-[-4deg] group-hover:scale-105">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>BisaExcel.id</span>
        </Link>

        <div
          className="relative hidden lg:block"
          onMouseEnter={cancelCloseMenu}
          onMouseLeave={scheduleCloseMenu}
        >
          <nav
            ref={navRef}
            className="relative flex items-center rounded-full border border-emerald-300/[0.12] bg-emerald-950/[0.34] p-1 text-sm font-medium text-emerald-100/72 shadow-inner shadow-black/20"
          >
            <span
              ref={indicatorRef}
              className="pointer-events-none absolute left-0 top-1 h-9 rounded-full border border-emerald-300/20 bg-emerald-400/[0.12] opacity-0 shadow-[0_0_24px_rgba(34,197,94,0.14)]"
            />
            {navItems.map((item) => {
              const isActive =
                activeItem?.href === item.href ||
                item.matchPrefixes.some(
                  (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
                )

              return (
                <Link
                  key={item.href}
                  href={getNavHref(item.href, item.requiresAuth, authStatus)}
                  ref={(element) => {
                    linkRefs.current[item.href] = element
                  }}
                  onMouseEnter={(event) => {
                    cancelCloseMenu()
                    setOpenMenu(item.children ? item : null)
                    moveIndicator(event.currentTarget)
                    gsap.to(event.currentTarget, {
                      y: -1,
                      duration: 0.2,
                      ease: 'power2.out'
                    })
                  }}
                  onMouseLeave={(event) => {
                    gsap.to(event.currentTarget, {
                      y: 0,
                      duration: 0.22,
                      ease: 'power2.out'
                    })
                  }}
                  onFocus={(event) => {
                    cancelCloseMenu()
                    setOpenMenu(item.children ? item : null)
                    moveIndicator(event.currentTarget)
                  }}
                  className={`relative z-10 rounded-full px-4 py-2 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/40 ${
                    isActive ? 'text-emerald-50' : 'text-emerald-100/72 hover:text-emerald-50'
                  }`}
                >
                  {item.label}
                  {item.requiresAuth && authStatus !== 'authenticated' ? (
                    <span className="ml-1 text-[10px] font-bold text-brand-accent">
                      Login
                    </span>
                  ) : null}
                </Link>
              )
            })}
          </nav>

          {openMenu?.children ? (
            <div
              ref={flyoutRef}
              onMouseEnter={cancelCloseMenu}
              onMouseLeave={scheduleCloseMenu}
              className="absolute left-1/2 top-12 w-[420px] -translate-x-1/2 rounded-xl border border-emerald-300/[0.12] bg-[#031b14]/[0.96] p-2 shadow-[0_28px_70px_rgba(0,0,0,0.42)] backdrop-blur-2xl"
            >
              <div className="absolute -top-4 left-0 h-4 w-full" />
              <div className="pointer-events-none absolute -top-1 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-emerald-300/[0.12] bg-[#031b14]" />
              {openMenu.children.map((child) => (
                <Link
                  key={child.href}
                  href={getNavHref(child.href, child.requiresAuth, authStatus)}
                  data-submenu-item
                  className="group block rounded-lg px-4 py-3 transition-colors duration-200 hover:bg-emerald-400/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/40"
                >
                  <span className="flex items-center justify-between gap-3 text-sm font-semibold text-emerald-50">
                    <span>{child.label}</span>
                    {child.requiresAuth && authStatus !== 'authenticated' ? (
                      <span className="rounded-full bg-brand-accentLight px-2 py-0.5 text-[10px] font-bold text-brand-accentDark">
                        Login
                      </span>
                    ) : null}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-emerald-100/62 group-hover:text-emerald-100/82">
                    {child.description}
                  </span>
                </Link>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          {authStatus === 'authenticated' ? (
            <>
              <Link
                href="/dashboard"
                className="hidden items-center gap-2 rounded-lg border border-emerald-300/[0.16] px-3 py-2 text-sm font-semibold text-emerald-100/80 transition-colors duration-200 hover:bg-emerald-400/[0.08] hover:text-emerald-50 sm:inline-flex"
              >
                <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                Dashboard
              </Link>
              <button
                type="button"
                onClick={signOut}
                className="hidden h-10 w-10 items-center justify-center rounded-lg border border-emerald-300/[0.16] text-emerald-100/80 transition-colors duration-200 hover:bg-emerald-400/[0.08] hover:text-emerald-50 sm:inline-flex"
                aria-label="Keluar dari akun"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden rounded-lg border border-transparent px-3 py-2 text-sm font-semibold text-emerald-100/80 transition-colors duration-200 hover:border-emerald-300/[0.16] hover:bg-emerald-400/[0.08] hover:text-emerald-50 sm:inline-flex"
              >
                Masuk
              </Link>
              <Link
                href="/register"
                className="hidden rounded-lg bg-brand-primary px-3 py-2 text-sm font-semibold text-[#02140f] shadow-sm transition-colors duration-200 hover:bg-brand-accent sm:inline-flex"
              >
                Daftar
              </Link>
            </>
          )}
          <Link
            href="/test-excel"
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-300/[0.16] px-3 py-2 text-sm font-semibold text-emerald-100/80 shadow-sm transition-colors duration-200 hover:bg-emerald-400/[0.08] hover:text-emerald-50"
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span className="hidden md:inline">Mulai Test</span>
          </Link>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((current) => !current)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-300/[0.16] text-emerald-50 transition-colors duration-200 hover:bg-emerald-400/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/40 lg:hidden"
            aria-label={isMobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-emerald-300/[0.12] bg-[#02140f]/[0.96] px-4 py-4 shadow-[0_28px_70px_rgba(0,0,0,0.36)] backdrop-blur-2xl sm:px-6 lg:hidden"
        >
          <nav className="mx-auto grid max-w-7xl gap-2" aria-label="Navigasi utama">
            {navItems.map((item) => {
              const isActive =
                activeItem?.href === item.href ||
                item.matchPrefixes.some(
                  (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
                )
              const isExpanded = expandedMobileMenu === item.href

              if (!item.children) {
                return (
                  <Link
                    key={item.href}
                    href={getNavHref(item.href, item.requiresAuth, authStatus)}
                    className={`rounded-lg px-3 py-3 text-sm font-semibold transition-colors duration-200 ${
                      isActive
                        ? 'bg-emerald-400/[0.12] text-emerald-50'
                        : 'text-emerald-100/78 hover:bg-emerald-400/[0.08] hover:text-emerald-50'
                    }`}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span>{item.label}</span>
                      {item.requiresAuth && authStatus !== 'authenticated' ? (
                        <span className="rounded-full bg-brand-accentLight px-2 py-0.5 text-[10px] font-bold text-brand-accentDark">
                          Login
                        </span>
                      ) : null}
                    </span>
                  </Link>
                )
              }

              return (
                <div key={item.href} className="rounded-lg border border-emerald-300/[0.1]">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedMobileMenu((current) =>
                        current === item.href ? null : item.href
                      )
                    }
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-3 text-left text-sm font-semibold transition-colors duration-200 ${
                      isActive
                        ? 'bg-emerald-400/[0.12] text-emerald-50'
                        : 'text-emerald-100/78 hover:bg-emerald-400/[0.08] hover:text-emerald-50'
                    }`}
                    aria-expanded={isExpanded}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isExpanded ? (
                    <div className="grid gap-1 px-2 pb-2">
                      <Link
                        href={getNavHref(item.href, item.requiresAuth, authStatus)}
                        className="rounded-md px-3 py-2 text-sm font-medium text-emerald-100/76 hover:bg-emerald-400/[0.08] hover:text-emerald-50"
                      >
                        Ringkasan {item.label}
                      </Link>
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={getNavHref(child.href, child.requiresAuth, authStatus)}
                          className="rounded-md px-3 py-2 text-sm text-emerald-100/68 hover:bg-emerald-400/[0.08] hover:text-emerald-50"
                        >
                          <span className="flex items-center justify-between gap-3 font-semibold">
                            <span>{child.label}</span>
                            {child.requiresAuth && authStatus !== 'authenticated' ? (
                              <span className="rounded-full bg-brand-accentLight px-2 py-0.5 text-[10px] font-bold text-brand-accentDark">
                                Login
                              </span>
                            ) : null}
                          </span>
                          <span className="mt-1 block text-xs leading-5 text-emerald-100/52">
                            {child.description}
                          </span>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              )
            })}
            {authStatus === 'authenticated' ? (
              <div className="grid gap-2 border-t border-emerald-300/[0.12] pt-2 sm:hidden">
                <Link
                  href="/dashboard"
                  className="rounded-lg border border-emerald-300/[0.14] px-3 py-3 text-sm font-semibold text-emerald-100/80 hover:bg-emerald-400/[0.08] hover:text-emerald-50"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={signOut}
                  className="rounded-lg border border-emerald-300/[0.14] px-3 py-3 text-left text-sm font-semibold text-emerald-100/80 hover:bg-emerald-400/[0.08] hover:text-emerald-50"
                >
                  Keluar
                </button>
              </div>
            ) : (
              <div className="grid gap-2 border-t border-emerald-300/[0.12] pt-2 sm:hidden">
                <Link
                  href="/login"
                  className="rounded-lg border border-emerald-300/[0.14] px-3 py-3 text-sm font-semibold text-emerald-100/80 hover:bg-emerald-400/[0.08] hover:text-emerald-50"
                >
                  Masuk
                </Link>
                <Link
                  href="/register"
                  className="rounded-lg bg-brand-primary px-3 py-3 text-sm font-semibold text-[#02140f] hover:bg-brand-accent"
                >
                  Daftar
                </Link>
              </div>
            )}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
