import { leetcodeDeck, cloudDeck } from '../../wiki/decks'
export function getStaticPaths() {
  return ['leetcode-en', 'leetcode-zh', 'cloud-en', 'cloud-zh'].map((set) => ({ params: { set } }))
}
export function GET({ params }) {
  const [kind, lang] = params.set.split('-')
  const deck = kind === 'leetcode' ? leetcodeDeck(lang) : cloudDeck(lang)
  return new Response(JSON.stringify(deck.cards), { headers: { 'Content-Type': 'application/json' } })
}
