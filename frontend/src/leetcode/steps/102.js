import { L, py } from './helpers'
import { parseTreeInput, render } from './treeBfs'

export const parse = parseTreeInput
export { render }

export function generate(tree) {
  const { nodes } = tree
  const S = []
  const res = []
  let q = []
  let level = []
  let frozen = 0
  const doneIds = []
  const snap = (o) => S.push(Object.assign({ tree, q: [...q], frozen, level: [...level], res: res.map((l) => [...l]), doneIds: [...doneIds], cur: null, act: null, result: null }, o))
  if (!nodes.length) {
    snap({ phase: L('End', '結束'), lines: [3, 4], result: [], title: L('Empty tree → []', '空樹 → []'), desc: L('Without this check, None would go into the queue and node.val would crash.', '少了這個檢查，None 會被放進佇列，之後 node.val 就會出錯。'), formula: 'if not root: return []' })
    return S
  }
  q = [0]
  snap({ phase: L('Setup', '初始化'), lines: [5, 6], title: L('Queue starts with the root', '佇列一開始只放 root'), desc: L('deque gives O(1) popleft.', 'deque 的 popleft 是 O(1)。'), formula: 'res = []\nq = deque([root])' })
  let lv = 0
  while (q.length) {
    level = []
    frozen = q.length
    const ph = L(`Level ${lv}`, `第 ${lv} 層`)
    snap({ phase: ph, lines: [7, 8, 9], title: L(`Freeze len(q) = ${frozen}`, `凍結 len(q) = ${frozen}`), desc: L('range(len(q)) is evaluated once, so children added during this loop wait for the next round.', 'range(len(q)) 只在開頭算一次，這一輪新加入的子節點會留到下一輪。'), formula: `for _ in range(len(q)):   # ${frozen} node(s) on this level` })
    for (let k = 0; k < frozen; k++) {
      const id = q.shift()
      const nd = nodes[id]
      level.push(nd.val)
      doneIds.push(id)
      const kids = [nd.left, nd.right].filter((c) => c !== null)
      kids.forEach((c) => q.push(c))
      snap({ phase: ph, lines: [10, 11, 12, 13, 14, 15], cur: id, frozen: frozen - k - 1, title: L(`popleft ${nd.val}; add ${kids.length ? kids.map((c) => nodes[c].val).join(', ') : 'no children'}`, `popleft ${nd.val}；加入 ${kids.length ? kids.map((c) => nodes[c].val).join(', ') : '（沒有子節點）'}`), desc: L('Record the value in this level; children join the back of the queue.', '把值記到這一層；子節點排到佇列最後面。'), formula: `level.append(${nd.val})   # level = ${py(level)}` })
    }
    res.push([...level])
    frozen = q.length
    snap({ phase: ph, lines: [16], title: L(`Level ${lv} done: ${py(level)}`, `第 ${lv} 層完成：${py(level)}`), desc: L('Append after the for loop but still inside while.', '在 for 迴圈之後、while 之內加入 res。'), formula: `res.append(level)   # res = ${py(res)}` })
    lv++
  }
  snap({ phase: L('End', '結束'), lines: [17], result: res.map((l) => [...l]), title: L(`Return ${py(res)}`, `回傳 ${py(res)}`), desc: L('Queue is empty: every level has been visited.', '佇列空了：每一層都走完了。'), formula: `return res   # ${py(res)}` })
  return S
}

export const legend = [
  ['cur', L('Just popped', '剛 popleft')],
  ['nxt', L('Queue: this level', '佇列：這一層')],
  ['pop', L('Queue: next level', '佇列：下一層')]
]
