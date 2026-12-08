// Server-side: link wiki terms inside flashcards (the islands only render the HTML).
import { wikify } from '.'
/** @param {any[]} cards @param {string} lang @param {string} scope */
export function linkCards(cards, lang, scope) {
  return cards.map((c) => {
    const used = new Set()
    const opt = { scope, used, newTab: true }
    return { ...c, front: wikify(c.front, lang, opt), back: wikify(c.back, lang, opt) }
  })
}
