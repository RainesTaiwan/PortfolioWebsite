// Shared rendering for 102 and 111 (BFS with a queue).
import { L, cells, parseTree, treeSvg, py } from './helpers'

export function parseTreeInput(t) {
  const tree = parseTree(t, 15)
  if (!tree) return { error: L('Use LeetCode level order with null, up to 15 nodes, e.g. [3,9,20,null,null,15,7]', '請用 LeetCode 的層序格式（可用 null），最多 15 個節點，例如 [3,9,20,null,null,15,7]') }
  return { value: tree }
}

export function render(st, lang) {
  const inQ = new Set(st.q)
  const cls = (id) => (id === st.cur ? (st.act === 'leaf' ? 'done' : 'cur') : inQ.has(id) ? 'nxt' : st.doneIds.includes(id) ? 'dim' : '')
  const svg = treeSvg(st.tree, cls)
  const q = cells(st.q.map((id) => String(st.tree.nodes[id].val)), (v, i) => (i < st.frozen ? 'nxt' : 'pop'), null, lang)
  const extra = st.level !== undefined
    ? `<div class="row"><b>level</b><div class="cells">${cells(st.level.map(String), () => 'cur', null, lang)}</div></div><div class="row"><b>res</b><div class="cells">${st.res.length ? `<span class="mono">${py(st.res)}</span>` : '<span class="empty">[]</span>'}</div></div>`
    : `<div class="row"><b>depth</b><div class="cells"><div class="cell cur">${st.depth}</div></div></div>`
  return `<div class="row"><b>tree</b><div>${svg}</div></div>
  <div class="row"><b>queue</b><div><div class="cells">${q}</div><div class="hint">${lang === 'zh' ? '左邊先出（popleft）；橘色 = 這一層，紫色 = 下一層' : 'Leaves from the left (popleft); orange = this level, purple = next level'}</div></div></div>${extra}`
}
