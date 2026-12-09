// Which lessons and problems mention each term (computed from the same auto-linking).
import { topics } from '../cloud'
import { problems } from '../leetcode'
import { wikify, terms } from '.'
import { md, esc } from '../utils/md'
import { projects } from '../data/profile'
import { projectExtras } from '../projects'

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
for (const pr of projects) {
  const ex = projectExtras[pr.id]
  const text = [...(pr.star ? pr.star.action.map((x) => x.en) : [pr.approach.en]), ...(ex?.interview || []).map((x) => x.a.en)].join(' ')
  const used = new Set()
  wikify(esc(text), 'en', { scope: 'cloud', used })
  for (const x of ex?.terms || []) used.add(terms.find((t) => t.term === x.term)?.slug)
  for (const s of used) if (s) push(s, { href: `/projects/${pr.id}`, label: `Project · ${pr.title.en || pr.title}` })
}
