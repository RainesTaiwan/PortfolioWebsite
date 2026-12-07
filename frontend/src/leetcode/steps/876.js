import { L, chain, parseInts, py } from './helpers'

export function parse(t) {
  const v = parseInts(t, { min: 1, max: 10, lo: 1, hi: 100 })
  if (!v) return { error: L('Enter 1–10 integers from 1 to 100, e.g. 1,2,3,4,5', '請輸入 1–10 個 1 到 100 的整數，例如 1,2,3,4,5') }
  return { value: v }
}

export function generate(vals) {
  const n = vals.length
  const S = []
  let slow = 0
  let fast = 0
  const snap = (o) => S.push(Object.assign({ vals, slow, fast, result: null }, o))
  snap({ phase: L('Setup', '初始化'), lines: [2], title: L('Both pointers start at the head', '兩個指標都從 head 出發'), desc: L('slow will move 1 node per round, fast 2 nodes per round.', 'slow 每輪走 1 步，fast 每輪走 2 步。'), formula: 'slow = fast = head' })
  let round = 0
  for (;;) {
    const has = fast < n && fast + 1 < n
    const why = fast >= n ? L('fast is None', 'fast 是 None') : fast + 1 >= n ? L('fast.next is None (fast is on the last node)', 'fast.next 是 None（fast 在最後一個節點）') : L('fast and fast.next both exist', 'fast 和 fast.next 都存在')
    snap({ phase: L(`Round ${round + 1}`, `第 ${round + 1} 輪`), lines: [3], act: has ? 'go' : 'stop', title: has ? L('fast can take 2 more steps → keep going', 'fast 還能再走 2 步 → 繼續') : L('fast cannot take 2 steps → stop', 'fast 走不了 2 步 → 停止'), desc: why, formula: `while fast and fast.next:   # ${has ? 'True' : 'False'}` })
    if (!has) break
    round++
    slow += 1
    snap({ phase: L(`Round ${round}`, `第 ${round} 輪`), lines: [4], act: 'slow', title: L(`slow moves 1 step → node ${vals[slow]}`, `slow 走 1 步 → 節點 ${vals[slow]}`), desc: L('The tortoise: one node at a time.', '烏龜：一次一個節點。'), formula: `slow = slow.next   # ${vals[slow]}` })
    fast += 2
    snap({ phase: L(`Round ${round}`, `第 ${round} 輪`), lines: [5], act: 'fast', title: fast < n ? L(`fast moves 2 steps → node ${vals[fast]}`, `fast 走 2 步 → 節點 ${vals[fast]}`) : L('fast moves 2 steps → None (past the end)', 'fast 走 2 步 → None（走出鏈結串列）'), desc: L('The hare covers twice the distance, so when it finishes, slow is halfway.', '兔子走兩倍的距離，所以兔子到終點時，烏龜剛好在一半。'), formula: `fast = fast.next.next   # ${fast < n ? vals[fast] : 'None'}` })
  }
  const res = vals.slice(slow)
  snap({ phase: L('End', '結束'), lines: [6], result: res, title: L(`Return node ${vals[slow]}`, `回傳節點 ${vals[slow]}`), desc: n % 2 ? L(`${n} nodes (odd): exactly one middle.`, `${n} 個節點（奇數）：中間只有一個。`) : L(`${n} nodes (even): two middles, and this returns the second one, as required.`, `${n} 個節點（偶數）：有兩個中間點，題目要第二個，這樣剛好回傳第二個。`), formula: `return slow   # ${py(res)}` })
  return S
}

export function render(st, lang) {
  const n = st.vals.length
  const marks = {}
  marks[st.slow] = 'slow'
  if (st.fast < n) marks[st.fast] = st.fast === st.slow ? 'slow·fast' : 'fast'
  const cls = (v, i) => (st.result !== null ? (i === st.slow ? 'done' : 'dim') : i === st.slow && st.act === 'slow' ? 'cur' : i === st.fast && st.act === 'fast' ? 'nxt' : i === st.slow ? 'cur' : i === st.fast ? 'nxt' : '')
  const off = st.fast >= n ? `<div class="hint">${lang === 'zh' ? 'fast 已經走出串列（None）' : 'fast is past the end (None)'}</div>` : ''
  return `<div class="row"><b>list</b><div>${chain(st.vals, cls, marks, lang)}${off}</div></div>`
}

export const legend = [
  ['cur', L('slow (1 step)', 'slow（每次 1 步）')],
  ['nxt', L('fast (2 steps)', 'fast（每次 2 步）')],
  ['done', L('Middle node', '中間節點')]
]
