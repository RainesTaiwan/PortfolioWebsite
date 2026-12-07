import { L, cells, parseInts, py } from './helpers'

export function parse(t) {
  const [a, b] = String(t).split('|')
  const nums = a !== undefined ? parseInts(a, { min: 1, max: 12, lo: -99, hi: 99 }) : null
  const kk = b !== undefined ? parseInts(b, { min: 1, max: 1, lo: 1, hi: 12 }) : null
  if (!nums || !kk) return { error: L('Format: numbers | k, e.g. 1,1,1,2,2,3 | 2', '格式：數字 | k，例如 1,1,1,2,2,3 | 2') }
  const k = kk[0]
  const cnt = {}
  nums.forEach((n) => { cnt[n] = (cnt[n] || 0) + 1 })
  const fr = Object.values(cnt).sort((x, y) => y - x)
  if (k > fr.length) return { error: L(`k must be at most the number of distinct values (${fr.length}).`, `k 不能超過不同數字的個數（${fr.length}）。`) }
  if (k < fr.length && fr[k - 1] === fr[k]) return { error: L('The problem guarantees a unique answer; here there is a tie at position k.', '題目保證答案唯一；這個輸入在第 k 名有同分。') }
  return { value: { nums, k } }
}

export function generate({ nums, k }) {
  const S = []
  const count = []
  const buckets = Array.from({ length: nums.length + 1 }, () => [])
  const res = []
  const snap = (o) => S.push(Object.assign({ nums, k, count: count.map((p) => [...p]), buckets: buckets.map((b) => [...b]), res: [...res], i: null, hotN: null, hotB: null, phaseId: 'count', result: null }, o))
  snap({ phase: L('Count', '計數'), lines: [2], title: L('Step 1: count each number', '第 1 步：數每個數字出現幾次'), desc: L('count maps value → frequency.', 'count 記錄 值 → 出現次數。'), formula: 'count = {}' })
  nums.forEach((n, i) => {
    const p = count.find((x) => x[0] === n)
    if (p) p[1]++
    else count.push([n, 1])
    snap({ phase: L('Count', '計數'), lines: [3, 4], i, hotN: n, title: L(`${n} → ${p ? p[1] : 1}`, `${n} → ${p ? p[1] : 1}`), desc: L('get(n, 0) + 1 handles the first occurrence.', 'get(n, 0) + 1 可以處理第一次出現。'), formula: `count[${n}] = count.get(${n}, 0) + 1   # ${p ? p[1] : 1}` })
  })
  snap({ phase: L('Buckets', '分桶'), lines: [5], phaseId: 'bucket', title: L(`Step 2: ${nums.length + 1} empty buckets (index = frequency)`, `第 2 步：${nums.length + 1} 個空桶子（索引 = 出現次數）`), desc: L(`A number appears between 1 and ${nums.length} times, so indexes 0..${nums.length} cover every possible frequency.`, `一個數字最多出現 ${nums.length} 次，所以索引 0..${nums.length} 涵蓋所有可能的次數。`), formula: `buckets = [[] for _ in range(${nums.length + 1})]` })
  count.forEach(([n, c]) => {
    buckets[c].push(n)
    snap({ phase: L('Buckets', '分桶'), lines: [6, 7], phaseId: 'bucket', hotN: n, hotB: c, title: L(`${n} appears ${c} time(s) → bucket ${c}`, `${n} 出現 ${c} 次 → 第 ${c} 號桶子`), desc: L('Bucket by FREQUENCY, not by value. No sorting needed.', '用「次數」分桶，不是用值。完全不用排序。'), formula: `buckets[${c}].append(${n})` })
  })
  for (let i = buckets.length - 1; i > 0; i--) {
    if (!buckets[i].length) continue
    for (const n of buckets[i]) {
      res.push(n)
      const done = res.length === k
      snap({ phase: L('Collect', '收集'), lines: done ? [9, 10, 11, 12, 13] : [9, 10, 11, 12], phaseId: 'collect', hotB: i, hotN: n, result: done ? [...res] : null, title: done ? L(`Take ${n}; now have k = ${k} → return`, `取 ${n}；已經有 k = ${k} 個 → 回傳`) : L(`Take ${n} from bucket ${i}`, `從第 ${i} 號桶子取 ${n}`), desc: done ? L('return exits both loops at once (break would only exit the inner one).', 'return 一次跳出兩層迴圈（break 只會跳出內層）。') : L('Scan from the highest frequency down; empty buckets are skipped.', '從最高次數往下掃，空桶子直接跳過。'), formula: done ? `return res   # ${py(res)}` : `res.append(${n})   # res = ${py(res)}` })
      if (done) return S
    }
  }
  return S
}

export function render(st, lang) {
  const nrow = cells(st.nums.map(String), (v, i) => (i === st.i ? 'cur' : st.phaseId !== 'count' ? 'dim' : st.i !== null && i < st.i ? 'dim' : ''), null, lang)
  const cnt = st.count.length ? st.count.map(([n, c]) => `<div class="cell ${n === st.hotN && st.phaseId !== 'collect' ? 'cur' : ''}"><small>${n}</small>${c}</div>`).join('') : '<span class="empty">{}</span>'
  const bk = st.phaseId === 'count' ? '' : `<div class="row"><b>buckets</b><div class="buckets">${st.buckets.map((b, i) => (i === 0 ? '' : `<div class="bk ${i === st.hotB ? 'hot' : ''}"><span>[${i}]×</span><div class="cells">${b.length ? b.map((n) => `<div class="cell ${st.res.includes(n) ? 'done' : n === st.hotN ? 'nxt' : ''}">${n}</div>`).join('') : '<span class="empty">[]</span>'}</div></div>`)).reverse().join('')}</div></div>`
  const res = st.phaseId === 'collect' ? `<div class="row"><b>res</b><div class="cells">${cells(st.res.map(String), () => 'done', null, lang)}</div></div>` : ''
  return `<div class="row"><b>nums</b><div class="cells">${nrow}</div></div><div class="row"><b>count</b><div><div class="kv">${cnt}</div><div class="hint">${lang === 'zh' ? '小字是值，格子裡是次數' : 'small label = value, box = frequency'}</div></div></div>${bk}${res}`
}

export const legend = [
  ['cur', L('Being counted', '正在計數')],
  ['nxt', L('Just bucketed', '剛放進桶子')],
  ['done', L('In the answer', '放進答案')]
]
