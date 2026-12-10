import { L, cells, py } from './helpers'

export function parse(t) {
  const [a, b] = String(t).split('|')
  const nums = (a || '').split(/[,，\s]+/).filter(Boolean).map(Number)
  const target = Number((b || '').trim())
  const ok = nums.length >= 2 && nums.length <= 12 && nums.every((x) => Number.isInteger(x) && Math.abs(x) <= 99) && Number.isInteger(target) && Math.abs(target) <= 198 && nums.every((x, i) => i === 0 || nums[i - 1] <= x)
  if (!ok) return { error: L('Enter 2–12 sorted integers (−99 to 99), then | and the target, e.g. 2,7,11,15 | 9', '請輸入 2–12 個由小到大的整數（−99 到 99），再加 | 和目標值，例如 2,7,11,15 | 9') }
  return { value: { nums, target } }
}

export function generate({ nums, target }) {
  const S = []
  let left = 0
  let right = nums.length - 1
  const snap = (o) => S.push(Object.assign({ nums, target, left, right, total: null, result: null }, o))
  snap({ phase: L('Setup', '初始化'), lines: [2], title: L(`left = 0, right = ${right}`, `left = 0，right = ${right}`), desc: L('Smallest number on the left, largest on the right.', '左邊是最小的數，右邊是最大的數。'), formula: `left, right = 0, ${right}` })
  while (left < right) {
    const total = nums[left] + nums[right]
    const ph = L(`left = ${left}, right = ${right}`, `left = ${left}，right = ${right}`)
    if (total === target) {
      snap({ phase: ph, lines: [4, 5, 6], total, result: [left + 1, right + 1], title: L(`${nums[left]} + ${nums[right]} = ${total} = target → return [${left + 1}, ${right + 1}]`, `${nums[left]} + ${nums[right]} = ${total} = 目標 → 回傳 [${left + 1}, ${right + 1}]`), desc: L('The answer is 1-indexed, so add 1 to each index.', '題目的位置從 1 開始算，所以兩個索引都要 +1。'), formula: `total = ${nums[left]} + ${nums[right]}   # ${total}\nreturn [${left} + 1, ${right} + 1]` })
      return S
    }
    if (total < target) {
      snap({ phase: ph, lines: [4, 7, 8], total, title: L(`${total} < ${target} → too small, left += 1`, `${total} < ${target} → 太小，left += 1`), desc: L(`Even with the largest number left (${nums[right]}), ${nums[left]} is too small. Moving left gives a bigger number.`, `${nums[left]} 配上剩下最大的 ${nums[right]} 都不夠，所以 ${nums[left]} 不可能是答案。左邊往右移，數字會變大。`), formula: `total = ${nums[left]} + ${nums[right]}   # ${total} < ${target}\nleft += 1` })
      left += 1
    } else {
      snap({ phase: ph, lines: [4, 7, 9, 10], total, title: L(`${total} > ${target} → too big, right -= 1`, `${total} > ${target} → 太大，right -= 1`), desc: L(`Even with the smallest number left (${nums[left]}), ${nums[right]} is too big. Moving right gives a smaller number.`, `${nums[right]} 配上剩下最小的 ${nums[left]} 都太大，所以 ${nums[right]} 不可能是答案。右邊往左移，數字會變小。`), formula: `total = ${nums[left]} + ${nums[right]}   # ${total} > ${target}\nright -= 1` })
      right -= 1
    }
  }
  snap({ phase: L('End', '結束'), lines: [3], result: 'none', title: L('Pointers met: no pair adds up to the target', '兩個指標相遇：沒有任何一組加起來等於目標'), desc: L('The real problem guarantees exactly one answer, so this only happens with your own input.', '原題保證剛好有一組答案，只有自己輸入的資料才會走到這裡。'), formula: 'left < right   # False' })
  return S
}

export function render(st, lang) {
  const done = Array.isArray(st.result)
  const row = cells(st.nums.map(String), (v, i) => {
    if (done && (i === st.left || i === st.right)) return 'done'
    if (i === st.left || i === st.right) return 'cur'
    if (i < st.left || i > st.right) return 'dim'
    return ''
  }, (v, i) => (i === st.left ? `L ${i}` : i === st.right ? `R ${i}` : i), lang)
  const sum = st.total !== null ? `<div class="row"><b>total</b><div class="cells"><div class="cell ${st.total === st.target ? 'done' : st.total < st.target ? 'nxt' : 'bad'}">${st.total}</div></div></div>` : ''
  const res = done ? `<div class="row"><b>return</b><div class="cells"><div class="cell done">${py(st.result)}</div></div></div>` : ''
  return `<div class="row"><b>numbers</b><div class="cells">${row}</div></div><div class="row"><b>target</b><div class="cells"><div class="cell">${st.target}</div></div></div>${sum}${res}`
}

export const legend = [
  ['cur', L('left / right', 'left / right')],
  ['nxt', L('Sum too small', '加總太小')],
  ['bad', L('Sum too big', '加總太大')],
  ['done', L('Found', '找到了')]
]
