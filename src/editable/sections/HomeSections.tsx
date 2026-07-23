import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Building2,
  FileText,
  Image as ImageIcon,
  Megaphone,
  Search,
  UserRound,
} from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { getEditablePostImage, postHref, toPlainText } from '@/editable/cards/PostCards'
import { EditableHeroCollage } from '@/editable/sections/EditableHeroCollage'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const taskIcon: Record<TaskKey, typeof FileText> = {
  article: FileText,
  listing: Building2,
  classified: Megaphone,
  image: ImageIcon,
  sbm: Bookmark,
  pdf: FileText,
  profile: UserRound,
}

function taskLabel(task: TaskKey) {
  return SITE_CONFIG.tasks.find((item) => item.key === task)?.label || task
}

function getExcerpt(post?: SitePost | null, limit = 130) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  const raw =
    (typeof content.description === 'string' && content.description) ||
    (typeof content.summary === 'string' && content.summary) ||
    (typeof post?.summary === 'string' && post.summary) ||
    (typeof content.body === 'string' && content.body) ||
    (typeof content.excerpt === 'string' && content.excerpt) ||
    ''
  const clean = toPlainText(raw)
  return clean.length > limit ? `${clean.slice(0, limit).trim()}...` : clean
}

function categoryOf(post?: SitePost | null) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  return (typeof content.category === 'string' && content.category) || post?.tags?.[0] || ''
}

function dedupePosts(posts: SitePost[]) {
  const seen = new Set<string>()
  const out: SitePost[] = []
  for (const post of posts) {
    const key = post.slug || post.id || post.title
    if (!key || seen.has(key)) continue
    seen.add(key)
    out.push(post)
  }
  return out
}

function latestPostImages(posts: SitePost[], max = 6) {
  const seen = new Set<string>()
  const out: string[] = []
  for (const post of posts) {
    const img = getEditablePostImage(post)
    if (!img || img.includes('placeholder') || seen.has(img)) continue
    seen.add(img)
    out.push(img)
    if (out.length >= max) break
  }
  return out
}

const container = 'mx-auto w-full max-w-[var(--editable-container)] px-5 sm:px-8 lg:px-12'

