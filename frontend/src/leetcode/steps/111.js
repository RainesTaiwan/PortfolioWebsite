import { L } from './helpers'
import { parseTreeInput, render } from './treeBfs'

export const parse = parseTreeInput
export { render }

export function generate(tree) {
  const { nodes } = tree
  const S = []
  let q = []
  let frozen = 0
  let depth = 0
  const doneIds = []
  const snap = (o) => S.push(Object.assign({ tree, q: [...q], frozen, depth, doneIds: [...doneIds], cur: null, act: null, result: null }, o))
  if (!nodes.length) {
    snap({ phase: L('End', '結束'), lines: [3, 4], result: 0, title: L('Empty tree → 0', '空樹 → 0'), desc: L('No nodes, so the depth is 0.', '沒有節點，深度是 0。'), formula: 'if not root: return 0' })
    return S
  }
  q = [0]
  depth = 1
  snap({ phase: L('Setup', '初始化'), lines: [5, 6], title: L('Queue = [root], depth = 1', '佇列 = [root]，depth = 1'), desc: L('Depth counts nodes, so the root alone is depth 1.', '深度算的是節點數，所以只有 root 時深度是 1。'), formula: 'q = deque([root])\ndepth = 1' })
  for (;;) {
    frozen = q.length
    const ph = L(`Depth ${depth}`, `深度 ${depth}`)
    snap({ phase: ph, lines: [7, 8], title: L(`Level at depth ${depth}: ${frozen} node(s)`, `深度 ${depth} 這一層：${frozen} 個節點`), desc: L('BFS finishes a whole level before going deeper.', 'BFS 會把整層走完才往下一層。'), formula: `for _ in range(len(q)):   # ${frozen}` })
    for (let k = 0; k < frozen; k++) {
      const id = q.shift()
      const nd = nodes[id]
      doneIds.push(id)
      if (nd.left === null && nd.right === null) {
        snap({ phase: ph, lines: [9, 10, 11], cur: id, act: 'leaf', frozen: frozen - k - 1, result: depth, title: L(`${nd.val} is a leaf → return ${depth}`, `${nd.val} 是葉子 → 回傳 ${depth}`), desc: L('The first leaf BFS reaches is the shallowest one, so stop right away.', 'BFS 第一個碰到的葉子一定最淺，所以立刻停止。'), formula: `not node.left and not node.right   # True → return ${depth}` })
        return S
      }
      const kids = [nd.left, nd.right].filter((c) => c !== null)
      kids.forEach((c) => q.push(c))
      snap({ phase: ph, lines: [9, 10, 12, 13, 14, 15], cur: id, frozen: frozen - k - 1, title: L(`${nd.val} is not a leaf; add ${kids.map((c) => nodes[c].val).join(', ')}`, `${nd.val} 不是葉子；加入 ${kids.map((c) => nodes[c].val).join(', ')}`), desc: kids.length === 1 ? L('Only one child is still NOT a leaf: that is why the test uses and, not or.', '只有一個子節點也不是葉子：所以判斷式用 and，不是 or。') : L('Children wait in the queue for the next level.', '子節點在佇列裡等下一層。'), formula: `not node.left and not node.right   # False` })
    }
    depth++
    snap({ phase: L(`Depth ${depth - 1}`, `深度 ${depth - 1}`), lines: [16], title: L(`No leaf at this level → depth = ${depth}`, `這一層沒有葉子 → depth = ${depth}`), desc: L('Only increase depth after the whole level is done.', '整層走完才把深度加 1。'), formula: `depth += 1   # ${depth}` })
  }
}

export const legend = [
  ['cur', L('Just popped', '剛 popleft')],
  ['done', L('First leaf', '第一個葉子')],
  ['nxt', L('Queue: this level', '佇列：這一層')],
  ['pop', L('Queue: next level', '佇列：下一層')]
]
