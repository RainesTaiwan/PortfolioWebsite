// Registry: content (frontend/content/leetcode/*.json) + step modules (./steps/*.js).
const contentCtx = require.context('../../content/leetcode', false, /\.json$/)
const stepsCtx = require.context('./steps', false, /^\.\/\d+\.js$/)

export const problems = {}
contentCtx.keys().forEach((k) => {
  const data = contentCtx(k)
  const num = data.num
  const stepsKey = `./${num}.js`
  problems[num] = {
    ...data,
    code: data.flashcards.cloze.replace(/\[\[c\d+::(.*?)(?:::(.*?))?\]\]/g, '$1').split('\n'),
    steps: stepsCtx.keys().includes(stepsKey) ? stepsCtx(stepsKey) : null
  }
})

// Every problem studied so far, grouped by data structure (ones without content show as "coming soon").
export const groups = [
  { id: 'stack-queue', name: { en: 'Stack & Queue', zh: 'Stack & Queue' }, sub: { en: 'Last in first out, first in first out', zh: '後進先出的堆疊、先進先出的佇列' }, items: [['1047', 'Remove All Adjacent Duplicates In String'], ['20', 'Valid Parentheses'], ['933', 'Number of Recent Calls']] },
  { id: 'linked-list', name: { en: 'Linked List', zh: 'Linked List' }, sub: { en: 'Nodes joined by pointers; fast and slow pointers', zh: '節點用指標串起來；快慢指標' }, items: [['876', 'Middle of the Linked List'], ['83', 'Remove Duplicates from Sorted List']] },
  { id: 'hash', name: { en: 'Hash Table', zh: 'Hash Table' }, sub: { en: 'Jump straight to a slot by key: set, dict, counting', zh: '用 key 直接找到位置：set、dict、計數' }, items: [['705', 'Design HashSet'], ['706', 'Design HashMap'], ['217', 'Contains Duplicate'], ['242', 'Valid Anagram'], ['1', 'Two Sum'], ['49', 'Group Anagrams'], ['347', 'Top K Frequent Elements']] },
  { id: 'tree-dfs', name: { en: 'Binary Tree · DFS', zh: 'Binary Tree · DFS' }, sub: { en: 'Recursive traversal: preorder, inorder, postorder', zh: '遞迴走訪：前序、中序、後序' }, items: [['144', 'Binary Tree Preorder Traversal'], ['94', 'Binary Tree Inorder Traversal'], ['145', 'Binary Tree Postorder Traversal']] },
  { id: 'tree-bfs', name: { en: 'Binary Tree · BFS', zh: 'Binary Tree · BFS' }, sub: { en: 'Level by level with a queue', zh: '用佇列一層一層走' }, items: [['102', 'Binary Tree Level Order Traversal'], ['111', 'Minimum Depth of Binary Tree']] },
  { id: 'prefix', name: { en: 'Array · Prefix / Suffix', zh: 'Array · Prefix / Suffix' }, sub: { en: 'Running products from both ends', zh: '左右各走一趟的累積乘積' }, items: [['238', 'Product of Array Except Self']] }
]
