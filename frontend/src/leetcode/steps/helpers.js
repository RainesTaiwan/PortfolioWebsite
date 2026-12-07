import { esc } from '../../utils/md'

export const L = (en, zh) => ({ en, zh })
export const E = { empty: L('(empty)', '（空）') }

export function cells(arr, clsFn, labelFn, lang = 'en') {
  if (!arr.length) return `<span class="empty">${E.empty[lang]}</span>`
  return arr
    .map((v, i) => `<div class="cell ${clsFn ? clsFn(v, i) : ''}">${labelFn ? `<small>${esc(labelFn(v, i))}</small>` : ''}${esc(v)}</div>`)
    .join('')
}

export function vstack(arr, topCls, lang = 'en') {
  if (!arr.length) return `<div class="vstack"><span class="empty">${E.empty[lang]}</span></div>`
  return `<div class="vstack">${arr.map((v, k) => `<div class="cell ${k === arr.length - 1 ? topCls : ''}">${esc(v)}</div>`).join('')}</div>`
}

export { esc }

// ---- shared parsers ----
// "1, 2, 3" or "[1,2,3]" -> [1, 2, 3]; returns null when invalid.
export function parseInts(t, { min = 0, max = 12, lo = -999, hi = 999 } = {}) {
  const s = String(t).trim().replace(/^\[|\]$/g, '')
  const p = s.split(/[,，\s]+/).filter(Boolean)
  if (p.length < min || p.length > max) return null
  const v = []
  for (const x of p) {
    if (!/^-?\d+$/.test(x)) return null
    const n = Number(x)
    if (n < lo || n > hi) return null
    v.push(n)
  }
  return v
}

// LeetCode level-order tree "[1,null,2,3]" -> { nodes: [{id,val,left,right,depth}], root }
export function parseTree(t, maxNodes = 15) {
  const s = String(t).trim().replace(/^\[|\]$/g, '').trim()
  const parts = s ? s.split(/[,，\s]+/).filter(Boolean) : []
  for (const x of parts) if (x !== 'null' && !/^-?\d{1,3}$/.test(x)) return null
  const vals = parts.map((x) => (x === 'null' ? null : Number(x)))
  const nodes = []
  if (!vals.length || vals[0] === null) return vals.length > 1 ? null : { nodes, root: null }
  const mk = (val, depth) => { const n = { id: nodes.length, val, left: null, right: null, depth }; nodes.push(n); return n }
  const root = mk(vals[0], 0)
  const q = [root]
  let i = 1
  while (q.length && i < vals.length) {
    const cur = q.shift()
    for (const side of ['left', 'right']) {
      if (i < vals.length) {
        const v = vals[i++]
        if (v !== null) { const c = mk(v, cur.depth + 1); cur[side] = c.id; q.push(c) }
      }
    }
  }
  if (i < vals.length) return null
  if (nodes.length > maxNodes) return null
  return { nodes, root: 0 }
}

// Draw a tree as SVG. cls(id) -> '' | 'cur' | 'nxt' | 'done' | 'pop' | 'bad' | 'dim'
export function treeSvg(tree, cls = () => '', badge = () => '') {
  const { nodes } = tree
  if (!nodes.length) return '<span class="empty">(empty tree)</span>'
  const rank = {}
  let r = 0
  const walk = (id) => { if (id === null) return; walk(nodes[id].left); rank[id] = r++; walk(nodes[id].right) }
  walk(0)
  const W = 46, H = 58, pad = 24
  const depth = Math.max(...nodes.map((n) => n.depth))
  const w = r * W + pad, h = (depth + 1) * H + 10
  const xy = (id) => [pad / 2 + rank[id] * W + W / 2, 28 + nodes[id].depth * H]
  let edges = ''
  let circles = ''
  for (const n of nodes) {
    const [x, y] = xy(n.id)
    for (const c of [n.left, n.right]) if (c !== null) { const [x2, y2] = xy(c); edges += `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}"/>` }
    const b = badge(n.id)
    circles += `<g class="tn ${cls(n.id)}"><circle cx="${x}" cy="${y}" r="17"/><text x="${x}" y="${y + 5}">${esc(String(n.val))}</text>${b ? `<text class="bd" x="${x + 17}" y="${y - 15}">${esc(b)}</text>` : ''}</g>`
  }
  return `<div class="treewrap"><svg class="tree" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">${edges}${circles}</svg></div>`
}

// Singly linked list as boxes joined by arrows. marks: { index: 'label' }
export function chain(vals, cls = () => '', marks = {}, lang = 'en') {
  if (!vals.length) return `<span class="empty">${E.empty[lang]}</span>`
  return `<div class="chain">${vals.map((v, i) => `<div class="cell ${cls(v, i)}">${marks[i] ? `<small>${esc(marks[i])}</small>` : ''}${esc(String(v))}</div>`).join('<span class="arrow">→</span>')}<span class="arrow">→</span><span class="none">None</span></div>`
}

// Python-style repr for results shown in formulas
export function py(v) {
  if (v === null || v === undefined) return 'None'
  if (v === true) return 'True'
  if (v === false) return 'False'
  if (Array.isArray(v)) return `[${v.map(py).join(', ')}]`
  if (typeof v === 'string') return `"${v}"`
  return String(v)
}

// "add 1, add 2, contains 1" -> [{op:'add', args:[1]}, ...]; spec = { add: 1, put: 2, ... } (arg counts)
export function parseOps(t, spec, maxOps = 10, hi = 1000000) {
  const parts = String(t).split(/[,;，；]+/).map((x) => x.trim()).filter(Boolean)
  if (!parts.length || parts.length > maxOps) return null
  const ops = []
  for (const p of parts) {
    const m = p.split(/[\s()]+/).filter(Boolean)
    const op = m[0]
    if (!(op in spec) || m.length - 1 !== spec[op]) return null
    const args = m.slice(1).map(Number)
    if (args.some((a, k) => !/^\d+$/.test(m[k + 1]) || a > hi)) return null
    ops.push({ op, args })
  }
  return ops
}

// Hash buckets: show every non-empty bucket plus the active one. buckets: { index: [items] }
export function bucketView(buckets, hot, itemFn, itemCls = () => '', lang = 'en') {
  const idx = Object.keys(buckets).map(Number).filter((i) => buckets[i].length || i === hot).sort((a, b) => a - b)
  if (!idx.length) return `<span class="empty">${lang === 'zh' ? '（1000 個桶子都是空的）' : '(all 1000 buckets are empty)'}</span>`
  return `<div class="buckets">${idx.map((i) => `<div class="bk ${i === hot ? 'hot' : ''}"><span>[${i}]</span><div class="cells">${buckets[i].length ? buckets[i].map((x, k) => `<div class="cell ${itemCls(x, k, i)}">${esc(itemFn(x))}</div>`).join('') : `<span class="empty">[]</span>`}</div></div>`).join('')}</div>`
}
