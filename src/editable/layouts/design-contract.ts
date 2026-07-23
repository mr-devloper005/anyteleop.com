import type { CSSProperties } from 'react'

/*
  Editorial dark-premium palette.

  Deep forest greens as the canvas, muted cream panels for editorial breaks,
  and a lightning-yellow accent that anchors CTA + eyebrow moments. Every UI
  file reads from these CSS variables — swap the values here to reskin the
  whole surface.
*/

export const editableRootStyle = {
  '--slot4-page-bg': '#0a1206',
  '--slot4-page-text': '#eef2e4',
  '--slot4-panel-bg': '#0f1e0a',
  '--slot4-surface-bg': '#122a0c',
  '--slot4-muted-text': '#a8b598',
  '--slot4-soft-muted-text': '#7d8b6c',
  '--slot4-accent': '#e1e100',
  '--slot4-accent-fill': '#e1e100',
  '--slot4-accent-soft': 'rgba(225,225,0,0.14)',
  '--slot4-on-accent': '#0a1206',
  '--slot4-dark-bg': '#050a03',
  '--slot4-dark-text': '#eef2e4',
  '--slot4-media-bg': '#1a3311',
  '--slot4-cream': '#f2ecdc',
  '--slot4-warm': '#0f1e0a',
  '--slot4-lavender': '#c9a6a1',
  '--slot4-gray': '#0f1e0a',
  '--slot4-body-gradient':
    'radial-gradient(1200px 800px at 82% -10%, rgba(144,184,0,0.09), transparent 60%), radial-gradient(1000px 700px at -10% 110%, rgba(38,98,16,0.16), transparent 60%)',

  /* Extra tokens the editorial sections consume for panel splits + big display type. */
  '--slot4-forest': '#063b00',
  '--slot4-leaf': '#266210',
  '--slot4-lime': '#90b800',
  '--slot4-flag': '#e1e100',
  '--slot4-clay': '#c96450',
  '--slot4-rose': '#c9a6a1',
  '--slot4-slate': '#7a8f92',

  '--editable-page-bg': '#0a1206',
  '--editable-page-text': '#eef2e4',
  '--editable-container': '1440px',
  '--editable-border': 'rgba(238,242,228,0.14)',
  '--editable-nav-bg': 'rgba(10,18,6,0.7)',
  '--editable-nav-text': '#eef2e4',
  '--editable-nav-active': '#e1e100',
  '--editable-nav-active-text': '#0a1206',
  '--editable-cta-bg': '#e1e100',
  '--editable-cta-text': '#0a1206',
  '--editable-search-bg': '#0f1e0a',
  '--editable-footer-bg': '#050a03',
  '--editable-footer-text': '#eef2e4',
} as CSSProperties

export const editablePalette = {
  pageBg: 'bg-[var(--slot4-page-bg)]',
  pageText: 'text-[var(--slot4-page-text)]',
  panelBg: 'bg-[var(--slot4-panel-bg)]',
  panelText: 'text-[var(--slot4-page-text)]',
  surfaceBg: 'bg-[var(--slot4-surface-bg)]',
  surfaceText: 'text-[var(--slot4-page-text)]',
  mutedText: 'text-[var(--slot4-muted-text)]',
  softMutedText: 'text-[var(--slot4-soft-muted-text)]',
  accentText: 'text-[var(--slot4-accent)]',
  accentBg: 'bg-[var(--slot4-accent-fill)]',
  accentSoftBg: 'bg-[var(--slot4-accent-soft)]',
  accentSoftText: 'text-[var(--slot4-accent-soft)]',
  onAccentText: 'text-[var(--slot4-on-accent)]',
  darkBg: 'bg-[var(--slot4-dark-bg)]',
  darkText: 'text-[var(--slot4-dark-text)]',
  mediaBg: 'bg-[var(--slot4-media-bg)]',
  creamBg: 'bg-[var(--slot4-cream)]',
  warmBg: 'bg-[var(--slot4-warm)]',
  lavenderBg: 'bg-[var(--slot4-lavender)]',
  grayBg: 'bg-[var(--slot4-gray)]',
  border: 'border-[var(--editable-border)]',
  darkBorder: 'border-white/10',
  shadow: 'shadow-[0_18px_60px_rgba(0,0,0,0.45)]',
  shadowStrong: 'shadow-[0_32px_120px_rgba(0,0,0,0.55)]',
  overlay: 'bg-[linear-gradient(180deg,rgba(6,10,4,0.05),rgba(6,10,4,0.82))]',
} as const

export const editableDesignContract = {
  shell: {
    page: `min-h-screen ${editablePalette.pageBg} ${editablePalette.pageText}`,
    section: 'mx-auto w-full max-w-[var(--editable-container)] px-5 sm:px-8 lg:px-12',
    sectionY: 'py-16 sm:py-24 lg:py-28',
  },
  layout: {
    safeGrid: 'grid gap-6 md:grid-cols-2 xl:grid-cols-3',
    featureGrid: 'grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center',
    rail: 'flex snap-x gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
    minRailCard: 'w-[260px] shrink-0 snap-start sm:w-[300px]',
  },
  type: {
    eyebrow: 'text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--slot4-accent)]',
    heroTitle:
      'editable-display text-[clamp(3rem,9vw,7.5rem)] font-black uppercase leading-[0.88] tracking-[-0.04em]',
    sectionTitle:
      'editable-display text-[clamp(2.25rem,5.5vw,4.75rem)] font-black uppercase leading-[0.92] tracking-[-0.03em]',
    body: 'text-[15px] leading-[1.75]',
  },
  surface: {
    card: 'rounded-none border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)]',
    soft: 'rounded-none border border-[var(--editable-border)] bg-[var(--slot4-panel-bg)]',
    dark: 'rounded-none bg-[var(--slot4-dark-bg)] text-[var(--slot4-dark-text)] shadow-[0_32px_120px_rgba(0,0,0,0.6)]',
  },
  button: {
    primary:
      'inline-flex items-center justify-center gap-2 rounded-none bg-[var(--slot4-accent-fill)] px-7 py-4 text-[11px] font-black uppercase tracking-[0.28em] text-[var(--slot4-on-accent)] transition hover:brightness-95 active:scale-[0.98]',
    secondary:
      'inline-flex items-center justify-center gap-2 rounded-none border border-[var(--editable-border)] bg-transparent px-7 py-4 text-[11px] font-black uppercase tracking-[0.28em] text-[var(--slot4-page-text)] transition hover:border-[var(--slot4-accent)] hover:text-[var(--slot4-accent)] active:scale-[0.98]',
    accent:
      'inline-flex items-center justify-center gap-2 rounded-none bg-[var(--slot4-accent-fill)] px-7 py-4 text-[11px] font-black uppercase tracking-[0.28em] text-[var(--slot4-on-accent)] transition hover:brightness-95 active:scale-[0.98]',
  },
  media: {
    frame: 'relative overflow-hidden bg-[var(--slot4-media-bg)]',
    ratio: 'aspect-[4/5]',
  },
  motion: {
    lift: 'transition duration-500 hover:-translate-y-1 hover:shadow-[0_28px_80px_rgba(0,0,0,0.55)]',
    fade: 'transition duration-300 hover:opacity-80',
  },
} as const

export const aiLayoutRules = [
  'Change the palette in editableRootStyle first; every section consumes those CSS variables.',
  'Keep hero + section shells in HomeSections.tsx so the full home experience is redesignable in one file.',
  'Prefer split-color panels and oversized display type over rounded card grids.',
  'Keep post fetching intact; never replace posts with mock arrays.',
  'Use postHref() for every post link so task-specific routes keep working.',
] as const
