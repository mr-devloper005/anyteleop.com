import Link from 'next/link'
import { ArrowUpRight, Clock3 } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { TaskKey } from '@/lib/site-config'
import { editableDesignContract as dc, editablePalette as pal } from '@/editable/layouts/design-contract'

export function getEditablePostImage(post?: SitePost | null) {
  const media = Array.isArray(post?.media) ? post?.media : []
  const mediaUrl = media.find((item) => typeof item?.url === 'string' && item.url)?.url
  const content = post?.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
  const images = Array.isArray(content.images) ? content.images : []
  const contentImage = images.find((url): url is string => typeof url === 'string' && Boolean(url))
  const logo = typeof content.logo === 'string' ? content.logo : ''
  return mediaUrl || contentImage || logo || '/placeholder.svg?height=900&width=1400'
}

export function toPlainText(value: unknown): string {
  if (typeof value !== 'string') return ''
  return value
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;/gi, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function getEditableExcerpt(post?: SitePost | null, limit = 150) {
  const content = post?.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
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

export function getEditableCategory(post?: SitePost | null) {
  const content = post?.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
  return (typeof content.category === 'string' && content.category) || post?.tags?.[0] || 'Featured'
}

export function postHref(task: TaskKey, post: SitePost, route = `/${task}`) {
  return `${route}/${post.slug}`
}

/* ------------------------------- Cards ------------------------------- */

// Full-bleed editorial cover: giant type over image with a lightning-yellow badge.
export function EditorialFeatureCard({ post, href, label = 'Cover story' }: { post: SitePost; href: string; label?: string }) {
  return (
    <Link
      href={href}
      className={`group relative block min-w-0 overflow-hidden border ${pal.border} ${dc.motion.lift}`}
    >
      <div className="relative min-h-[560px] p-6 sm:p-10 lg:min-h-[680px]">
        <img
          src={getEditablePostImage(post)}
          alt={post.title}
          className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-85"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,10,4,0.25),rgba(6,10,4,0.92))]" />
        <div className="relative z-10 flex h-full min-h-[500px] flex-col justify-between lg:min-h-[620px]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 bg-[var(--slot4-accent)] px-4 py-2 editable-mono text-[10px] font-black uppercase tracking-[0.36em] text-[var(--slot4-on-accent)]">
              {label}
            </span>
            <span className="editable-mono text-[10px] uppercase tracking-[0.32em] text-white/70">
              {getEditableCategory(post)}
            </span>
          </div>

          <div>
            <h3 className="editable-display text-[clamp(2.5rem,6.5vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.045em] text-white">
              {post.title}
            </h3>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
              {getEditableExcerpt(post, 210)}
            </p>
            <span className="mt-8 inline-flex items-center gap-3 border-b border-[var(--slot4-accent)] pb-1 text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--slot4-accent)]">
              Enter the story <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

// Photo-first rail card, used inside horizontally-scrolling rails.
export function RailPostCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className={`group ${dc.layout.minRailCard} block overflow-hidden ${dc.surface.card} ${dc.motion.lift}`}>
      <div className={`${dc.media.frame} aspect-[3/4]`}>
        <img
          src={getEditablePostImage(post)}
          alt={post.title}
          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 editable-mono border border-white/40 bg-black/40 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.28em] text-white backdrop-blur-md">
          No. {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="p-5">
        <p className="editable-mono text-[10px] font-semibold uppercase tracking-[0.32em] text-[var(--slot4-accent)]">
          {getEditableCategory(post)}
        </p>
        <h3 className={`editable-display mt-3 line-clamp-3 text-xl font-black uppercase leading-[1.05] tracking-[-0.02em] ${pal.pageText}`}>
          {post.title}
        </h3>
        <p className={`mt-3 line-clamp-3 text-sm leading-6 ${pal.mutedText}`}>{getEditableExcerpt(post, 130)}</p>
      </div>
    </Link>
  )
}

// Editorial index list — big numbered row with a clock badge.
export function CompactIndexCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className={`group block min-w-0 border ${pal.border} bg-transparent p-5 transition hover:-translate-y-0.5 hover:border-[var(--slot4-accent)]`}>
      <div className="flex items-start gap-5">
        <span className="editable-display flex h-14 w-14 shrink-0 items-center justify-center border border-[var(--slot4-accent)]/60 text-lg font-black text-[var(--slot4-accent)]">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="min-w-0">
          <p className={`flex items-center gap-2 editable-mono text-[10px] font-semibold uppercase tracking-[0.32em] ${pal.accentText}`}>
            <Clock3 className="h-3.5 w-3.5" /> {getEditableCategory(post)}
          </p>
          <h3 className={`editable-display mt-3 line-clamp-2 text-xl font-black uppercase leading-[1.05] tracking-[-0.02em] ${pal.pageText}`}>
            {post.title}
          </h3>
          <p className={`mt-3 line-clamp-2 text-sm leading-6 ${pal.mutedText}`}>{getEditableExcerpt(post, 120)}</p>
        </div>
        <ArrowUpRight className="ml-auto h-5 w-5 shrink-0 text-[var(--slot4-muted-text)] transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--slot4-accent)]" />
      </div>
    </Link>
  )
}

// Horizontal editorial list card — image left, heading + read-more right.
export function ArticleListCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link
      href={href}
      className={`group grid min-w-0 gap-6 overflow-hidden border ${pal.border} p-4 transition hover:-translate-y-1 hover:border-[var(--slot4-accent)] sm:grid-cols-[280px_minmax(0,1fr)]`}
    >
      <div className={`${dc.media.frame} aspect-[4/3] sm:aspect-auto sm:min-h-[220px]`}>
        <img
          src={getEditablePostImage(post)}
          alt={post.title}
          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 editable-mono bg-[var(--slot4-accent)] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.28em] text-[var(--slot4-on-accent)]">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="flex min-w-0 flex-col justify-between p-2 sm:py-4 sm:pr-5">
        <div>
          <p className={`editable-mono text-[10px] font-semibold uppercase tracking-[0.32em] ${pal.accentText}`}>
            {getEditableCategory(post)}
          </p>
          <h2 className={`editable-display mt-3 line-clamp-3 text-[clamp(1.5rem,2.4vw,2rem)] font-black uppercase leading-[0.98] tracking-[-0.03em] ${pal.pageText}`}>
            {post.title}
          </h2>
          <p className={`mt-4 line-clamp-3 text-sm leading-7 ${pal.mutedText}`}>{getEditableExcerpt(post, 200)}</p>
        </div>
        <span className={`mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.32em] ${pal.accentText}`}>
          Open article <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
        </span>
      </div>
    </Link>
  )
}
