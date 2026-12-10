import { L, cells, py } from './helpers'

export function parse(t) {
  const s = String(t)
  if (s.length < 1 || s.length > 30 || !/^[\x20-\x7e]+$/.test(s)) return { error: L('Enter 1–30 printable ASCII characters, e.g. A man, a plan', '請輸入 1–30 個可列印的 ASCII 字元，例如 A man, a plan') }
  return { value: s }
}

const alnum = (c) => /[A-Za-z0-9]/.test(c)

export function generate(s) {
  const S = []
  let left = 0
  let right = s.length - 1
  const snap = (o) => S.push(Object.assign({ s, left, right, skip: null, match: null, result: null }, o))
  snap({ phase: L('Setup', '初始化'), lines: [2], title: L(`left = 0, right = ${right}`, `left = 0，right = ${right}`), desc: L('One pointer at each end. They walk toward each other and compare.', '頭尾各一個指標，往中間走，一路比對。'), formula: `left, right = 0, ${right}` })
  while (left < right) {
    while (left < right && !alnum(s[left])) {
      snap({ phase: L('Skip', '跳過'), lines: [4, 5], skip: left, title: L(`s[${left}] = '${s[left]}' is not a letter or digit → left += 1`, `s[${left}] = '${s[left]}' 不是字母或數字 → left += 1`), desc: L('Spaces and punctuation are ignored, so move past them.', '空白和標點不算，直接跳過。'), formula: `not '${s[left]}'.isalnum()   # True → left += 1` })
      left += 1
    }
    while (left < right && !alnum(s[right])) {
      snap({ phase: L('Skip', '跳過'), lines: [6, 7], skip: right, title: L(`s[${right}] = '${s[right]}' is not a letter or digit → right -= 1`, `s[${right}] = '${s[right]}' 不是字母或數字 → right -= 1`), desc: L('Same on the right side.', '右邊也一樣。'), formula: `not '${s[right]}'.isalnum()   # True → right -= 1` })
      right -= 1
    }
    if (left >= right) break
    const a = s[left].toLowerCase()
    const b = s[right].toLowerCase()
    if (a !== b) {
      snap({ phase: L('Compare', '比對'), lines: [8, 9], match: false, result: false, title: L(`'${a}' ≠ '${b}' → return False`, `'${a}' ≠ '${b}' → 回傳 False`), desc: L('One mismatch is enough: it is not a palindrome.', '只要有一對不一樣，就不是回文。'), formula: `'${s[left]}'.lower() != '${s[right]}'.lower()   # '${a}' != '${b}' → True` })
      return S
    }
    snap({ phase: L('Compare', '比對'), lines: [8, 10, 11], match: true, title: L(`'${a}' = '${b}' → both pointers move in`, `'${a}' = '${b}' → 兩個指標都往內走`), desc: L('lower() makes "A" and "a" equal. This pair matches, check the next one.', 'lower() 讓 "A" 和 "a" 視為相同。這一對相同，繼續比下一對。'), formula: `'${s[left]}'.lower() == '${s[right]}'.lower()   # '${a}' == '${b}'\nleft += 1; right -= 1` })
    left += 1
    right -= 1
  }
  snap({ phase: L('End', '結束'), lines: [12], result: true, title: L('Pointers met with no mismatch → return True', '兩個指標相遇，沒有不一樣的 → 回傳 True'), desc: L('Every character is visited at most once: O(n) time, O(1) extra space.', '每個字元最多看一次：時間 O(n)，額外空間 O(1)。'), formula: `return ${py(true)}` })
  return S
}

export function render(st, lang) {
  const shown = [...st.s].map((c) => (c === ' ' ? '␣' : c))
  const row = cells(shown, (v, i) => {
    if (st.result === false && (i === st.left || i === st.right)) return 'bad'
    if (i === st.skip) return 'pop'
    if (i === st.left || i === st.right) return st.match ? 'done' : 'cur'
    if (i < st.left || i > st.right) return 'dim'
    return ''
  }, (v, i) => (i === st.left && i === st.right ? 'L R' : i === st.left ? 'L' : i === st.right ? 'R' : i), lang)
  const res = st.result !== null ? `<div class="row"><b>return</b><div class="cells"><div class="cell ${st.result ? 'done' : 'bad'}">${py(st.result)}</div></div></div>` : ''
  return `<div class="row"><b>s</b><div class="cells">${row}</div></div>${res}`
}

export const legend = [
  ['cur', L('left / right', 'left / right')],
  ['pop', L('Skipped (not a letter or digit)', '跳過（不是字母或數字）')],
  ['done', L('Pair matches', '這一對相同')],
  ['bad', L('Mismatch', '不一樣')]
]
