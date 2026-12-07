import { L, cells, parseInts, py } from './helpers'

export function parse(t) {
  const v = parseInts(t, { min: 2, max: 8, lo: -30, hi: 30 })
  if (!v) return { error: L('Enter 2–8 integers from -30 to 30, e.g. 1,2,3,4', '請輸入 2–8 個 -30 到 30 的整數，例如 1,2,3,4') }
  return { value: v }
}

export function generate(nums) {
  const n = nums.length
  const S = []
  const res = Array(n).fill(1)
  let left = 1
  let right = 1
  const snap = (o) => S.push(Object.assign({ nums, res: [...res], left, right, i: null, pass: null, act: null, result: null }, o))
  snap({ phase: L('Setup', '初始化'), lines: [2, 3, 4], title: L('res starts as all 1s; left = 1', 'res 全部先放 1；left = 1'), desc: L('1 is the identity for multiplication. left = product of everything to the LEFT of i (nothing yet).', '1 是乘法的起點。left = i 左邊所有數字的乘積（一開始左邊什麼都沒有）。'), formula: `res = [1] * ${n}\nleft = 1` })
  for (let i = 0; i < n; i++) {
    const ph = L(`Left pass i = ${i}`, `左往右 i = ${i}`)
    res[i] = left
    snap({ phase: ph, lines: [5, 6], i, pass: 'L', act: 'write', title: L(`res[${i}] = left = ${left}`, `res[${i}] = left = ${left}`), desc: L(`Write BEFORE multiplying nums[${i}] in, so res[${i}] holds only what is left of i.`, `先寫入，再把 nums[${i}] 乘進去，所以 res[${i}] 只包含 i 左邊的乘積。`), formula: `res[${i}] = left   # ${left}` })
    const before = left
    left *= nums[i]
    snap({ phase: ph, lines: [7], i, pass: 'L', act: 'acc', title: L(`left = ${before} × ${nums[i]} = ${left}`, `left = ${before} × ${nums[i]} = ${left}`), desc: L('Now left covers indexes 0..i, ready for i + 1.', '現在 left 涵蓋索引 0..i，給下一格用。'), formula: `left *= nums[${i}]   # ${left}` })
  }
  snap({ phase: L('Switch', '換方向'), lines: [8], pass: 'R', title: L('Left pass done; right = 1', '左邊做完；right = 1'), desc: L('res now holds left-products. Walk back from the end multiplying in right-products.', 'res 現在存的是左邊乘積。從最後面往回走，把右邊乘積乘上去。'), formula: `right = 1   # res = ${py(res)}` })
  for (let i = n - 1; i >= 0; i--) {
    const ph = L(`Right pass i = ${i}`, `右往左 i = ${i}`)
    const was = res[i]
    res[i] *= right
    snap({ phase: ph, lines: [9, 10], i, pass: 'R', act: 'write', title: L(`res[${i}] = ${was} × ${right} = ${res[i]}`, `res[${i}] = ${was} × ${right} = ${res[i]}`), desc: L('Multiply (*=), do not overwrite: the left-product must stay.', '用乘的（*=），不要覆蓋：左邊乘積要保留。'), formula: `res[${i}] *= right   # ${was} × ${right} = ${res[i]}` })
    const before = right
    right *= nums[i]
    snap({ phase: ph, lines: [11], i, pass: 'R', act: 'acc', title: L(`right = ${before} × ${nums[i]} = ${right}`, `right = ${before} × ${nums[i]} = ${right}`), desc: L('range(n - 1, -1, -1) stops at -1 so index 0 is included.', 'range(n - 1, -1, -1) 停在 -1，所以會包含索引 0。'), formula: `right *= nums[${i}]   # ${right}` })
  }
  snap({ phase: L('End', '結束'), lines: [12], result: [...res], title: L(`Return ${py(res)}`, `回傳 ${py(res)}`), desc: L('Each answer = left-product × right-product. No division, O(n) time, O(1) extra space.', '每格 = 左邊乘積 × 右邊乘積。沒有除法，時間 O(n)，額外空間 O(1)。'), formula: `return res   # ${py(res)}` })
  return S
}

export function render(st, lang) {
  const side = (i) => (st.i === null ? '' : st.pass === 'L' ? (i < st.i || (st.act === 'acc' && i === st.i) ? 'nxt' : '') : i > st.i || (st.act === 'acc' && i === st.i) ? 'pop' : '')
  const nrow = cells(st.nums.map(String), (v, i) => (i === st.i ? 'cur' : side(i)), (v, i) => i, lang)
  const rrow = cells(st.res.map(String), (v, i) => (st.result ? 'done' : i === st.i && st.act === 'write' ? 'cur' : ''), (v, i) => i, lang)
  return `<div class="row"><b>nums</b><div class="cells">${nrow}</div></div>
  <div class="row"><b>left</b><div class="cells"><div class="cell nxt">${st.left}</div></div></div>
  <div class="row"><b>right</b><div class="cells"><div class="cell pop">${st.right}</div></div></div>
  <div class="row"><b>res</b><div class="cells">${rrow}</div></div>`
}

export const legend = [
  ['cur', L('Current index', '目前的索引')],
  ['nxt', L('Inside left product', '包含在 left 乘積')],
  ['pop', L('Inside right product', '包含在 right 乘積')],
  ['done', L('Final answer', '最終答案')]
]
