import { L, cells, parseInts, py } from './helpers'

export function parse(t) {
  const v = parseInts(t, { min: 0, max: 12, lo: -99, hi: 999 })
  if (!v) return { error: L('Enter 0–12 integers (-99 to 999), e.g. 100,4,200,1,3,2', '請輸入 0–12 個整數（-99 到 999），例如 100,4,200,1,3,2') }
  return { value: v }
}

// The set is shown in first-seen order. A real Python set may visit values in another order; the answer is the same.
export function generate(nums) {
  const S = []
  const set = [...new Set(nums)]
  const has = (x) => set.includes(x)
  let best = 0
  const snap = (o) => S.push(Object.assign({ nums, set, n: null, run: [], best, starts: [], result: null }, o))
  const starts = []
  snap({ phase: L('Setup', '初始化'), lines: [2, 3], title: L(`set(nums) → ${set.length} distinct values`, `set(nums) → ${set.length} 個不重複的值`), desc: L('Duplicates disappear and lookups become O(1) on average. (Shown in first-seen order; a real Python set may use another order, but the answer is the same.) The "sorted" row is only a picture to help you see the runs. The code never sorts.', '重複的值消失，查詢平均 O(1)。（這裡照第一次出現的順序顯示；真正的 Python set 順序可能不同，答案一樣。）「排序後」那一列只是幫你看出連續的段落，程式本身沒有排序。'), formula: `num_set = set(nums)   # ${set.length} values\nbest = 0` })
  for (const n of set) {
    const ph = L(`n = ${n}`, `n = ${n}`)
    if (has(n - 1)) {
      snap({ phase: ph, lines: [4, 5], n, starts: [...starts], title: L(`${n - 1} is in the set → skip ${n}`, `${n - 1} 在 set 裡 → 跳過 ${n}`), desc: L(`${n} is not the start of a run; it will be counted from the run's start.`, `${n} 不是一段的起點，會在起點那裡被數到。`), formula: `n - 1 not in num_set   # ${n - 1} is in → False` })
      continue
    }
    starts.push(n)
    const run = [n]
    snap({ phase: ph, lines: [4, 5, 6], n, run: [...run], starts: [...starts], title: L(`${n - 1} missing → ${n} starts a run`, `${n - 1} 不在 → ${n} 是起點`), desc: L('Start counting here with length = 1.', '從這裡開始數，length = 1。'), formula: `n - 1 not in num_set   # True\nlength = 1` })
    while (has(n + run.length)) {
      run.push(n + run.length)
      snap({ phase: ph, lines: [7, 8], n, run: [...run], starts: [...starts], title: L(`${n + run.length - 1} is in the set → length = ${run.length}`, `${n + run.length - 1} 在 set 裡 → length = ${run.length}`), desc: L('Keep counting up.', '繼續往上數。'), formula: `n + length in num_set   # ${n + run.length - 1} → True\nlength += 1   # ${run.length}` })
    }
    const before = best
    best = Math.max(best, run.length)
    snap({ phase: ph, lines: [7, 9], n, run: [...run], best, starts: [...starts], title: L(`${n + run.length} missing → run ${n}..${n + run.length - 1} has length ${run.length}; best = ${best}`, `${n + run.length} 不在 → ${n}..${n + run.length - 1} 長度 ${run.length}；best = ${best}`), desc: L(before === best && run.length < best ? 'Shorter than the best so far.' : 'Longest so far.', before === best && run.length < best ? '比目前最長的短。' : '目前最長。'), formula: `best = max(${before}, ${run.length})   # ${best}` })
  }
  snap({ phase: L('End', '結束'), lines: [10], best, starts: [...starts], result: best, title: L(`Return ${best}`, `回傳 ${best}`), desc: L(`Runs started only at ${py(starts)}; every value was counted once → O(n).`, `只有 ${py(starts)} 當過起點；每個值只被數到一次 → O(n)。`), formula: `return best   # ${best}` })
  return S
}

export function render(st, lang) {
  const nrow = cells(st.nums.map(String), (v) => (Number(v) === st.n ? 'cur' : ''), (v, i) => i, lang)
  const srow = cells(st.set.map(String), (v) => {
    const x = Number(v)
    if (st.run.includes(x)) return x === st.n ? 'cur' : 'nxt'
    if (st.starts.includes(x)) return 'done'
    return ''
  }, null, lang)
  const sorted = [...st.set].sort((a, b) => a - b)
  const line = cells(sorted.map(String), (v) => (st.run.includes(Number(v)) ? 'nxt' : ''), null, lang)
  const res = st.result !== null ? `<div class="row"><b>return</b><div class="cells"><div class="cell done">${st.result}</div></div></div>` : ''
  return `<div class="row"><b>nums</b><div class="cells">${nrow}</div></div>
  <div class="row"><b>num_set</b><div class="cells">${srow}</div></div>
  <div class="row"><b>${lang === 'zh' ? '排序後' : 'sorted'}</b><div class="cells">${line}</div></div>
  <div class="row"><b>best</b><div class="cells"><div class="cell">${st.best}</div></div></div>${res}`
}

export const legend = [
  ['cur', L('Current n', '目前的 n')],
  ['nxt', L('In the run being counted', '正在數的這一段')],
  ['done', L('Was a run start', '當過起點')]
]
