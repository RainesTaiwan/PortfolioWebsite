// Build-time Open Graph images (1200×630 PNG), one per page, so links pasted into
// LinkedIn / Slack / LINE show a card with the page's own title.
import type { APIRoute } from 'astro'
import fs from 'node:fs'
import { createRequire } from 'node:module'
import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'
import { problems } from '../../leetcode'
import { topics } from '../../cloud'
import { terms } from '../../wiki'
import { projects, profile } from '../../data/profile'
import j from '../../../content/journey.json'
import pit from '../../../content/pitfalls.json'
import { SITE } from '../../site.js'

const require = createRequire(import.meta.url)
const font = (w: number) => fs.readFileSync(require.resolve(`@fontsource/inter/files/inter-latin-${w}-normal.woff`))
const fonts = [
  { name: 'Inter', data: font(400), weight: 400 as const, style: 'normal' as const },
  { name: 'Inter', data: font(700), weight: 700 as const, style: 'normal' as const }
]

type Card = { kicker: string; title: string; sub: string; badge?: string }
const done = j.days.filter((d) => d.day <= j.doneUntil).length

function cards(): Record<string, Card> {
  const c: Record<string, Card> = {
    home: { kicker: `${profile.title.en} · ${profile.stack.join(' · ')}`, title: `Hi, I'm ${profile.name}.`, sub: (profile as any).tagline.en },
    journey: { kicker: 'Road to an Offer', title: 'Goal: get an offer', sub: `${done} / ${j.days.length} days done · Updated until I get an offer` },
    leetcode: { kicker: 'LeetCode Visual Notes', title: `${Object.keys(problems).length} problems, step by step`, sub: 'Interactive walkthroughs of each Python solution, grouped by data structure.' },
    flashcards: { kicker: 'Road to an Offer', title: 'Flashcards', sub: `Spaced repetition for ${Object.keys(problems).length} LeetCode problems and ${pit.items.length} pitfalls — Anki-style, in the browser.` },
    pitfalls: { kicker: 'Road to an Offer', title: 'Pitfalls I hit', sub: `${pit.items.length} real mistakes, told as STAR: situation, action, result, and what I'd do next time.` }
  }
  for (const p of Object.values(problems) as any[]) {
    c[`leetcode/${p.num}`] = { kicker: `LeetCode ${p.num}`, title: p.title, sub: p.tags.join(' · '), badge: p.difficulty }
  }
  c['cloud'] = { kicker: 'Road to an Offer · Track B', title: 'Cloud & AI Notes', sub: `${topics.length} topics on Google Cloud: Cloud Run, IAM, compliance, Vertex AI, RAG, hybrid search.` }
  c['cloud/flashcards'] = { kicker: 'Road to an Offer · Track B', title: 'Cloud & AI Flashcards', sub: 'Spaced repetition for cloud and AI concepts, in the browser.' }
  for (const x of topics as any[]) {
    c[`cloud/${x.slug}`] = { kicker: `Day ${x.day} · Cloud & AI`, title: x.title.en, sub: x.tags.join(' · ') }
  }
  c['wiki'] = { kicker: 'Wiki', title: 'Wiki', sub: `${terms.length} terms, one page each.` }
  for (const t of terms as any[]) c[`wiki/${t.slug}`] = { kicker: 'Wiki', title: t.term, sub: t.en.length > 110 ? t.en.slice(0, 107) + '…' : t.en }
  for (const p of projects as any[]) {
    const en = (x: any) => (typeof x === 'string' ? x : x?.en ?? '')
    c[`projects/${p.id}`] = { kicker: 'Project', title: en(p.title), sub: en(p.summary) }
  }
  return c
}

export function getStaticPaths() {
  return Object.entries(cards()).map(([slug, card]) => ({ params: { slug }, props: { card } }))
}

const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } })
const BADGE: Record<string, string> = { Easy: '#22c55e', Medium: '#f59e0b', Hard: '#ef4444' }

export const GET: APIRoute = async ({ props }) => {
  const { kicker, title, sub, badge } = props.card as Card
  const tree = h('div', { width: '100%', height: '100%', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', background: '#0b0b0f', color: '#f5f5f5', fontFamily: 'Inter' }, [
    h('div', { display: 'flex', alignItems: 'center', gap: 16, fontSize: 30, color: '#a5b4fc' }, [
      h('div', { display: 'flex' }, kicker),
      badge ? h('div', { display: 'flex', fontSize: 24, color: '#0b0b0f', background: BADGE[badge] || '#a5b4fc', borderRadius: 999, padding: '4px 18px', fontWeight: 700 }, badge) : null
    ].filter(Boolean)),
    h('div', { display: 'flex', flexDirection: 'column', gap: 24 }, [
      h('div', { display: 'flex', fontSize: title.length > 34 ? 64 : 80, fontWeight: 700, lineHeight: 1.08, letterSpacing: '-0.03em' }, title),
      h('div', { display: 'flex', fontSize: 32, color: '#a3a3a3', lineHeight: 1.35 }, sub)
    ]),
    h('div', { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 26, color: '#737373', borderTop: '2px solid #262626', paddingTop: 28 }, [
      h('div', { display: 'flex', color: '#f5f5f5', fontWeight: 700 }, profile.name),
      h('div', { display: 'flex' }, new URL(SITE).host)
    ])
  ])
  const svg = await satori(tree as any, { width: 1200, height: 630, fonts })
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng()
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } })
}
