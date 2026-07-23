'use client'

import Link from 'next/link'
import { ArrowUpRight, Circle } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableFooter() {
  const taskLinks = SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'profile')
  const year = new Date().getFullYear()
  const { session, logout } = useEditableLocalAuthSession()

  return (
    <footer className="mt-24 border-t border-[var(--editable-border)] bg-[var(--editable-footer-bg)] text-[var(--editable-footer-text)]">
      {/* Oversized brand marquee */}
      <div className="relative overflow-hidden border-b border-[var(--editable-border)] py-14">
        <div className="editable-marquee whitespace-nowrap">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index} className="flex items-center gap-10 pr-10">
              <span className="editable-display text-[clamp(4rem,10vw,9rem)] font-black uppercase leading-none tracking-[-0.04em] text-[var(--slot4-page-text)]">
                {SITE_CONFIG.name}
              </span>
              <span className="text-[var(--slot4-accent)]">
                <Circle className="h-6 w-6 fill-[var(--slot4-accent)]" />
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[var(--editable-container)] gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[1.35fr_1fr_1fr_1fr] lg:px-12">
        <div className="flex flex-col gap-6">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center border border-[var(--slot4-accent)]/50 bg-[var(--slot4-page-bg)]">
              <img src="/favicon.png?v=20260413" alt={SITE_CONFIG.name} className="h-7 w-7 object-contain" />
            </span>
            <span className="flex flex-col">
              <span className="editable-display text-xl font-black uppercase tracking-[0.02em]">{SITE_CONFIG.name}</span>
              <span className="editable-mono text-[10px] uppercase tracking-[0.32em] text-[var(--slot4-muted-text)]">
                {SITE_CONFIG.tagline}
              </span>
            </span>
          </Link>
          <p className="max-w-md text-sm leading-7 text-[var(--slot4-muted-text)]">
            {globalContent.footer?.description || SITE_CONFIG.description}
          </p>
          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-3 border border-[var(--slot4-accent)] bg-[var(--slot4-accent)] px-6 py-3 text-[11px] font-black uppercase tracking-[0.28em] text-[var(--slot4-on-accent)] transition hover:brightness-90"
          >
            Start a conversation <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div>
          <h3 className="editable-mono text-[10px] font-semibold uppercase tracking-[0.36em] text-[var(--slot4-accent)]">
            Explore
          </h3>
          <div className="mt-6 grid gap-3">
            {taskLinks.map((task, index) => (
              <Link
                key={task.key}
                href={task.route}
                className="group flex items-center justify-between gap-3 border-b border-[var(--editable-border)] pb-3 text-sm font-medium text-[var(--slot4-page-text)] transition hover:text-[var(--slot4-accent)]"
              >
                <span className="flex items-center gap-3">
                  <span className="editable-mono text-[10px] text-[var(--slot4-muted-text)]">
                    /{String(index + 1).padStart(2, '0')}
                  </span>
                  {task.label}
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="editable-mono text-[10px] font-semibold uppercase tracking-[0.36em] text-[var(--slot4-accent)]">
            The site
          </h3>
          <div className="mt-6 grid gap-3">
            {(
              [
                ['About', '/about'],
                ['Contact', '/contact'],
                ['Search', '/search'],
                ...(session ? [['Create', '/create']] : [['Login', '/login'], ['Sign up', '/signup']]),
              ] as Array<[string, string]>
            ).map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="border-b border-[var(--editable-border)] pb-3 text-sm font-medium text-[var(--slot4-page-text)] transition hover:text-[var(--slot4-accent)]"
              >
                {label}
              </Link>
            ))}
            {session ? (
              <button
                type="button"
                onClick={logout}
                className="border-b border-[var(--editable-border)] pb-3 text-left text-sm font-medium text-[var(--slot4-page-text)] transition hover:text-[var(--slot4-accent)]"
              >
                Logout
              </button>
            ) : null}
          </div>
        </div>

        <div>
          <h3 className="editable-mono text-[10px] font-semibold uppercase tracking-[0.36em] text-[var(--slot4-accent)]">
            Signal
          </h3>
          <p className="mt-6 text-sm leading-7 text-[var(--slot4-muted-text)]">
            Fresh discoveries land here every week. Come back for stories, listings and moments worth
            a slow read.
          </p>
          <form
            action="/search"
            className="mt-6 flex items-center gap-2 border-b border-[var(--slot4-accent)]/40 pb-3"
          >
            <input
              name="q"
              placeholder="Search anything"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--slot4-muted-text)]"
            />
            <button
              type="submit"
              className="editable-mono text-[10px] font-semibold uppercase tracking-[0.32em] text-[var(--slot4-accent)]"
            >
              →
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-[var(--editable-border)]">
        <div className="mx-auto flex w-full max-w-[var(--editable-container)] flex-col items-center justify-between gap-3 px-5 py-6 text-[10px] font-medium uppercase tracking-[0.28em] text-[var(--slot4-muted-text)] sm:flex-row sm:px-8 lg:px-12">
          <span>© {year} {SITE_CONFIG.name}</span>
          <span className="editable-mono">
            Crafted with care · {new Date().getUTCFullYear()}
          </span>
        </div>
      </div>
    </footer>
  )
}
