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
  snap({ phase: L('Setup', '初始化'), lines: [2, 3], title: L('answer all 0, empty waiting board', 'answer 全部是 0，等待板是空的'), desc: L('The stack holds the indices of days still waiting for a warmer day.', 'stack 放還在等更暖日子的「索引」。'), formula: `answer = [0] * ${temps.length}\nstack = []` })
  temps.forEach((t, i) => {
    const ph = L(`Day ${i}`, `第 ${i} 天`)
    while (st.length && temps[st[st.length - 1]] < t) {
      const j = st[st.length - 1]
      snap({ phase: ph, lines: [4, 5], today: i, hit: j, title: L(`Top is day ${j} (${temps[j]}) < ${t}`, `最上面是第 ${j} 天（${temps[j]}）< ${t}`), desc: L(`Day ${j} has been waiting for something warmer than ${temps[j]}. Today is.`, `第 ${j} 天在等比 ${temps[j]} 暖的日子，今天就是。`), formula: `temperatures[stack[-1]] < t   # ${temps[j]} < ${t} → True` })
      st.pop()
      ans[j] = i - j
      snap({ phase: ph, lines: [6, 7], today: i, title: L(`answer[${j}] = ${i} - ${j} = ${i - j}`, `answer[${j}] = ${i} - ${j} = ${i - j}`), desc: L(`Day ${j} leaves the board with its answer. Check the new top.`, `第 ${j} 天帶著答案離開板子，再看新的最上面。`), formula: `j = stack.pop()   # ${j}\nanswer[${j}] = ${i} - ${j}   # ${i - j}` })
    }
    const top = st.length ? st[st.length - 1] : null
    st.push(i)
    snap({
      phase: ph, lines: [8], today: i,
      title: L(`Day ${i} (${t}) goes on the board`, `第 ${i} 天（${t}）上板子等`),
      desc: top === null ? L('Nothing colder on top, the board was empty or now is.', '板子上沒有比它冷的，所以直接上去。') : L(`Stops at day ${top} (${temps[top]}), which is not colder. Today waits on top of it.`, `碰到第 ${top} 天（${temps[top]}）不比它冷就停，今天疊在它上面等。`),
      formula: `stack.append(${i})   # stack = [${st.join(', ')}]`
    })
  })
  snap({ phase: L('End', '結束'), lines: [9], done: true, title: L(`return [${ans.join(', ')}]`, `回傳 [${ans.join(', ')}]`), desc: st.length ? L(`Days ${st.join(', ')} never saw a warmer day: they keep 0.`, `第 ${st.join('、')} 天之後都沒有更暖的天，維持 0。`) : L('Every day found a warmer day.', '每一天都等到了更暖的日子。'), formula: `return answer   # [${ans.join(', ')}]` })
  return S
}

export function render(st, lang) {
  const waiting = new Set(st.stack)
  const tRow = cells(st.temps.map(String), (v, i) => (i === st.hit ? 'bad' : i === st.today ? 'nxt' : waiting.has(i) ? 'cur' : st.today !== null && i > st.today ? 'dim' : ''), (v, i) => i, lang)
  const aRow = cells(st.ans.map(String), (v, i) => (st.done ? 'done' : ''), (v, i) => i, lang)
  const board = vstack(st.stack.map((j) => `d${j} ${st.temps[j]}`), 'cur', lang)
  const note = lang === 'zh' ? '由下往上：越上面越冷' : 'Bottom to top: colder toward the top'
  return `<div class="row"><b>temps</b><div class="cells">${tRow}</div></div>`
    + `<div class="row"><b>stack</b><div>${board}<div class="hint">${note}</div></div></div>`
    + `<div class="row"><b>answer</b><div class="cells">${aRow}</div></div>`
}

export const legend = [
  ['nxt', L('Today', '今天')],
  ['cur', L('Waiting on the board', '在板子上等')],
  ['bad', L('Colder, gets answered now', '比今天冷，現在被回答')]
]