/* ============================== Hero ============================== */
export function EditableHomeHero({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
  const heroImages = latestPostImages(pool)
  const heroTitle = pagesContent.home.hero.title?.join(' ') || `Discover the best of ${SITE_CONFIG.name}`
  const featurePost = pool[0]
  const bigCounter = String(pool.length).padStart(3, '0')

  return (
    <section className="relative -mt-24 min-h-[860px] overflow-hidden bg-[var(--slot4-page-bg)] sm:-mt-28 lg:min-h-[940px]">
      {/* Photo collage on the right half */}
      <div className="absolute inset-y-0 right-0 hidden w-[54%] lg:block">
        <div className="absolute inset-0">
          <EditableHeroCollage images={heroImages} />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--slot4-page-bg)_0%,rgba(10,18,6,0.35)_38%,transparent_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,18,6,0.15)_0%,transparent_35%,rgba(10,18,6,0.6)_100%)]" />
      </div>

      {/* Mobile hero image */}
      <div className="absolute inset-0 lg:hidden">
        <EditableHeroCollage images={heroImages.slice(0, 2)} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,18,6,0.55)_0%,rgba(10,18,6,0.35)_45%,var(--slot4-page-bg)_100%)]" />
      </div>

      {/* Number ticker column, echoes the reference ruler */}
      <div className="absolute right-6 top-40 hidden flex-col gap-3 text-right editable-mono text-xs tracking-[0.24em] text-[var(--slot4-accent)] lg:flex">
        {['000', '200', '400', '600', '800', bigCounter].map((n) => (
          <span key={n} className="opacity-70">
            {n}
          </span>
        ))}
      </div>

      <div className={`relative flex min-h-[860px] flex-col justify-end pb-16 pt-40 lg:min-h-[940px] lg:pt-48 ${container}`}>
        <div className="max-w-4xl">
          <div className="mb-8 flex items-center gap-4">
            <span className="editable-mono text-[10px] font-semibold uppercase tracking-[0.42em] text-[var(--slot4-accent)]">
              {pagesContent.home.hero.badge || `Est. ${new Date().getUTCFullYear()}`}
            </span>
            <span className="h-px flex-1 max-w-[80px] bg-[var(--slot4-accent)]/60" />
            <span className="editable-mono text-[10px] uppercase tracking-[0.32em] text-[var(--slot4-muted-text)]">
              Vol. 01
            </span>
          </div>

          <h1 className="editable-display text-[clamp(3rem,10vw,8.5rem)] font-black uppercase leading-[0.86] tracking-[-0.045em] text-[var(--slot4-page-text)]">
            {heroTitle}
          </h1>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <p className="editable-serif max-w-2xl text-[clamp(1.15rem,1.8vw,1.55rem)] leading-[1.45] text-[var(--slot4-page-text)]/90">
              {pagesContent.home.hero.description}
            </p>

            <form action="/search" className="w-full max-w-md justify-self-start lg:justify-self-end">
              <label className="flex items-end gap-3 border-b border-[var(--slot4-accent)]/60 pb-3">
                <Search className="h-5 w-5 shrink-0 text-[var(--slot4-accent)]" />
                <input
                  name="q"
                  placeholder={pagesContent.home.hero.searchPlaceholder || 'Search stories, photos, listings…'}
                  className="min-w-0 flex-1 bg-transparent text-sm text-[var(--slot4-page-text)] outline-none placeholder:text-[var(--slot4-muted-text)]"
                />
                <button
                  type="submit"
                  className="editable-mono text-[10px] font-semibold uppercase tracking-[0.32em] text-[var(--slot4-page-text)] transition hover:text-[var(--slot4-accent)]"
                >
                  Search →
                </button>
              </label>
            </form>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Link
              href={primaryRoute}
              className="inline-flex items-center gap-3 bg-[var(--slot4-accent)] px-7 py-4 text-[11px] font-black uppercase tracking-[0.32em] text-[var(--slot4-on-accent)] transition hover:brightness-90"
            >
              Enter the archive <ArrowUpRight className="h-4 w-4" />
            </Link>
            {featurePost ? (
              <Link
                href={postHref(primaryTask, featurePost, primaryRoute)}
                className="inline-flex items-center gap-3 border border-[var(--slot4-page-text)]/40 px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--slot4-page-text)] transition hover:border-[var(--slot4-accent)] hover:text-[var(--slot4-accent)]"
              >
                Cover story <ArrowRight className="h-4 w-4" />
              </Link>
            ) : null}
          </div>
        </div>

        {/* Bottom ruler line */}
        <div className="mt-16 flex items-center gap-6 text-[10px] editable-mono uppercase tracking-[0.36em] text-[var(--slot4-muted-text)]">
          <span className="text-[var(--slot4-accent)]">↓ Scroll</span>
          <span className="ruler-mark h-3 flex-1" />
          <span>{taskLabel(primaryTask)} · Latest</span>
        </div>
      </div>
    </section>
  )
}

/* ==================== Category / Sphères d'innovation ==================== */
const sphereTones = [
  { bg: 'var(--slot4-forest)', fg: '#eef2e4', accent: 'var(--slot4-flag)' },
  { bg: 'var(--slot4-clay)', fg: '#1a0d08', accent: '#0a1206' },
  { bg: 'var(--slot4-rose)', fg: '#1a0d08', accent: '#0a1206' },
  { bg: 'var(--slot4-slate)', fg: '#0a1206', accent: 'var(--slot4-flag)' },
  { bg: 'var(--slot4-lime)', fg: '#0a1206', accent: '#063b00' },
  { bg: 'var(--slot4-cream)', fg: '#1a0d08', accent: 'var(--slot4-clay)' },
]

