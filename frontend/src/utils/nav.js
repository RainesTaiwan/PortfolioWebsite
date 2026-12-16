// One place for the site's learning sections: header menu + section tabs use it.
export const learnSections = [
  { id: 'journey', path: '/journey', en: 'Road to an Offer', zh: '求職之路', match: ['/journey'] },
  { id: 'leetcode', path: '/leetcode', en: 'LeetCode', zh: 'LeetCode', match: ['/leetcode', '/pitfalls'] },
  { id: 'cloud', path: '/cloud', en: 'Cloud & AI', zh: 'Cloud & AI', match: ['/cloud'], not: ['/cloud/flashcards'] },
  { id: 'wiki', path: '/wiki', en: 'Wiki', zh: 'Wiki', match: ['/wiki'] },
  { id: 'ask', path: '/ask', en: 'Ask my notes', zh: '問我的筆記', match: ['/ask'] },
  { id: 'cards', path: '/flashcards', en: 'Flashcards', zh: '閃卡', match: ['/flashcards', '/cloud/flashcards'] }
]
/** Which section a bare path belongs to (null = not a learning page). */
export function sectionOf(path) {
  const hit = (p) => path === p || path.startsWith(p + '/')
  for (const s of learnSections) if (s.match.some(hit) && !(s.not || []).some(hit)) return s.id
  return null
}
