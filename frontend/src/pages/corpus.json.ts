// corpus.json: every lesson page as plain text, one document per page and language.
// PKM AI reads this file to build its search index (D30). Built at `astro build`, so it always matches the site.
import { topics } from '../cloud'
import { terms } from '../wiki'
import { problems } from '../leetcode'
import { href } from '../utils/i18n'

const SITE = 'https://raineschen.dev'
const LANGS = ['en', 'zh']
const t = (v, lang) => (v && typeof v === 'object' ? v[lang] ?? v.en ?? '' : v ?? '')
const join = (...parts) => parts.filter((x) => x && String(x).trim()).join('\n\n')

function wikiDocs() {
  return terms.flatMap((x) => LANGS.map((lang) => ({
    id: `wiki/${x.slug}@${lang}`,
    type: 'wiki',
    lang,
    title: x.term,
    url: SITE + href(`/wiki/${x.slug}`, lang),
    text: join(t(x, lang), x.name && (lang === 'zh' ? '名稱由來：' : 'Name: ') + t(x.name, lang), x.diagram && '```\n' + x.diagram + '\n```')
  })))
}

function cloudDocs() {
  return topics.flatMap((x) => LANGS.map((lang) => ({
    id: `cloud/${x.slug}@${lang}`,
    type: 'cloud',
    lang,
    title: `D${x.day} ${t(x.title, lang)}`,
    url: SITE + href(`/cloud/${x.slug}`, lang),
    text: join(t(x.lead, lang), t(x.notes, lang))
  })))
}

function leetcodeDocs() {
  return Object.values(problems).flatMap((p) => LANGS.map((lang) => ({
    id: `leetcode/${p.num}@${lang}`,
    type: 'leetcode',
    lang,
    title: `LeetCode ${p.num}. ${p.title}`,
    url: SITE + href(`/leetcode/${p.num}`, lang),
    text: join(t(p.lead, lang), t(p.problem, lang), t(p.notes, lang), '```python\n' + p.code.join('\n') + '\n```')
  })))
}

export function GET() {
  const docs = [...wikiDocs(), ...cloudDocs(), ...leetcodeDocs()].filter((d) => d.text.trim())
  const body = { version: 1, site: SITE, count: docs.length, docs }
  return new Response(JSON.stringify(body), { headers: { 'Content-Type': 'application/json' } })
}
