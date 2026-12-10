import { L, cells, parseInts, py } from './helpers'

export function parse(t) {
  const v = parseInts(t, { min: 3, max: 10, lo: -9, hi: 9 })
  if (!v) return { error: L('Enter 3–10 integers from −9 to 9, e.g. -1,0,1,2,-1,-4', '請輸入 3–10 個 −9 到 9 的整數，例如 -1,0,1,2,-1,-4') }
  return { value: v }
}

export function generate(input) {
  const S = []
  const nums = [...input].sort((a, b) => a - b)
  const res = []
  let i = null
  let left = null
  let right = null
  const snap = (o) => S.push(Object.assign({ nums, i, left, right, res: res.map((x) => [...x]), total: null, found: false, skip: null, done: false }, o))
  snap({ phase: L('Sort', '排序'), lines: [2, 3], title: L(`Sorted: ${py(nums)}`, `排序後：${py(nums)}`), desc: L('Sorting puts equal numbers next to each other (easy to skip duplicates) and lets two pointers work, like in 167.', '排序後，相同的數字會排在一起，方便跳過重複；也讓兩個指標能用，跟 167 一樣。'), formula: `nums.sort()   # ${py(nums)}\nres = []` })
  for (i = 0; i < nums.length - 2; i++) {
    left = null; right = null
    if (i > 0 && nums[i] === nums[i - 1]) {
      snap({ phase: L(`i = ${i}`, `i = ${i}`), lines: [4, 5, 6], skip: i, title: L(`nums[${i}] = ${nums[i]} is the same as the one before → skip`, `nums[${i}] = ${nums[i]} 跟前一個一樣 → 跳過`), desc: L(`Every triplet starting with ${nums[i]} was already found in the last round. Doing it again would only add duplicates.`, `以 ${nums[i]} 開頭的組合上一輪已經找過了，再做一次只會產生重複的答案。`), formula: `nums[${i}] == nums[${i - 1}]   # ${nums[i]} == ${nums[i - 1]} → continue` })
      continue
    }
    left = i + 1; right = nums.length - 1
    snap({ phase: L(`i = ${i}`, `i = ${i}`), lines: [4, 7], title: L(`Fix nums[${i}] = ${nums[i]}; look for two numbers that add up to ${-nums[i]}`, `固定 nums[${i}] = ${nums[i]}，找兩個加起來等於 ${-nums[i]} 的數`), desc: L('The rest is LeetCode 167: two pointers on the sorted part to the right of i.', '剩下的就是 LeetCode 167：在 i 右邊、已排序的部分用兩個指標找。'), formula: `left, right = ${left}, ${right}` })
    while (left < right) {
      const total = nums[i] + nums[left] + nums[right]
      const ph = L(`i = ${i}`, `i = ${i}`)
      const f = `total = ${nums[i]} + ${nums[left]} + ${nums[right]}   # ${total}`
      if (total < 0) {
        snap({ phase: ph, lines: [8, 9, 10, 11], total, title: L(`${total} < 0 → too small, left += 1`, `${total} < 0 → 太小，left += 1`), desc: L('Move left right to get a bigger number.', 'left 往右移，換一個比較大的數。'), formula: f + '\nleft += 1' })
        left += 1
      } else if (total > 0) {
        snap({ phase: ph, lines: [8, 9, 12, 13], total, title: L(`${total} > 0 → too big, right -= 1`, `${total} > 0 → 太大，right -= 1`), desc: L('Move right left to get a smaller number.', 'right 往左移，換一個比較小的數。'), formula: f + '\nright -= 1' })
        right -= 1
      } else {
        res.push([nums[i], nums[left], nums[right]])
        snap({ phase: ph, lines: [8, 9, 14, 15], total, found: true, title: L(`0 → found ${py([nums[i], nums[left], nums[right]])}`, `等於 0 → 找到 ${py([nums[i], nums[left], nums[right]])}`), desc: L('Save it, then move both pointers in to look for more.', '存起來，兩個指標都往內走，繼續找。'), formula: f + `\nres.append(${py([nums[i], nums[left], nums[right]])})` })
        left += 1; right -= 1
        let skipped = 0
        while (left < right && nums[left] === nums[left - 1]) { left += 1; skipped += 1 }
        snap({ phase: ph, lines: [16, 17, 18, 19], title: skipped ? L(`Skip ${skipped} repeated value(s) on the left`, `左邊跳過 ${skipped} 個重複的值`) : L('Both pointers moved in', '兩個指標都往內走'), desc: L('If the next left value is the same, it would build the same triplet again, so skip it.', '如果下一個左邊的值一樣，會組出同樣的答案，所以跳過。'), formula: `left += 1; right -= 1\nwhile left < right and nums[left] == nums[left - 1]: left += 1   # skipped ${skipped}` })
      }
    }
  }
  i = null; left = null; right = null
  snap({ phase: L('End', '結束'), lines: [20], done: true, title: L(`return ${py(res)}`, `回傳 ${py(res)}`), desc: L('One loop for i, and two pointers inside: O(n²) time. Sorting is O(n log n), which is smaller.', '外層一個 i 迴圈，裡面用兩個指標：時間 O(n²)。排序是 O(n log n)，比較小。'), formula: `return ${py(res)}` })
  return S
}

export function render(st, lang) {
  const row = cells(st.nums.map(String), (v, k) => {
    if (st.done) return ''
    if (k === st.skip) return 'pop'
    if (k === st.i) return 'done'
    if (k === st.left || k === st.right) return st.found ? 'done' : 'cur'
    if (st.i !== null && k < st.i) return 'dim'
    return ''
  }, (v, k) => (k === st.i ? `i ${k}` : k === st.left ? `L ${k}` : k === st.right ? `R ${k}` : k), lang)
  const sum = st.total !== null ? `<div class="row"><b>total</b><div class="cells"><div class="cell ${st.total === 0 ? 'done' : st.total < 0 ? 'nxt' : 'bad'}">${st.total}</div></div></div>` : ''
  const res = `<div class="row"><b>res</b><div class="cells">${st.res.length ? st.res.map((x) => `<div class="cell done" style="min-width:auto;padding:0 8px">${py(x)}</div>`).join('') : '<span class="empty">[]</span>'}</div></div>`
  return `<div class="row"><b>nums</b><div class="cells">${row}</div></div>${sum}${res}`
}

export const legend = [
  ['done', L('Fixed number i / found', '固定的 i／找到')],
  ['cur', L('left / right', 'left / right')],
  ['pop', L('Skipped duplicate', '跳過重複')],
  ['nxt', L('Sum too small', '加總太小')],
  ['bad', L('Sum too big', '加總太大')]
]
