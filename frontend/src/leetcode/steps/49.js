import { L, cells, esc, py } from './helpers'

export function parse(t) {
  const p = String(t).split(/[,，\s]+/).filter(Boolean).map((x) => (x === '""' ? '' : x))
  if (!p.length || p.length > 8 || !p.every((x) => /^[a-z]{0,8}$/.test(x))) return { error: L('Enter 1–8 lowercase words separated by commas (use "" for an empty string), e.g. eat,tea,tan', '請輸入 1–8 個小寫單字，用逗號分隔（空字串寫 ""），例如 eat,tea,tan') }
  return { value: p }
}

export function generate(strs) {
  const S = []
  const groups = []
  const snap = (o) => S.push(Object.assign({ strs, groups: groups.map(([k, v]) => [k, [...v]]), i: null, key: null, result: null }, o))
  snap({ phase: L('Setup', '初始化'), lines: [3], title: L('defaultdict(list)', 'defaultdict(list)'), desc: L('Reading a missing key creates an empty list automatically, so we can append right away.', '讀到不存在的 key 時會自動建立空 list，所以可以直接 append。'), formula: 'groups = defaultdict(list)' })
  strs.forEach((s, i) => {
    const key = [...s].sort().join('')
    const ph = L(`strs[${i}] = "${s}"`, `strs[${i}] = "${s}"`)
    snap({ phase: ph, lines: [4, 5], i, key, title: L(`"${s}" → key "${key}"`, `"${s}" → key "${key}"`), desc: L('sorted() gives a list of letters; join turns it into a string, because a list cannot be a dict key.', 'sorted() 回傳字母 list；用 join 變成字串，因為 list 不能當 dict 的 key。'), formula: `key = "".join(sorted("${s}"))   # "${key}"` })
    let g = groups.find((x) => x[0] === key)
    const fresh = !g
    if (!g) { g = [key, []]; groups.push(g) }
    g[1].push(s)
    snap({ phase: ph, lines: [6], i, key, title: fresh ? L(`New group "${key}"`, `新群組 "${key}"`) : L(`Join group "${key}"`, `加入群組 "${key}"`), desc: fresh ? L('First word with these letters: defaultdict creates the list.', '第一個有這組字母的單字：defaultdict 自動建立 list。') : L('Same sorted letters → same key → same group.', '排序後的字母一樣 → key 一樣 → 同一組。'), formula: `groups["${key}"].append("${s}")   # ${py(g[1])}` })
  })
  const res = groups.map((g) => g[1])
  snap({ phase: L('End', '結束'), lines: [7], result: res, title: L(`${res.length} group(s)`, `共 ${res.length} 組`), desc: L('Only the values (the groups) are returned. Any order is accepted.', '只回傳 values（各組單字）。順序不限。'), formula: `return list(groups.values())   # ${py(res)}` })
  return S
}

export function render(st, lang) {
  const row = cells(st.strs.map((s) => (s === '' ? '""' : s)), (v, i) => (i === st.i ? 'cur' : st.i !== null && i < st.i ? 'dim' : st.result ? 'dim' : ''), (v, i) => i, lang)
  const g = st.groups.length ? `<div class="buckets">${st.groups.map(([k, v]) => `<div class="bk ${k === st.key ? 'hot' : ''}"><span>"${esc(k)}"</span><div class="cells">${v.map((w, j) => `<div class="cell ${k === st.key && j === v.length - 1 && st.i !== null && st.strs[st.i] === w ? 'done' : st.result ? 'done' : ''}">${esc(w === '' ? '""' : w)}</div>`).join('')}</div></div>`).join('')}</div>` : '<span class="empty">{}</span>'
  return `<div class="row"><b>strs</b><div class="cells">${row}</div></div><div class="row"><b>groups</b><div>${g}</div></div>`
}

export const legend = [
  ['cur', L('Current word', '目前的單字')],
  ['done', L('Placed in its group', '放進群組')]
]
