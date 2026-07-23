'use client'

import { useMemo, useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { X, ArrowUpRight, Search } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { session, logout } = useEditableLocalAuthSession()

  const navItems = useMemo(
    () =>
      SITE_CONFIG.tasks
        .filter((task) => task.enabled && task.key !== 'profile')
        .map((task) => ({ label: task.label, href: task.route })),
    []
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (typeof document === 'undefined') return
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const primaryLinks = [
    { label: 'Home', href: '/' },
    ...navItems,
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled ? 'backdrop-blur-xl' : ''
        }`}
      >
        <div className="mx-auto flex w-full max-w-[var(--editable-container)] items-start justify-between gap-4 px-5 pt-6 sm:px-8 sm:pt-8 lg:px-12">
          {/* Wordmark + tagline (HUPR-style top-left) */}
          <Link href="/" className="group flex items-center gap-3">
            <span className="relative flex h-11 w-11 items-center justify-center border border-[var(--slot4-page-text)]/40 bg-[var(--slot4-page-bg)]/40 backdrop-blur-md transition group-hover:border-[var(--slot4-accent)]">
              <img
                src="/favicon.png?v=20260413"
                alt={SITE_CONFIG.name}
                className="h-6 w-6 object-contain"
              />
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[var(--slot4-accent)] shadow-[0_0_12px_var(--slot4-accent)]" />
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="editable-display text-lg font-black uppercase tracking-[0.02em] text-[var(--slot4-page-text)]">
                {SITE_CONFIG.name}
              </span>
              <span className="editable-mono text-[10px] uppercase tracking-[0.28em] text-[var(--slot4-muted-text)]">
                {globalContent.nav?.tagline || SITE_CONFIG.tagline}
              </span>
            </span>
          </Link>

          {/* MENU box (top-right, hero of the navbar) */}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="group flex min-w-[280px] items-center justify-between gap-6 border border-[var(--slot4-page-text)]/40 bg-[var(--slot4-page-bg)]/50 px-6 py-4 backdrop-blur-xl transition hover:border-[var(--slot4-accent)] hover:bg-[var(--slot4-page-bg)]/70 sm:min-w-[340px]"
            aria-expanded={open}
            aria-label="Toggle menu"
          >
            <span className="editable-mono text-xs font-semibold uppercase tracking-[0.4em] text-[var(--slot4-page-text)] transition group-hover:text-[var(--slot4-accent)]">
              {open ? 'Close' : 'Menu'}
            </span>
            <span className="flex flex-col gap-[3px] transition group-hover:text-[var(--slot4-accent)]">
              {open ? (
                <X className="h-4 w-4 text-[var(--slot4-page-text)] transition group-hover:text-[var(--slot4-accent)]" />
              ) : (
                <>
                  <span className="block h-[2px] w-8 bg-[var(--slot4-page-text)] transition group-hover:bg-[var(--slot4-accent)]" />
                  <span className="block h-[2px] w-8 bg-[var(--slot4-page-text)] transition group-hover:bg-[var(--slot4-accent)]" />
                </>
              )}
            </span>
          </button>
        </div>
      </header>

      {/* Full-screen editorial drawer */}
      <div
        className={`fixed inset-0 z-30 transition-opacity duration-500 ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="absolute inset-0 bg-[var(--slot4-page-bg)]/95 backdrop-blur-2xl" />
        <div className="absolute inset-0 overflow-y-auto pt-32 pb-16">
          <div className="mx-auto grid w-full max-w-[var(--editable-container)] gap-16 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:px-12">
            <nav className="flex flex-col gap-3">
              {primaryLinks.map((item, index) => {
                const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`))
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group flex items-baseline gap-6 border-b border-[var(--editable-border)] py-4 transition ${
                      active ? 'text-[var(--slot4-accent)]' : 'text-[var(--slot4-page-text)] hover:text-[var(--slot4-accent)]'
                    }`}
                  >
                    <span className="editable-mono text-[10px] uppercase tracking-[0.4em] text-[var(--slot4-muted-text)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="editable-display text-[clamp(2.5rem,7vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.03em] transition group-hover:translate-x-2">
                      {item.label}
                    </span>
                    <ArrowUpRight className="ml-auto h-8 w-8 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                )
              })}
            </nav>

            <aside className="flex flex-col gap-8">
              <form
                action="/search"
                className="flex items-center gap-3 border-b border-[var(--slot4-accent)]/50 pb-3"
              >
                <Search className="h-4 w-4 text-[var(--slot4-accent)]" />
                <input
                  name="q"
                  type="search"
                  placeholder="Search the archive"
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--slot4-muted-text)]"
                />
                <button
                  type="submit"
                  className="editable-mono text-[10px] font-semibold uppercase tracking-[0.32em] text-[var(--slot4-page-text)] hover:text-[var(--slot4-accent)]"
                >
                  Go →
                </button>
              </form>

              <div className="grid gap-4">
                <p className="editable-mono text-[10px] uppercase tracking-[0.32em] text-[var(--slot4-muted-text)]">
                  Account
                </p>
                {session ? (
                  <div className="flex flex-col gap-3">
                    <Link
                      href="/create"
                      className="inline-flex items-center justify-between border border-[var(--slot4-accent)] bg-[var(--slot4-accent)] px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--slot4-on-accent)] transition hover:brightness-95"
                    >
                      Create a post <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={logout}
                      className="border border-[var(--editable-border)] px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--slot4-page-text)] transition hover:border-[var(--slot4-accent)] hover:text-[var(--slot4-accent)]"
                    >
                      Log out
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <Link
                      href="/signup"
                      className="inline-flex items-center justify-between border border-[var(--slot4-accent)] bg-[var(--slot4-accent)] px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--slot4-on-accent)] transition hover:brightness-95"
                    >
                      Sign up <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/login"
                      className="border border-[var(--editable-border)] px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--slot4-page-text)] transition hover:border-[var(--slot4-accent)] hover:text-[var(--slot4-accent)]"
                    >
                      Log in
                    </Link>
                  </div>
                )}
              </div>

              <div className="mt-auto grid gap-2">
                <p className="editable-mono text-[10px] uppercase tracking-[0.32em] text-[var(--slot4-muted-text)]">
                  Reach us
                </p>
                <p className="text-sm leading-relaxed text-[var(--slot4-muted-text)]">
                  {globalContent.footer?.description || SITE_CONFIG.description}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Placeholder to reserve nav height under fixed header on non-hero pages. */}
      <div aria-hidden className="h-24 sm:h-28" />
    </>
  )
}
