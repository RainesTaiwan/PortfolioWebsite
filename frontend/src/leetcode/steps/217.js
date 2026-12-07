import { L, cells, parseInts, py } from './helpers'

export function parse(t) {
  const v = parseInts(t, { min: 1, max: 12, lo: -999, hi: 999 })
  if (!v) return { error: L('Enter 1–12 integers (-999 to 999), e.g. 1,2,3,1', '請輸入 1–12 個整數（-999 到 999），例如 1,2,3,1') }
  return { value: v }
}

export function generate(nums) {
  const S = []
  const seen = []
  const snap = (o) => S.push(Object.assign({ nums, seen: [...seen], i: null, act: null, result: null }, o))
  snap({ phase: L('Setup', '初始化'), lines: [2], title: L('An empty set', '建立空集合'), desc: L('set() is an empty set; {} would be an empty dict.', 'set() 是空集合；{} 是空 dict，不是集合。'), formula: 'seen = set()' })
  for (let i = 0; i < nums.length; i++) {
    const n = nums[i]
    const ph = L(`nums[${i}] = ${n}`, `nums[${i}] = ${n}`)
    if (seen.includes(n)) {
      snap({ phase: ph, lines: [3, 4, 5], i, act: 'dup', result: true, title: L(`${n} is already in seen → True`, `${n} 已經在 seen 裡 → True`), desc: L('Second time we meet this value: a duplicate. Return immediately without scanning the rest.', '第二次遇到這個值，就是重複。立刻回傳，剩下的不用看。'), formula: `n in seen   # ${n} in ${py(seen)} → True → return True` })
      return S
    }
    snap({ phase: ph, lines: [3, 4], i, act: 'check', title: L(`${n} not seen yet`, `${n} 還沒出現過`), desc: L('Set lookup jumps straight to the right slot: O(1) on average.', '集合查詢直接跳到對應的位置，平均 O(1)。'), formula: `n in seen   # ${n} in ${py(seen)} → False` })
    seen.push(n)
    snap({ phase: ph, lines: [6], i, act: 'add', title: L(`Remember ${n}`, `記住 ${n}`), desc: L('Sets use add(), not append().', '集合用 add()，不是 append()。'), formula: `seen.add(${n})` })
  }
  snap({ phase: L('End', '結束'), lines: [7], i: nums.length, result: false, title: L('Every value was new → False', '每個值都只出現一次 → False'), desc: L('The loop finished without finding a repeat.', '整個迴圈跑完都沒有重複。'), formula: 'return False' })
  return S
}

export function render(st, lang) {
  const row = cells(st.nums.map(String), (v, i) => (i === st.i ? (st.act === 'dup' ? 'bad' : 'cur') : st.i !== null && i < st.i ? 'dim' : ''), (v, i) => i, lang)
  const dupVal = st.act === 'dup' ? st.nums[st.i] : null
  const set = cells(st.seen.map(String), (v) => (Number(v) === dupVal ? 'bad' : st.act === 'add' && Number(v) === st.nums[st.i] ? 'done' : ''), null, lang)
  const res = st.result !== null ? `<div class="row"><b>return</b><div class="cells"><div class="cell ${st.result ? 'bad' : 'done'}">${py(st.result)}</div></div></div>` : ''
  return `<div class="row"><b>nums</b><div class="cells">${row}</div></div><div class="row"><b>seen</b><div class="cells">${set}</div></div>${res}`
}

export const legend = [
  ['cur', L('Current number', '目前的數字')],
  ['done', L('Just added to seen', '剛加入 seen')],
  ['bad', L('Duplicate', '重複')]
]