export function EditableStoryRail({ primaryTask: _primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const categories = SITE_CONFIG.tasks.filter((task) => task.enabled)
  if (!categories.length) return null

  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])

  return (
    <section className="relative border-t border-[var(--editable-border)] bg-[var(--slot4-page-bg)]">
      <div className={`py-20 sm:py-28 ${container}`}>
        <div className="flex flex-col gap-4 border-b border-[var(--editable-border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="editable-mono text-[11px] font-semibold uppercase tracking-[0.36em] text-[var(--slot4-muted-text)]">
            Sphères d'exploration
          </p>
          <Link
            href={primaryRoute}
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--slot4-accent)] hover:brightness-110"
          >
            All chapters <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-0 border-l border-[var(--editable-border)] sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((task, index) => {
            const Icon = taskIcon[task.key] || FileText
            const tone = sphereTones[index % sphereTones.length]
            const sample = pool.find((post) => {
              const cat = (post?.content && (post.content as Record<string, unknown>).category) as string | undefined
              return cat && cat.toLowerCase().includes(task.label.toLowerCase())
            }) || pool[index] || pool[0]
            return (
              <Link
                key={task.key}
                href={task.route}
                className="group relative flex min-h-[360px] flex-col justify-between overflow-hidden border-b border-r border-[var(--editable-border)] p-8 transition"
                style={{ backgroundColor: tone.bg, color: tone.fg }}
              >
                {sample ? (
                  <img
                    src={getEditablePostImage(sample)}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover opacity-0 mix-blend-luminosity transition duration-700 group-hover:opacity-40"
                    loading="lazy"
                  />
                ) : null}
                <div className="relative flex items-start justify-between gap-4">
                  <span
                    className="editable-mono text-[10px] font-semibold uppercase tracking-[0.4em]"
                    style={{ color: tone.accent }}
                  >
                    Ch. {String(index + 1).padStart(2, '0')}
                  </span>
                  <Icon className="h-6 w-6 opacity-60 transition group-hover:opacity-100" />
                </div>
                <div className="relative">
                  <h3 className="editable-display text-[clamp(2rem,3.6vw,3rem)] font-black uppercase leading-[0.9] tracking-[-0.03em]">
                    {task.label}
                  </h3>
                  <p className="mt-4 max-w-[28ch] text-sm leading-6 opacity-85">
                    {sample ? getExcerpt(sample, 110) : 'Fresh discoveries and moments worth a slow read.'}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] transition group-hover:translate-x-2">
                    Enter <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ==================== Editorial split (image ↔ text) ==================== */
export function EditableMagazineSplit({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
  const feature = pool[0]
  const support = pool.slice(1, 4)
  if (!feature) return null

  return (
    <section className="relative border-t border-[var(--editable-border)]">
      {/* Rose editorial header panel that hugs the title */}
      <div className="bg-[var(--slot4-rose)]">
        <div className={`py-20 sm:py-24 ${container}`}>
          <p className="editable-mono text-[10px] font-semibold uppercase tracking-[0.36em] text-[var(--slot4-forest)]">
            This issue's cover
          </p>
          <h2 className="editable-display mt-6 line-clamp-3 max-w-6xl text-[clamp(2rem,5.2vw,4.75rem)] font-black uppercase leading-[0.92] tracking-[-0.035em] text-[#0a1206]">
            {feature.title}
          </h2>
        </div>
      </div>

      <div className="bg-[var(--slot4-forest)] pb-24 pt-16 text-[var(--slot4-page-text)]">
        <div className={container}>
          <div className="grid gap-12 lg:grid-cols-[420px_minmax(0,1fr)]">
            <Link
              href={postHref(primaryTask, feature, primaryRoute)}
              className="group relative block aspect-[3/4] overflow-hidden border border-[var(--editable-border)]"
            >
              <img
                src={getEditablePostImage(feature)}
                alt={feature.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.7))] p-5 text-white">
                <span className="editable-mono text-[10px] uppercase tracking-[0.28em] text-white/80">
                  {categoryOf(feature) || 'Featured'}
                </span>
                <ArrowUpRight className="h-5 w-5" />
              </div>
            </Link>

            <div className="flex flex-col justify-between gap-10">
              <p className="max-w-2xl text-base leading-[1.75] text-[var(--slot4-page-text)]/85 sm:text-lg">
                {getExcerpt(feature, 380)}
              </p>

              <div className="grid gap-6 sm:grid-cols-3">
                {support.map((post, index) => (
                  <Link
                    key={post.id || post.slug}
                    href={postHref(primaryTask, post, primaryRoute)}
                    className="group flex flex-col gap-4 border-t border-[var(--editable-border)] pt-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="editable-mono text-[10px] uppercase tracking-[0.28em] text-[var(--slot4-accent)]">
                        {String(index + 1).padStart(2, '0')} · {categoryOf(post) || 'Read'}
                      </span>
                      <ArrowUpRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100" />
                    </div>
                    <h3 className="editable-display text-lg font-black uppercase leading-[1.05] tracking-[-0.02em] transition group-hover:text-[var(--slot4-accent)]">
                      {post.title}
                    </h3>
                    <p className="line-clamp-3 text-sm leading-6 text-[var(--slot4-muted-text)]">
                      {getExcerpt(post, 130)}
                    </p>
                  </Link>
                ))}
              </div>

              <Link
                href={primaryRoute}
                className="inline-flex w-fit items-center gap-3 bg-[var(--slot4-accent)] px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.28em] text-[var(--slot4-on-accent)] transition hover:brightness-95"
              >
                Read the issue <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ==================== Time collections (editorial index) ==================== */
const sectionCopy: Record<string, { eyebrow: string; title: string; tone: string; fg: string; accent: string }> = {
  spotlight: {
    eyebrow: 'Fresh this week',
    title: 'New in the last 7 days',
    tone: 'var(--slot4-page-bg)',
    fg: 'var(--slot4-page-text)',
    accent: 'var(--slot4-flag)',
  },
  browse: {
    eyebrow: 'Momentum',
    title: 'Popular this month',
    tone: 'var(--slot4-lime)',
    fg: '#0a1206',
    accent: 'var(--slot4-forest)',
  },
  index: {
    eyebrow: 'From the vault',
    title: 'Evergreen archive',
    tone: 'var(--slot4-cream)',
    fg: '#1a0d08',
    accent: 'var(--slot4-clay)',
  },
}

function EditorialCard({
  post,
  href,
  index,
  variant,
  fg,
  accent,
}: {
  post: SitePost
  href: string
  index: number
  variant: 'featured' | 'photo' | 'text' | 'compact'
  fg: string
  accent: string
}) {
  const image = getEditablePostImage(post)
  const category = categoryOf(post)

  if (variant === 'featured') {
    return (
      <Link
        href={href}
        className="group relative col-span-full flex min-h-[440px] flex-col justify-end overflow-hidden border border-[var(--editable-border)] p-6 sm:col-span-2 sm:p-8"
      >
        <img
          src={image}
          alt={post.title}
          className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-80"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_20%,rgba(0,0,0,0.85))]" />
        <div className="relative">
          <span
            className="editable-mono text-[10px] font-semibold uppercase tracking-[0.36em]"
            style={{ color: accent }}
          >
            No. {String(index + 1).padStart(2, '0')} · {category || 'Cover'}
          </span>
          <h3 className="editable-display mt-4 max-w-2xl text-[clamp(1.8rem,3.4vw,3rem)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-white">
            {post.title}
          </h3>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-white/85">{getExcerpt(post, 190)}</p>
          <span className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-white transition group-hover:text-[var(--slot4-accent)]">
            Open story <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Link>
    )
  }

  if (variant === 'photo') {
    return (
      <Link
        href={href}
        className="group flex flex-col overflow-hidden border border-[var(--editable-border)] transition hover:-translate-y-1"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-[var(--slot4-media-bg)]">
          <img
            src={image}
            alt={post.title}
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]"
          />
          <span
            className="absolute left-4 top-4 editable-mono border border-white/30 bg-black/50 px-3 py-1.5 text-[10px] uppercase tracking-[0.28em] text-white backdrop-blur-md"
          >
            {category || 'Photo'}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5" style={{ color: fg }}>
          <span className="editable-mono text-[10px] uppercase tracking-[0.32em] opacity-70">
            No. {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="editable-display mt-3 text-lg font-black uppercase leading-[1.05] tracking-[-0.02em]">
            {post.title}
          </h3>
          <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 opacity-80">{getExcerpt(post, 130)}</p>
        </div>
      </Link>
    )
  }

  if (variant === 'text') {
    return (
      <Link
        href={href}
        className="group flex min-h-[300px] flex-col justify-between border border-[var(--editable-border)] p-6 transition hover:-translate-y-1"
        style={{ backgroundColor: 'transparent', color: fg }}
      >
        <div>
          <span
            className="editable-mono text-[10px] font-semibold uppercase tracking-[0.36em]"
            style={{ color: accent }}
          >
            {category || 'Read'}
          </span>
          <h3 className="editable-display mt-6 text-[clamp(1.5rem,2.6vw,2.25rem)] font-black uppercase leading-[0.95] tracking-[-0.03em]">
            {post.title}
          </h3>
        </div>
        <div>
          <p className="line-clamp-4 max-w-md text-sm leading-6 opacity-85">{getExcerpt(post, 180)}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] opacity-90 transition group-hover:translate-x-1">
            Read <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Link>
    )
  }

  // compact — horizontal
  return (
    <Link
      href={href}
      className="group flex items-start gap-4 border border-[var(--editable-border)] p-4 transition hover:-translate-y-0.5"
      style={{ color: fg }}
    >
      <div className="relative h-24 w-24 shrink-0 overflow-hidden bg-[var(--slot4-media-bg)]">
        <img
          src={image}
          alt={post.title}
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="min-w-0 flex-1">
        <span className="editable-mono text-[10px] uppercase tracking-[0.28em]" style={{ color: accent }}>
          #{String(index + 1).padStart(2, '0')} · {category || 'Note'}
        </span>
        <h3 className="editable-display mt-2 line-clamp-2 text-base font-black uppercase leading-[1.1] tracking-[-0.01em]">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-xs leading-5 opacity-75">{getExcerpt(post, 110)}</p>
      </div>
    </Link>
  )
}

export function EditableTimeCollections({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const sections =
    timeSections.length > 0
      ? timeSections
      : ([
          { key: 'spotlight', posts: posts.slice(0, 8), href: primaryRoute },
          { key: 'browse', posts: posts.slice(8, 16), href: primaryRoute },
          { key: 'index', posts: posts.slice(16, 24), href: primaryRoute },
        ] as Pick<HomeTimeSection, 'key' | 'posts' | 'href'>[])

  const visible = sections.filter((section) => section.posts.length)
  if (!visible.length) return null

  return (
    <>
      {visible.map((section, sectionIndex) => {
        const copy = sectionCopy[section.key] || {
          eyebrow: 'Discover',
          title: 'More to explore',
          tone: 'var(--slot4-page-bg)',
          fg: 'var(--slot4-page-text)',
          accent: 'var(--slot4-flag)',
        }
        const items = section.posts.slice(0, 8)
        return (
          <section
            key={`${section.key}-${sectionIndex}`}
            className="border-t border-[var(--editable-border)]"
            style={{ backgroundColor: copy.tone, color: copy.fg }}
          >
            <div className={`py-20 sm:py-28 ${container}`}>
              <div className="flex flex-col gap-6 border-b border-[var(--editable-border)] pb-8 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p
                    className="editable-mono text-[10px] font-semibold uppercase tracking-[0.42em]"
                    style={{ color: copy.accent }}
                  >
                    {copy.eyebrow} · Issue No. {String(sectionIndex + 1).padStart(2, '0')}
                  </p>
                  <h2 className="editable-display mt-4 text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.92] tracking-[-0.03em]">
                    {copy.title}
                  </h2>
                </div>
                <Link
                  href={section.href || primaryRoute}
                  className="inline-flex shrink-0 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.32em] transition hover:opacity-70"
                  style={{ color: copy.accent }}
                >
                  See the full run <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((post, index) => {
                  const href = postHref(primaryTask, post, primaryRoute)
                  const variant =
                    index === 0
                      ? 'featured'
                      : index % 4 === 1
                      ? 'photo'
                      : index % 4 === 2
                      ? 'text'
                      : 'compact'
                  return (
                    <EditorialCard
                      key={post.id || post.slug}
                      post={post}
                      href={href}
                      index={index}
                      variant={variant as 'featured' | 'photo' | 'text' | 'compact'}
                      fg={copy.fg}
                      accent={copy.accent}
                    />
                  )
                })}
              </div>
            </div>
          </section>
        )
      })}
    </>
  )
}

/* ========================= Closing manifesto CTA ========================= */
export function EditableHomeCta() {
  return (
    <section id="get-app" className="relative scroll-mt-24 overflow-hidden border-t border-[var(--editable-border)] bg-[var(--slot4-page-bg)]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-[var(--slot4-lime)]/12 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-[500px] w-[500px] rounded-full bg-[var(--slot4-accent)]/12 blur-[140px]" />
      </div>
      <div className={`relative grid gap-14 py-24 sm:py-32 lg:grid-cols-[1.4fr_0.8fr] lg:items-end ${container}`}>
        <div>
          <p className="editable-mono text-[10px] font-semibold uppercase tracking-[0.42em] text-[var(--slot4-accent)]">
            Manifesto · No. 04
          </p>
          <h2 className="editable-display mt-6 text-[clamp(2.5rem,7.5vw,6.5rem)] font-black uppercase leading-[0.88] tracking-[-0.045em] text-[var(--slot4-page-text)]">
            Got something worth sharing?
          </h2>
          <p className="editable-serif mt-8 max-w-2xl text-[clamp(1.1rem,1.6vw,1.4rem)] leading-[1.5] text-[var(--slot4-page-text)]/80">
            Publish a story, drop a listing, share a photograph. Every submission threads into the wider
            archive and reaches readers who came here for exactly this.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <Link
            href="/create"
            className="group flex items-center justify-between border border-[var(--slot4-accent)] bg-[var(--slot4-accent)] px-8 py-5 text-[11px] font-black uppercase tracking-[0.32em] text-[var(--slot4-on-accent)] transition hover:brightness-90"
          >
            Submit your post
            <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
          <Link
            href="/contact"
            className="group flex items-center justify-between border border-[var(--slot4-page-text)]/30 px-8 py-5 text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--slot4-page-text)] transition hover:border-[var(--slot4-accent)] hover:text-[var(--slot4-accent)]"
          >
            Talk to the editors
            <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
