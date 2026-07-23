'use client'

import { FormEvent, useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, CheckCircle2, Lock, Send } from 'lucide-react'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'

type DraftPost = {
  id: string
  task: TaskKey
  title: string
  category: string
  summary: string
  url: string
  image: string
  body: string
  createdAt: string
}

const STORE_KEY = 'slot4:created-posts'

const fieldClass =
  'w-full border border-[var(--editable-border)] bg-[var(--slot4-page-bg)]/60 px-4 py-3.5 text-sm font-medium text-[var(--slot4-page-text)] outline-none transition placeholder:text-[var(--slot4-muted-text)] focus:border-[var(--slot4-accent)] focus:bg-[var(--slot4-page-bg)]'

const container = 'mx-auto w-full max-w-[var(--editable-container)] px-5 sm:px-8 lg:px-12'

const saveDraft = (draft: DraftPost) => {
  try {
    const existing = JSON.parse(window.localStorage.getItem(STORE_KEY) || '[]')
    const list = Array.isArray(existing) ? existing : []
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft, ...list].slice(0, 50)))
  } catch {
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft]))
  }
}

export default function CreatePage() {
  const { session } = useEditableLocalAuthSession()
  const enabledTasks = useMemo(
    () => SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'profile'),
    [],
  )
  const task = ((enabledTasks[0]?.key || 'article') as TaskKey)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [summary, setSummary] = useState('')
  const [url, setUrl] = useState('')
  const [image, setImage] = useState('')
  const [body, setBody] = useState('')
  const [created, setCreated] = useState<DraftPost | null>(null)

  const activeTask = enabledTasks.find((item) => item.key === task) || enabledTasks[0]

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const draft: DraftPost = {
      id: `draft-${Date.now()}`,
      task,
      title: title.trim(),
      category: category.trim() || 'uncategorized',
      summary: summary.trim(),
      url: url.trim(),
      image: image.trim(),
      body: body.trim(),
      createdAt: new Date().toISOString(),
    }
    saveDraft(draft)
    setCreated(draft)
    setTitle('')
    setCategory('')
    setSummary('')
    setUrl('')
    setImage('')
    setBody('')
  }

  if (!session) {
    return (
      <EditableSiteShell>
        <main className="min-h-screen bg-[var(--slot4-page-bg)] text-[var(--slot4-page-text)]">
          <section className={`grid gap-10 py-20 sm:py-24 md:grid-cols-[0.9fr_1.1fr] ${container}`}>
            <div className="relative flex min-h-72 items-center justify-center overflow-hidden border border-[var(--editable-border)] bg-[var(--slot4-forest)] text-[var(--slot4-accent)]">
              <div className="pointer-events-none absolute -left-24 top-1/2 h-[300px] w-[300px] -translate-y-1/2 rounded-full bg-[var(--slot4-accent)]/12 blur-[120px]" />
              <Lock className="relative h-24 w-24" strokeWidth={1.2} />
            </div>
            <div className="flex flex-col justify-center">
              <p className="editable-mono text-[10px] font-semibold uppercase tracking-[0.4em] text-[var(--slot4-accent)]">
                {pagesContent.create.locked.badge}
              </p>
              <h1 className="editable-display mt-6 text-[clamp(2.5rem,6vw,5rem)] font-black uppercase leading-[0.9] tracking-[-0.04em]">
                {pagesContent.create.locked.title}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-[var(--slot4-muted-text)]">
                {pagesContent.create.locked.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-3 border border-[var(--slot4-accent)] bg-[var(--slot4-accent)] px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.28em] text-[var(--slot4-on-accent)] transition hover:brightness-90"
                >
                  Login <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 border border-[var(--editable-border)] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--slot4-page-text)] transition hover:border-[var(--slot4-accent)] hover:text-[var(--slot4-accent)]"
                >
                  Sign up
                </Link>
              </div>
            </div>
          </section>
        </main>
      </EditableSiteShell>
    )
  }

  return (
    <EditableSiteShell>
      <main className="min-h-screen bg-[var(--slot4-page-bg)] text-[var(--slot4-page-text)]">
        <section className={`py-12 sm:py-16 lg:py-20 ${container}`}>
          <div className="mb-10 flex items-end justify-between gap-4 border-b border-[var(--editable-border)] pb-6">
            <p className="editable-mono text-[10px] font-semibold uppercase tracking-[0.4em] text-[var(--slot4-accent)]">
              {pagesContent.create.hero.badge}
            </p>
            <span className="editable-mono text-[10px] uppercase tracking-[0.32em] text-[var(--slot4-muted-text)]">
              Author · {session.name}
            </span>
          </div>

          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <aside>
              <h1 className="editable-display text-[clamp(2.5rem,6vw,5rem)] font-black uppercase leading-[0.88] tracking-[-0.04em]">
                {pagesContent.create.hero.title}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-[var(--slot4-muted-text)]">
                {pagesContent.create.hero.description}
              </p>

            </aside>

            <form
              onSubmit={submit}
              className="border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--editable-border)] pb-5">
                <div>
                  <p className="editable-mono text-[10px] font-semibold uppercase tracking-[0.32em] text-[var(--slot4-muted-text)]">
                    Create {activeTask?.label || 'post'}
                  </p>
                  <h2 className="editable-display mt-2 text-3xl font-black uppercase tracking-[-0.03em]">
                    {pagesContent.create.formTitle}
                  </h2>
                </div>
              </div>

              <div className="mt-6 grid gap-4">
                <input
                  className={fieldClass}
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Post title"
                  required
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    className={fieldClass}
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    placeholder="Category"
                  />
                  <input
                    className={fieldClass}
                    value={url}
                    onChange={(event) => setUrl(event.target.value)}
                    placeholder="Website or source URL"
                  />
                </div>
                <input
                  className={fieldClass}
                  value={image}
                  onChange={(event) => setImage(event.target.value)}
                  placeholder="Featured image URL"
                />
                <textarea
                  className={`${fieldClass} min-h-28`}
                  value={summary}
                  onChange={(event) => setSummary(event.target.value)}
                  placeholder="Short summary"
                  required
                />
                <textarea
                  className={`${fieldClass} min-h-56`}
                  value={body}
                  onChange={(event) => setBody(event.target.value)}
                  placeholder="Main content, details, notes, or description"
                  required
                />
              </div>

              {created ? (
                <div className="mt-6 flex items-center gap-3 border border-[var(--slot4-accent)]/50 bg-[var(--slot4-accent)]/10 p-4 text-[var(--slot4-accent)]">
                  <CheckCircle2 className="h-5 w-5" />
                  <div>
                    <p className="editable-mono text-[11px] font-semibold uppercase tracking-[0.28em]">
                      {pagesContent.create.successTitle}
                    </p>
                    <p className="mt-1 text-sm text-[var(--slot4-page-text)]">{created.title}</p>
                  </div>
                </div>
              ) : null}

              <button
                type="submit"
                className="mt-6 inline-flex h-14 w-full items-center justify-center gap-3 border border-[var(--slot4-accent)] bg-[var(--slot4-accent)] px-6 text-[11px] font-black uppercase tracking-[0.32em] text-[var(--slot4-on-accent)] transition hover:brightness-90"
              >
                <Send className="h-4 w-4" /> {pagesContent.create.submitLabel}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
