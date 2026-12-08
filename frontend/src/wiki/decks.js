// Both flashcard decks, built (and wiki-linked) at build time. Served as /cards/<set>.json.
import { problems, groups } from '../leetcode'
import { topics } from '../cloud'
import pit from '../../content/pitfalls.json'
import { problemCards, pitfallCard, qaCard } from '../utils/cards'
import { linkCards } from './cards'
import { t } from '../utils/i18n'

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
    ...linkCards(pits('env').map(pitfallCard), lang, 'cloud').map((c) => ({ ...c, deck: 'pitfalls' }))
  ]
  return { groups: topics.map((x) => ({ id: x.slug, label: `D${x.day} ${t(x.title, 'en').split(':')[0]}` })), cards, qa: cards.length - pits('env').length, pitfalls: pits('env').length }
}
