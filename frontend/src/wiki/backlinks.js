// Which lessons and problems mention each term (computed from the same auto-linking).
import { topics } from '../cloud'
import { problems } from '../leetcode'
import { wikify, terms } from '.'
import { md } from '../utils/md'

/** @type {Record<string, {href: string, label: string}[]>} */
export const backlinks = {}
const push = (slug, item) => (backlinks[slug] ||= []).push(item)
for (const tp of topics) {
  const used = new Set()
  wikify(md(tp.lead.en + '\n\n' + tp.notes.en), 'en', { scope: 'cloud', used })
  for (const x of tp.terms || []) used.add(terms.find((t) => t.term === x.term)?.slug)
  for (const s of used) if (s) push(s, { href: `/cloud/${tp.slug}`, label: `D${tp.day} ${tp.title.en}` })
}
for (const p of Object.values(problems)) {
  const used = new Set()
  wikify(md(p.lead.en + '\n\n' + p.notes.en), 'en', { scope: 'cs', used })
  for (const s of used) push(s, { href: `/leetcode/${p.num}`, label: `LeetCode ${p.num} ${p.title}` })
}
