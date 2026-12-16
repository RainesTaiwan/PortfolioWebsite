// Registry: content (frontend/content/leetcode/*.json). Step modules (./steps/<num>.js) are loaded by the StepPlayer island.
const contentFiles = import.meta.glob('../../content/leetcode/*.json', { eager: true, import: 'default' })
const stepFiles = import.meta.glob('./steps/[0-9]*.js')

export const problems = {}
for (const data of Object.values(contentFiles)) {
  problems[data.num] = {
    ...data,
    code: data.flashcards.cloze.replace(/\[\[c\d+::(.*?)(?:::(.*?))?\]\]/g, '$1').split('\n'),
    hasSteps: `./steps/${data.num}.js` in stepFiles
  }
}

// Every problem studied so far, grouped by data structure (ones without content show as "coming soon").
export const groups = [
  { id: 'stack-queue', name: { en: 'Stack & Queue', zh: 'Stack & Queue' }, sub: { en: 'Last in first out, first in first out', zh: '後進先出的堆疊、先進先出的佇列' }, items: [['1047', 'Remove All Adjacent Duplicates In String'], ['20', 'Valid Parentheses'], ['933', 'Number of Recent Calls'], ['155', 'Min Stack'], ['739', 'Daily Temperatures'], ['150', 'Evaluate Reverse Polish Notation']] },
  { id: 'linked-list', name: { en: 'Linked List', zh: 'Linked List' }, sub: { en: 'Nodes joined by pointers; fast and slow pointers', zh: '節點用指標串起來；快慢指標' }, items: [['876', 'Middle of the Linked List'], ['83', 'Remove Duplicates from Sorted List']] },
  { id: 'hash', name: { en: 'Hash Table', zh: 'Hash Table' }, sub: { en: 'Jump straight to a slot by key: set, dict, counting', zh: '用 key 直接找到位置：set、dict、計數' }, items: [['705', 'Design HashSet'], ['706', 'Design HashMap'], ['217', 'Contains Duplicate'], ['242', 'Valid Anagram'], ['1', 'Two Sum'], ['49', 'Group Anagrams'], ['347', 'Top K Frequent Elements'], ['128', 'Longest Consecutive Sequence']] },
  { id: 'tree-dfs', name: { en: 'Binary Tree · DFS', zh: 'Binary Tree · DFS' }, sub: { en: 'Recursive traversal: preorder, inorder, postorder', zh: '遞迴走訪：前序、中序、後序' }, items: [['144', 'Binary Tree Preorder Traversal'], ['94', 'Binary Tree Inorder Traversal'], ['145', 'Binary Tree Postorder Traversal']] },
  { id: 'tree-bfs', name: { en: 'Binary Tree · BFS', zh: 'Binary Tree · BFS' }, sub: { en: 'Level by level with a queue', zh: '用佇列一層一層走' }, items: [['102', 'Binary Tree Level Order Traversal'], ['111', 'Minimum Depth of Binary Tree']] },
  { id: 'prefix', name: { en: 'Array · Prefix / Suffix', zh: 'Array · Prefix / Suffix' }, sub: { en: 'Running products from both ends', zh: '左右各走一趟的累積乘積' }, items: [['238', 'Product of Array Except Self']] },
  { id: 'two-pointers', name: { en: 'Two Pointers', zh: 'Two Pointers' }, sub: { en: 'One pointer at each end, moving toward each other', zh: '頭尾各一個指標，往中間走' }, items: [['11', 'Container With Most Water'], ['125', 'Valid Palindrome'], ['167', 'Two Sum II - Input Array Is Sorted'], ['15', '3Sum']] },
  { id: 'sliding-window', name: { en: 'Sliding Window', zh: 'Sliding Window' }, sub: { en: 'A window over the array whose edges only move forward', zh: '在陣列上滑動的視窗，左右邊界只往前走' }, items: [['121', 'Best Time to Buy and Sell Stock'], ['3', 'Longest Substring Without Repeating Characters'], ['424', 'Longest Repeating Character Replacement']] }
]
