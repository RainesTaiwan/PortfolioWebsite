import { L, cells, vstack, esc } from './helpers'

const PAIRS = { ')': '(', ']': '[', '}': '{' }
const q = (arr) => `[${arr.map((x) => `'${x}'`).join(', ')}]`

export function parse(t) {
  if (!/^[()[\]{}]{1,16}$/.test(t)) return { error: L('Use only the characters ()[]{}, 1–16 of them.', '只能輸入 ()[]{} 這六種字元，1–16 個。') }
  return { value: t }
}

export function generate(s) {
  const S = []
  const st = []
  const snap = (o) => S.push(Object.assign({ s, stack: [...st], i: null, act: null, result: null }, o))
  snap({ phase: L('Setup', '初始化'), lines: [2, 3], title: L('Lookup table and an empty stack', '準備對照表和空堆疊'), desc: L('pairs maps each closing bracket to its opener; the stack keeps openers that are still open.', 'pairs 把每個右括號對應到它的左括號；stack 存還沒關上的左括號。'), formula: 'pairs = {")": "(", "]": "[", "}": "{"}\nstack = []' })
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    if (c in PAIRS) {
      snap({ phase: L(`Char ${i}`, `第 ${i} 個字元`), lines: [4, 5], i, act: 'look', title: L(`'${c}' is a closing bracket`, `'${c}' 是右括號`), desc: L(`c in pairs is True, so it must close the most recently opened bracket (the stack top). It needs '${PAIRS[c]}'.`, `c in pairs 成立，要檢查它能不能關上最近打開的左括號（堆疊頂端）。它需要的是 '${PAIRS[c]}'。`), formula: `'${c}' in pairs → True   # needs '${PAIRS[c]}'` })
      if (!st.length) {
        snap({ phase: L('End', '結束'), lines: [6, 7], i, act: 'bad', result: false, title: L(`Empty stack: '${c}' has no partner → False`, `堆疊是空的：'${c}' 沒有對象 → False`), desc: L('No bracket is open, so this closer is extra. or short-circuits, so pop() never runs.', '沒有任何還沒關上的左括號，這個右括號多出來了。or 短路，不會執行 pop。'), formula: 'not stack → True → return False' })
        return S
      }
      const top = st.pop()
      if (top !== PAIRS[c]) {
        snap({ phase: L('End', '結束'), lines: [6, 7], i, act: 'bad', popped: top, result: false, title: L(`Popped '${top}', not '${PAIRS[c]}' → False`, `pop 出 '${top}'，不是 '${PAIRS[c]}' → False`), desc: L(`The latest opener is '${top}' but '${c}' tries to close it: wrong order or wrong type.`, `最近打開的是 '${top}'，卻被 '${c}' 關上，順序或種類不對。`), formula: `stack.pop() != pairs['${c}']   # '${top}' != '${PAIRS[c]}' → return False` })
        return S
      }
      snap({ phase: L(`Char ${i}`, `第 ${i} 個字元`), lines: [6], i, act: 'match', popped: top, title: L(`Popped '${top}': a match`, `pop 出 '${top}'：配對成功`), desc: L(`'${top}' and '${c}' form a pair; it is closed and removed from the stack.`, `'${top}' 和 '${c}' 是一對，這組括號關好了，從堆疊移除。`), formula: `stack.pop() != pairs['${c}']   # '${top}' == '${PAIRS[c]}' → continue` })
    } else {
      st.push(c)
      snap({ phase: L(`Char ${i}`, `第 ${i} 個字元`), lines: [8, 9], i, act: 'push', title: L(`'${c}' is an opener: push`, `'${c}' 是左括號：push`), desc: L('Openers wait on the stack for a closer.', '左括號先放進堆疊，等之後的右括號來關。'), formula: `stack.append('${c}')   # stack = ${q(st)}` })
    }
  }
  const ok = st.length === 0
  snap({ phase: L('End', '結束'), lines: [10], i: s.length, result: ok, title: ok ? L('Scan finished, stack empty → True', '掃完了，堆疊是空的 → True') : L(`Scan finished, ${st.length} still open → False`, `掃完了，還剩 ${st.length} 個沒關上 → False`), desc: ok ? L('Every opener was closed correctly.', '每個左括號都被正確關上。') : L('Some openers were never closed.', '有左括號一直沒有被關上。'), formula: `return not stack   # ${ok ? 'True' : 'False'}` })
  return S
}

export function render(st, lang) {
  const sRow = cells([...st.s], (v, i) => (i === st.i ? (st.act === 'bad' ? 'bad' : st.act === 'match' ? 'done' : st.act === 'push' ? 'cur' : 'pop') : st.i !== null && i < st.i ? 'dim' : ''), (v, i) => i, lang)
  const note = lang === 'zh' ? '還沒關上的左括號；最上面是最晚打開的' : 'Openers still open; the top was opened last'
  const popped = st.popped ? `<div class="row"><b>${lang === 'zh' ? 'pop 出' : 'popped'}</b><div class="cells"><div class="cell ${st.act === 'bad' ? 'bad' : 'done'}">${esc(st.popped)}</div></div></div>` : ''
  const res = st.result !== null ? `<div class="row"><b>return</b><div class="cells"><div class="cell ${st.result ? 'done' : 'bad'}">${st.result ? 'True' : 'False'}</div></div></div>` : ''
  return `<div class="row"><b>s</b><div class="cells">${sRow}</div></div>
  <div class="row"><b>stack</b><div>${vstack(st.stack, 'nxt', lang)}<div class="hint">${note}</div></div></div>${popped}${res}`
}

export const legend = [
  ['pop', L('Being checked', '正在檢查')],
  ['cur', L('Just pushed', '剛 push')],
  ['done', L('Matched', '配對成功')],
  ['bad', L('Invalid', '不合法')]
]
