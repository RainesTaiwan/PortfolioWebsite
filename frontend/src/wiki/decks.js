// Both flashcard decks, built (and wiki-linked) at build time. Served as /cards/<set>.json.
import { problems, groups } from '../leetcode'
import { topics } from '../cloud'
import pit from '../../content/pitfalls.json'
import { problemCards, pitfallCard, qaCard } from '../utils/cards'
import { linkCards } from './cards'
import { t } from '../utils/i18n'
import { projectExtras } from '../projects'
import { projects as projectList } from '../data/profile'

const pits = (cat) => pit.items.filter((p) => p.category === cat).map((p) => ({ title: p.title, symptom: p.symptom, cause: p.cause, fix: p.fix }))

/** @param {string} lang */
export function leetcodeDeck(lang) {
  const order = groups.flatMap((g) => g.items.map(([num]) => num)).filter((n) => problems[n])
  const groupOf = (num) => groups.find((g) => g.items.some(([n]) => n === num)).id
  const cards = [
    ...order.flatMap((num) => linkCards(problemCards(num, problems[num].title, problems[num].flashcards), lang, 'cs').map((c) => ({ ...c, deck: groupOf(num) }))),
    ...linkCards(pits('code').map(pitfallCard), lang, 'cs').map((c) => ({ ...c, deck: 'pitfalls' }))
  ]
  return { groups: groups.map((g) => ({ id: g.id, label: t(g.name, lang) })), cards, problems: order.length, pitfalls: pits('code').length }
}

/** @param {string} lang */
export function cloudDeck(lang) {
  const cards = [
    ...topics.flatMap((x) => x.cards.map((c, k) => ({ ...linkCards([qaCard({ id: `${x.slug}-${k + 1}`, title: t(x.title, 'en'), q: c.q, a: c.a })], lang, 'cloud')[0], deck: x.slug }))),
    ...Object.values(projectExtras).flatMap((pe) => (pe.interview || []).map((x, k) => {
      const title = t(projectList.find((p) => p.id === pe.id)?.title || pe.id, 'en')
      const note = x.basis === 'suggested' ? ' (Suggested framing — confirm it matches your real reasons.)' : ''
      return { ...linkCards([qaCard({ id: `${pe.id}-iv-${k + 1}`, title: `Interview · ${title}`, q: x.q.en, a: x.a.en + note + (x.tradeoff ? ' — **Trade-off:** ' + x.tradeoff.en : '') })], lang, 'cloud')[0], deck: `iv-${pe.id}` }
    })),
    ...linkCards(pits('env').map(pitfallCard), lang, 'cloud').map((c) => ({ ...c, deck: 'pitfalls' }))
  ]
  return { groups: [...topics.map((x) => ({ id: x.slug, label: `D${x.day} ${t(x.title, 'en').split(':')[0]}` })), ...Object.values(projectExtras).filter((pe) => pe.interview).map((pe) => ({ id: `iv-${pe.id}`, label: `Interview · ${t(projectList.find((p) => p.id === pe.id)?.title || pe.id, 'en')}` }))], cards, qa: cards.length - pits('env').length, pitfalls: pits('env').length }
}
