import type { CSSProperties } from 'react'
import type { TaskKey } from '@/lib/site-config'

/*
  Dark-premium editorial task surfaces.

  Every task (archive + detail) inherits one cohesive identity: deep forest
  canvas, warm cream/olive editorial accents, lightning-yellow highlight and
  oversized playful display type. Per-task kicker + note still vary so each
  section keeps its own voice.
*/

export type TaskTheme = {
  kicker: string
  note: string
  dark: boolean
  fontDisplay: string
  fontBody: string
  bg: string
  surface: string
  raised: string
  text: string
  muted: string
  line: string
  accent: string
  accentSoft: string
  onAccent: string
  glow: string
  radius: string
}

const DISPLAY_FONT = "'Bricolage Grotesque', 'Space Grotesk', system-ui, sans-serif"
const BODY_FONT = "'Space Grotesk', system-ui, -apple-system, 'Helvetica Neue', Arial, sans-serif"

const base = {
  dark: true,
  fontDisplay: DISPLAY_FONT,
  fontBody: BODY_FONT,
  bg: '#0a1206',
  surface: '#0f1e0a',
  raised: '#122a0c',
  text: '#eef2e4',
  muted: '#a8b598',
  line: 'rgba(238,242,228,0.16)',
  accent: '#e1e100',
  accentSoft: 'rgba(225,225,0,0.16)',
  onAccent: '#0a1206',
  glow: 'rgba(225,225,0,0.14)',
  radius: '0px',
} satisfies Omit<TaskTheme, 'kicker' | 'note'>

export const taskThemes: Record<TaskKey, TaskTheme> = {
  article: { ...base, kicker: 'Longform', note: 'Slow-read features, essays and reported stories.' },
  listing: { ...base, kicker: 'Directory', note: 'Places, businesses and rooms worth knowing about.' },
  classified: { ...base, kicker: 'Marketplace', note: 'Fresh offers and items ready to move.' },
  image: { ...base, kicker: 'Visuals', note: 'A cinematic feed of standout photography.' },
  sbm: { ...base, kicker: 'Bookmarks', note: 'Links, references and resources worth saving.' },
  pdf: { ...base, kicker: 'Documents', note: 'Downloadable guides, decks and references.' },
  profile: { ...base, kicker: 'People', note: 'Makers, teams and the humans behind the work.' },
}

export function getTaskTheme(task: TaskKey): TaskTheme {
  return taskThemes[task] || taskThemes.article
}

export function taskThemeStyle(task: TaskKey): CSSProperties {
  const t = getTaskTheme(task)
  return {
    '--tk-bg': t.bg,
    '--tk-surface': t.surface,
    '--tk-raised': t.raised,
    '--tk-text': t.text,
    '--tk-muted': t.muted,
    '--tk-line': t.line,
    '--tk-accent': t.accent,
    '--tk-accent-soft': t.accentSoft,
    '--tk-on-accent': t.onAccent,
    '--tk-glow': t.glow,
    '--tk-radius': t.radius,
    '--slot4-accent': t.accent,
    '--slot4-accent-fill': t.accent,
    '--editable-font-display': t.fontDisplay,
    '--editable-font-body': t.fontBody,
    fontFamily: t.fontBody,
  } as CSSProperties
}
