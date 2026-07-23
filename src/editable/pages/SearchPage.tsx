import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Filter, Search } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo'
import { fetchSiteFeed } from '@/lib/site-connector'
import { getPostTaskKey } from '@/lib/task-data'
import { getMockPostsForTask } from '@/lib/mock-posts'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import type { SitePost } from '@/lib/site-connector'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { toPlainText } from '@/editable/cards/PostCards'
import { pagesContent } from '@/editable/content/pages.content'

export const revalidate = 3

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: '/search',
    title: pagesContent.search.metadata.title,
    description: pagesContent.search.metadata.description,
  })
}

const container = 'mx-auto w-full max-w-[var(--editable-container)] px-5 sm:px-8 lg:px-12'

const stripHtml = (value: string) => value.replace(/<[^>]*>/g, ' ')
const compactText = (value: unknown) =>
  typeof value === 'string' ? stripHtml(value).replace(/\s+/g, ' ').trim().toLowerCase() : ''
const getContent = (post: SitePost) =>
  post.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
const getImage = (post: SitePost) => {
  const content = getContent(post)
  const media = Array.isArray(post.media)
    ? post.media.find((item) => typeof item?.url === 'string')?.url
    : ''
  const images = Array.isArray(content.images)
    ? (content.images.find((item) => typeof item === 'string') as string | undefined)
    : ''
  return (
    media ||
    compactRaw(content.featuredImage) ||
    compactRaw(content.image) ||
    compactRaw(content.thumbnail) ||
    images ||
    ''
  )
}
const compactRaw = (value: unknown) => (typeof value === 'string' ? value.trim() : '')
const summaryOf = (post: SitePost) => {
  const content = getContent(post)
  return toPlainText(
    (typeof post.summary === 'string' && post.summary) ||
      compactRaw(content.description) ||
      compactRaw(content.excerpt) ||
      compactRaw(content.body) ||
      '',
  )
}

const matches = (post: SitePost, query: string, category: string, task: string) => {
  const content = getContent(post)
  const typeText = compactText(content.type)
  if (typeText === 'comment') return false
  const derivedTask = getPostTaskKey(post) || typeText
  if (task && derivedTask !== task) return false
  const categoryText = compactText(content.category)
  const tagsText = compactText(Array.isArray(post.tags) ? post.tags.join(' ') : '')
  if (category && !(categoryText || tagsText).includes(category)) return false
  if (!query) return true
  return [
    post.title,
    post.summary,
    content.description,
    content.body,
    content.excerpt,
    content.category,
    Array.isArray(post.tags) ? post.tags.join(' ') : '',
  ].some((value) => compactText(value).includes(query))
}

const fieldClass =
  'w-full min-w-0 border border-[var(--editable-border)] bg-[var(--slot4-page-bg)]/60 px-4 py-3.5 text-sm font-medium text-[var(--slot4-page-text)] outline-none transition placeholder:text-[var(--slot4-muted-text)] focus:border-[var(--slot4-accent)] focus:bg-[var(--slot4-page-bg)]'

