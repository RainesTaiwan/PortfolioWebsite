import { L, chain, parseInts, py } from './helpers'

export function parse(t) {
  const v = parseInts(t, { min: 0, max: 10, lo: -100, hi: 100 })
  if (!v) return { error: L('Enter 0–10 integers from -100 to 100, e.g. 1,1,2,3,3', '請輸入 0–10 個 -100 到 100 的整數，例如 1,1,2,3,3') }
  for (let i = 1; i < v.length; i++) if (v[i] < v[i - 1]) return { error: L('The list must be sorted in ascending order.', '串列必須由小到大排序。') }
  return { value: v }
}

export function generate(input) {
  const vals = [...input]
  const S = []
  let cur = 0
  const snap = (o) => S.push(Object.assign({ vals: [...vals], cur, removed: null, result: null }, o))
  snap({ phase: L('Setup', '初始化'), lines: [2], title: vals.length ? L('cur starts at the head', 'cur 從 head 開始') : L('Empty list: cur is None', '空串列：cur 是 None'), desc: L('Sorted means equal values sit next to each other, so we only ever compare a node with the next one.', '排序過代表相同的值一定相鄰，所以只要比較「目前節點」和「下一個節點」。'), formula: 'cur = head' })
  let step = 0
  for (;;) {
    const ok = cur < vals.length && cur + 1 < vals.length
    snap({ phase: L(`Check ${++step}`, `第 ${step} 次檢查`), lines: [3], act: 'check', title: ok ? L('cur and cur.next exist → compare', 'cur 和 cur.next 都存在 → 比較') : L('No next node → stop', '沒有下一個節點 → 停止'), desc: ok ? L(`Compare ${vals[cur]} with ${vals[cur + 1]}.`, `比較 ${vals[cur]} 和 ${vals[cur + 1]}。`) : L('Nothing left to compare.', '已經沒有可以比較的節點了。'), formula: `while cur and cur.next:   # ${ok ? 'True' : 'False'}` })
    if (!ok) break
    if (vals[cur] === vals[cur + 1]) {
      snap({ phase: L(`Check ${step}`, `第 ${step} 次檢查`), lines: [4], act: 'dup', title: L(`${vals[cur]} == ${vals[cur + 1]}: duplicate`, `${vals[cur]} == ${vals[cur + 1]}：重複`), desc: L('The next node repeats the current value.', '下一個節點的值和目前一樣。'), formula: `cur.val == cur.next.val   # ${vals[cur]} == ${vals[cur + 1]} → True` })
      const gone = vals.splice(cur + 1, 1)[0]
      snap({ phase: L(`Check ${step}`, `第 ${step} 次檢查`), lines: [5], act: 'skip', removed: gone, title: L(`Unlink the duplicate ${gone}; cur stays put`, `把重複的 ${gone} 跳過（拆掉連結），cur 不動`), desc: L('cur.next now points one node further. cur does NOT move: the new next node might be a duplicate too (e.g. 1,1,1).', 'cur.next 改指向再下一個節點。cur 不移動，因為新的下一個節點可能也重複（例如 1,1,1）。'), formula: 'cur.next = cur.next.next' })
    } else {
      snap({ phase: L(`Check ${step}`, `第 ${step} 次檢查`), lines: [4, 6], act: 'diff', title: L(`${vals[cur]} != ${vals[cur + 1]}: different`, `${vals[cur]} != ${vals[cur + 1]}：不同`), desc: L('No duplicate here.', '這裡沒有重複。'), formula: `cur.val == cur.next.val   # ${vals[cur]} == ${vals[cur + 1]} → False` })
      cur++
      snap({ phase: L(`Check ${step}`, `第 ${step} 次檢查`), lines: [7], act: 'move', title: L(`Move cur forward to ${vals[cur]}`, `cur 往前走到 ${vals[cur]}`), desc: L('Only move when the values differ.', '只有值不同時才往前走。'), formula: 'cur = cur.next' })
    }
  }
  snap({ phase: L('End', '結束'), lines: [8], result: [...vals], title: L('Return head', '回傳 head'), desc: L('The list was changed in place; head is still the first node.', '串列是原地修改的，head 仍然是第一個節點。'), formula: `return head   # ${py(vals)}` })
  return S
}

export function render(st, lang) {
  const marks = {}
  if (st.cur < st.vals.length && st.result === null) marks[st.cur] = 'cur'
  const cls = (v, i) => (st.result !== null ? 'done' : i === st.cur ? 'cur' : i === st.cur + 1 && (st.act === 'dup' || st.act === 'check' || st.act === 'diff') ? (st.act === 'dup' ? 'bad' : 'nxt') : i < st.cur ? 'dim' : '')
  const rm = st.removed !== null ? `<div class="row"><b>${lang === 'zh' ? '已拆掉' : 'unlinked'}</b><div class="cells"><div class="cell bad">${st.removed}</div></div></div>` : ''
  return `<div class="row"><b>list</b><div>${chain(st.vals, cls, marks, lang)}</div></div>${rm}`
}

export const legend = [
  ['cur', L('cur', 'cur')],
  ['nxt', L('cur.next (compared)', 'cur.next（比較中）')],
  ['bad', L('Duplicate', '重複')],
  ['done', L('Result', '結果')]
]
