import { L, cells, vstack, parseInts } from './helpers'

export function parse(t) {
  const temps = parseInts(t, { min: 1, max: 12, lo: 30, hi: 100 })
  if (!temps) return { error: L('Enter 1–12 temperatures from 30 to 100, e.g. 73,74,75,71,69,72,76,73', '請輸入 1–12 個 30 到 100 的溫度，例如 73,74,75,71,69,72,76,73') }
  return { value: { temps } }
}

export function generate({ temps }) {
  const S = []
  const ans = temps.map(() => 0)
  const st = []
  const snap = (o) => S.push(Object.assign({ temps, ans: [...ans], stack: [...st], today: null, hit: null, done: false }, o))
  snap({ phase: L('Setup', '初始化'), lines: [2, 3], title: L('answer all 0, no boxes stacked yet', 'answer 全部是 0，還沒有箱子'), desc: L('The stack holds the indices (box numbers) still waiting for a heavier, warmer one.', 'stack 放的是還在等更重（更暖）箱子的「編號」。'), formula: `answer = [0] * ${temps.length}\nstack = []` })
  temps.forEach((t, i) => {
    const ph = L(`Day ${i}`, `第 ${i} 天`)
    while (st.length && temps[st[st.length - 1]] < t) {
      const j = st[st.length - 1]
      snap({ phase: ph, lines: [4, 5], today: i, hit: j, title: L(`Top is day ${j} (${temps[j]}) < ${t}`, `最上面是第 ${j} 天（${temps[j]}）< ${t}`), desc: L(`Box ${j} (${temps[j]}) is lighter than today's ${t}, so it comes off: today is its first heavier box.`, `#${j}（${temps[j]}）比今天的 ${t} 輕，要拿下來：今天就是它之後第一個比它重的。`), formula: `temperatures[stack[-1]] < t   # ${temps[j]} < ${t} → True` })
      st.pop()
      ans[j] = i - j
      snap({ phase: ph, lines: [6, 7], today: i, title: L(`answer[${j}] = ${i} - ${j} = ${i - j}`, `answer[${j}] = ${i} - ${j} = ${i - j}`), desc: L(`Box ${j} comes off with its answer. Check the new top.`, `#${j} 帶著答案拿下來，再看新的最上面。`), formula: `j = stack.pop()   # ${j}\nanswer[${j}] = ${i} - ${j}   # ${i - j}` })
    }
    const top = st.length ? st[st.length - 1] : null
    st.push(i)
    snap({
      phase: ph, lines: [8], today: i,
      title: L(`Box ${i} (${t}) goes on top`, `#${i}（${t}）放上去`),
      desc: top === null ? L('Nothing lighter on top, so it goes straight on.', '上面沒有比它輕的，直接放上去。') : L(`Stops at box ${top} (${temps[top]}), which is not lighter. Today goes on top of it.`, `碰到 #${top}（${temps[top]}）不比它輕就停，今天疊在它上面。`),
      formula: `stack.append(${i})   # stack = [${st.join(', ')}]`
    })
  })
  snap({ phase: L('End', '結束'), lines: [9], done: true, title: L(`return [${ans.join(', ')}]`, `回傳 [${ans.join(', ')}]`), desc: st.length ? L(`Boxes ${st.join(', ')} are still stacked: nothing heavier came after them, so they keep 0.`, `#${st.join('、#')} 還留在疊上：之後沒有更重的，維持 0。`) : L('Every box was taken off: each found a heavier one.', '每個箱子都被拿下來了：都等到了更重的。'), formula: `return answer   # [${ans.join(', ')}]` })
  return S
}

export function render(st, lang) {
  const waiting = new Set(st.stack)
  const tRow = cells(st.temps.map(String), (v, i) => (i === st.hit ? 'bad' : i === st.today ? 'nxt' : waiting.has(i) ? 'cur' : st.today !== null && i > st.today ? 'dim' : ''), (v, i) => i, lang)
  const aRow = cells(st.ans.map(String), (v, i) => (st.done ? 'done' : ''), (v, i) => i, lang)
  const board = vstack(st.stack.map((j) => `#${j} ${st.temps[j]}`), 'cur', lang)
  const note = lang === 'zh' ? '由下往上：越上面越輕（越冷）' : 'Bottom to top: lighter (colder) toward the top'
  return `<div class="row"><b>temps</b><div class="cells">${tRow}</div></div>`
    + `<div class="row"><b>stack</b><div>${board}<div class="hint">${note}</div></div></div>`
    + `<div class="row"><b>answer</b><div class="cells">${aRow}</div></div>`
}

export const legend = [
  ['nxt', L('Today', '今天')],
  ['cur', L('Still stacked', '還在疊上')],
  ['bad', L('Lighter, comes off now', '比今天輕，現在拿下來')]
]