function SearchResultCard({ post, index }: { post: SitePost; index: number }) {
  const task = getPostTaskKey(post) as TaskKey | null
  const taskRoute = SITE_CONFIG.tasks.find((item) => item.key === task)?.route
  const href = `${taskRoute || `/${task || 'article'}`}/${post.slug}`
  const image = getImage(post)
  const summary = summaryOf(post)
  const taskLabel = SITE_CONFIG.tasks.find((item) => item.key === task)?.label || 'Post'
  const strong = index % 5 === 0

  return (
    <Link
      href={href}
      className={`group flex flex-col overflow-hidden border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] transition duration-500 hover:-translate-y-1 hover:border-[var(--slot4-accent)] ${
        strong ? 'md:col-span-2' : ''
      }`}
    >
      {image ? (
        <div className={`relative overflow-hidden bg-[var(--slot4-media-bg)] ${strong ? 'aspect-[16/7]' : 'aspect-[16/10]'}`}>
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,4,0.15)_0%,rgba(6,10,4,0.75)_100%)]" />
          <span className="absolute left-4 top-4 editable-mono border border-white/30 bg-black/40 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.28em] text-white backdrop-blur-md">
            {taskLabel}
          </span>
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {!image ? (
          <span className="inline-flex w-fit editable-mono border border-[var(--slot4-accent)]/60 bg-[var(--slot4-accent)]/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.28em] text-[var(--slot4-accent)]">
            {taskLabel}
          </span>
        ) : null}
        <h2 className="editable-display mt-4 line-clamp-3 text-[clamp(1.35rem,2.2vw,1.85rem)] font-black uppercase leading-[0.98] tracking-[-0.03em] text-[var(--slot4-page-text)]">
          {post.title}
        </h2>
        {summary ? (
          <p className="mt-4 line-clamp-3 flex-1 text-sm leading-6 text-[var(--slot4-muted-text)]">{summary}</p>
        ) : null}
        <span className="mt-6 inline-flex items-center gap-2 editable-mono text-[10px] font-semibold uppercase tracking-[0.32em] text-[var(--slot4-accent)]">
          Open result <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
        </span>
      </div>
    </Link>
  )
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams?: Promise<{ q?: string; category?: string; task?: string; master?: string }>
}) {
  const resolved = (await searchParams) || {}
  const query = (resolved.q || '').trim()
  const normalized = query.toLowerCase()
  const category = (resolved.category || '').trim().toLowerCase()
  const task = (resolved.task || '').trim().toLowerCase()
  const useMaster = resolved.master !== '0'
  const feed = await fetchSiteFeed(
    useMaster ? 1000 : 300,
    useMaster ? { fresh: true, category: category || undefined, task: task || undefined } : undefined,
  )
  const posts = feed?.posts?.length
    ? feed.posts
    : useMaster
    ? []
    : SITE_CONFIG.tasks.filter((item) => item.enabled).flatMap((item) => getMockPostsForTask(item.key))
  const results = posts
    .filter((post) => matches(post, normalized, category, task))
    .slice(0, normalized ? 80 : 36)
  const enabledTasks = SITE_CONFIG.tasks.filter((item) => item.enabled)

  return (
    <EditableSiteShell>
      <main className="min-h-screen bg-[var(--slot4-page-bg)] text-[var(--slot4-page-text)]">
        <section className={`py-12 sm:py-16 lg:py-20 ${container}`}>
          <div className="mb-10 flex items-end justify-between gap-4 border-b border-[var(--editable-border)] pb-6">
            <p className="editable-mono text-[10px] font-semibold uppercase tracking-[0.4em] text-[var(--slot4-accent)]">
              {pagesContent.search.hero.badge}
            </p>
            <span className="editable-mono text-[10px] uppercase tracking-[0.32em] text-[var(--slot4-muted-text)]">
              Master index
            </span>
          </div>

          <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h1 className="editable-display text-[clamp(2.5rem,6vw,5rem)] font-black uppercase leading-[0.88] tracking-[-0.04em]">
                {pagesContent.search.hero.title}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-[var(--slot4-muted-text)]">
                {pagesContent.search.hero.description}
              </p>
            </div>

            <form
              action="/search"
              className="self-end border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-5 sm:p-6"
            >
              <input type="hidden" name="master" value="1" />
              <label className="flex items-center gap-3 border-b border-[var(--slot4-accent)]/50 pb-3">
                <Search className="h-5 w-5 shrink-0 text-[var(--slot4-accent)]" />
                <input
                  name="q"
                  defaultValue={query}
                  placeholder={pagesContent.search.hero.placeholder}
                  className="min-w-0 flex-1 bg-transparent text-base font-medium text-[var(--slot4-page-text)] outline-none placeholder:text-[var(--slot4-muted-text)]"
                />
              </label>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="flex items-center gap-2 border border-[var(--editable-border)] bg-[var(--slot4-page-bg)]/60 px-4 py-3">
                  <Filter className="h-4 w-4 shrink-0 text-[var(--slot4-accent)]" />
                  <input
                    name="category"
                    defaultValue={category}
                    placeholder="Category"
                    className="min-w-0 flex-1 bg-transparent text-sm font-medium text-[var(--slot4-page-text)] outline-none placeholder:text-[var(--slot4-muted-text)]"
                  />
                </label>
                <select
                  name="task"
                  defaultValue={task}
                  className={`${fieldClass} appearance-none py-3`}
                >
                  <option value="">All content types</option>
                  {enabledTasks.map((item) => (
                    <option key={item.key} value={item.key}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="mt-4 inline-flex h-12 w-full items-center justify-center gap-3 border border-[var(--slot4-accent)] bg-[var(--slot4-accent)] px-6 text-[11px] font-black uppercase tracking-[0.32em] text-[var(--slot4-on-accent)] transition hover:brightness-90"
              >
                Search <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          <div className="mt-16 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--editable-border)] pb-6">
            <div>
              <p className="editable-mono text-[10px] font-semibold uppercase tracking-[0.36em] text-[var(--slot4-accent)]">
                {results.length} {results.length === 1 ? 'result' : 'results'}
              </p>
              <h2 className="editable-display mt-3 text-[clamp(1.75rem,3.4vw,2.75rem)] font-black uppercase leading-[0.95] tracking-[-0.03em]">
                {query ? `Results for "${query}"` : pagesContent.search.resultsTitle}
              </h2>
            </div>
            <Link
              href="/article"
              className="inline-flex items-center gap-2 border border-[var(--editable-border)] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--slot4-page-text)] transition hover:border-[var(--slot4-accent)] hover:text-[var(--slot4-accent)]"
            >
              Browse latest <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {results.length ? (
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {results.map((post, index) => (
                <SearchResultCard key={post.id || post.slug} post={post} index={index} />
              ))}
            </div>
          ) : (
            <div className="mt-8 border border-dashed border-[var(--editable-border)] bg-[var(--slot4-panel-bg)] p-14 text-center">
              <Search className="mx-auto h-8 w-8 text-[var(--slot4-accent)]" />
              <p className="editable-display mt-6 text-2xl font-black uppercase tracking-[-0.02em] text-[var(--slot4-page-text)]">
                No matching posts found.
              </p>
              <p className="mt-3 text-sm text-[var(--slot4-muted-text)]">
                Try a different keyword, content type, or category.
              </p>
            </div>
          )}
        </section>
      </main>
    </EditableSiteShell>
  )
}
