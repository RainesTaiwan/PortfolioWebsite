// Wiki: one page per term. Terms come from content/cloud/*.json (terms) and content/wiki/cs.json.
// wikify() turns the first mention of each term in rendered HTML into a link to its page.
import { topics } from '../cloud'
import cs from '../../content/wiki/cs.json'
import aliasMap from '../../content/wiki/aliases.json'
import names from '../../content/wiki/names.json'
import diagrams from '../../content/wiki/diagrams.json'
import { esc } from '../utils/md'
import { projectExtras } from '../projects'

export const slugify = (s) =>
  s.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

function defaultAliases(name) {
  const base = name.replace(/\s*\(.*?\)\s*/g, ' ').trim()
  const out = [base]
  const par = name.match(/\(([^)]+)\)/)
  if (par && !/\s/.test(par[1])) out.push(par[1])
  return out
}

/** @type {any[]} */
export const terms = []
const bySlug = {}
function add(t) {
  const slug = slugify(t.term)
  if (bySlug[slug]) { bySlug[slug].topics.push(...t.topics); return }
  const e = { ...t, slug, name: names[t.term] || null, diagram: diagrams[t.term] || null, aliases: t.aliases || aliasMap[t.term] || defaultAliases(t.term) }
  bySlug[slug] = e
  terms.push(e)
}
for (const tp of topics) for (const x of tp.terms || []) add({ term: x.term, en: x.en, zh: x.zh, scope: 'cloud', topics: [tp.slug], day: tp.day })
for (const pe of Object.values(projectExtras)) for (const x of pe.terms || []) add({ term: x.term, en: x.en, zh: x.zh, scope: 'cloud', topics: [], project: pe.id })
for (const x of cs) add({ ...x, topics: [] })
terms.sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }))
export const termBySlug = bySlug

// alias -> slug, longest first
const entries = []
for (const t of terms) for (const a of t.aliases) entries.push({ a, slug: t.slug, scope: t.scope, ascii: /^[\x00-\x7f]+$/.test(a) })
entries.sort((x, y) => y.a.length - x.a.length)
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

function buildRe(list) {
  const parts = list.map((e) => (e.ascii ? `(?<![A-Za-z0-9_-])${reEsc(e.a)}(?:es|s)?(?![A-Za-z0-9_])` : reEsc(e.a)))
  return new RegExp(parts.join('|'), 'gi')
}
const cache = {}
function matcher(scope) {
  if (!cache[scope]) {
    const list = entries.filter((e) => scope === 'all' || e.scope === scope)
    const look = {}
    for (const e of list) look[e.a.toLowerCase()] = e.slug
    cache[scope] = { re: buildRe(list), look }
  }
  return cache[scope]
}
function lookup(look, m) {
  const k = m.toLowerCase()
  return look[k] || look[k.replace(/es$/, '')] || look[k.replace(/s$/, '')]
}

/**
 * Link the first mention of each term in an HTML string.
 * @param {string} html  @param {string} lang  @param {{scope?: string, self?: string, used?: Set<string>, newTab?: boolean}} [opt]
 */
export function wikify(html, lang, opt = {}) {
  const { re, look } = matcher(opt.scope || 'all')
  const used = opt.used || new Set()
  if (opt.self) used.add(opt.self)
  let skip = 0
  return html
    .split(/(<[^>]+>)/)
    .map((part) => {
      if (part.startsWith('<')) {
        if (/^<(a|code|pre|summary|h\d)[\s>]/i.test(part)) skip++
        else if (/^<\/(a|code|pre|summary|h\d)>/i.test(part)) skip = Math.max(0, skip - 1)
        return part
      }
      if (skip || !part.trim()) return part
      return part.replace(re, (m) => {
        const slug = lookup(look, m)
        if (!slug || used.has(slug)) return m
        used.add(slug)
        const t = bySlug[slug]
        const tip = esc(lang === 'zh' ? t.zh : t.en)
        const tgt = opt.newTab ? ' target="_blank" rel="noopener"' : ''
        return `<a class="wl" href="${lang === 'zh' ? '/zh' : ''}/wiki/${slug}" title="${tip}"${tgt}>${m}</a>`
      })
    })
    .join('')
}

/** Slugs linked from a definition (related terms). */
export function related(t, lang) {
  const used = new Set()
  wikify(esc(lang === 'zh' ? t.zh : t.en), lang, { self: t.slug, used })
  used.delete(t.slug)
  return [...used].map((s) => bySlug[s])
}
