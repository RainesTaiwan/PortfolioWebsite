import { L, cells, vstack, esc } from './helpers'

const q = (arr) => `[${arr.map((x) => `'${x}'`).join(', ')}]`

export function parse(t) {
  if (!/^[a-z]{1,16}$/.test(t)) return { error: L('Enter 1–16 lowercase letters (e.g. abbaca).', '請輸入 1–16 個小寫英文字母（例如 abbaca）。') }
  return { value: t }
}

export function generate(s) {
  const S = []
  const st = []
  const snap = (o) => S.push(Object.assign({ s, stack: [...st], i: null, act: null }, o))
  snap({ phase: L('Setup', '初始化'), lines: [1, 2], title: L('Start with an empty stack', '準備一個空的堆疊'), desc: L('The stack holds the letters kept so far; its top is the most recent one.', 'stack 用來存「目前保留下來的字母」，頂端是最後保留的那一個。'), formula: 'stack = []' })
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    const top = st.length ? st[st.length - 1] : null
    const same = top === c
    snap({
      phase: L(`Letter ${i}`, `讀第 ${i} 個字母`), lines: [3, 4], i,
      title: L(`Read s[${i}] = '${c}' and compare with the top`, `讀到 s[${i}] = '${c}'，跟頂端比較`),
      desc: top === null
        ? L('The stack is empty, so there is nothing to compare, so the condition is False.', '堆疊是空的，沒有可以比較的字母，條件不成立。')
        : same
          ? L(`The top is also '${top}': two equal neighbours, so they cancel.`, `頂端也是 '${top}'，兩個相鄰而且相同，可以抵銷。`)
          : L(`The top is '${top}', different from '${c}', so nothing cancels.`, `頂端是 '${top}'，跟 '${c}' 不同，不能抵銷。`),
      formula: top === null ? 'stack and ...   # empty stack → False' : `stack[-1] == '${c}'   # '${top}' == '${c}' → ${same ? 'True' : 'False'}`
    })
    if (same) {
      st.pop()
      snap({ phase: L(`Letter ${i}`, `讀第 ${i} 個字母`), lines: [5], i, act: 'pop', title: L(`pop(): '${c}' and the top '${c}' disappear together`, `pop()：'${c}' 跟頂端 '${c}' 一起消失`), desc: L(`The top '${c}' is removed and '${c}' itself is not pushed, so the pair is deleted. The new top is their left neighbour.`, `頂端的 '${c}' 被移除，'${c}' 本身也不放進去，等於這一對被刪掉了。新的頂端就是它們左邊的鄰居。`), formula: `stack.pop()   # stack = ${q(st)}` })
    } else {
      st.push(c)
      snap({ phase: L(`Letter ${i}`, `讀第 ${i} 個字母`), lines: [6, 7], i, act: 'push', title: L(`push: put '${c}' on the stack`, `push：把 '${c}' 放上堆疊`), desc: L(`'${c}' is kept for now and becomes the new top, waiting to be compared with the next letter.`, `'${c}' 暫時保留，成為新的頂端，等著跟下一個字母比較。`), formula: `stack.append('${c}')   # stack = ${q(st)}` })
    }
  }
  snap({ phase: L('Done', '完成'), lines: [8], i: s.length, done: true, title: L(`Return "${st.join('')}"`, `回傳 "${st.join('')}"`), desc: L('The letters left in the stack, bottom to top, are what cannot be removed.', '堆疊裡剩下的字母由下往上，就是沒辦法再刪的結果。'), formula: `return "".join(stack)   # "${st.join('')}"` })
  return S
}

export function render(st, lang) {
  const sRow = cells([...st.s], (v, i) => (i === st.i ? (st.act === 'pop' ? 'bad' : st.act === 'push' ? 'cur' : 'pop') : st.i !== null && i < st.i ? 'dim' : ''), (v, i) => i, lang)
  const note = lang === 'zh' ? '由下往上疊，最上面是頂端 stack[-1]' : 'Bottom to top; the top is stack[-1]'
  return `<div class="row"><b>s</b><div class="cells">${sRow}</div></div>
  <div class="row"><b>stack</b><div>${vstack(st.stack, st.act === 'push' ? 'cur' : 'nxt', lang)}<div class="hint">${note}</div></div></div>
  ${st.done ? `<div class="row"><b>return</b><div class="cells"><div class="cell done">"${esc(st.stack.join(''))}"</div></div></div>` : ''}`
}

export const legend = [
  ['pop', L('Letter being compared', '正在比較的字母')],
  ['cur', L('Just pushed', '剛 push')],
  ['bad', L('Cancelled (pop)', '抵銷（pop）')],
  ['nxt', L('Current top', '目前頂端')]
]
