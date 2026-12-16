import { L, cells, vstack } from './helpers'

const OPS = ['+', '-', '*', '/']
const ERR = L('Enter 1–15 tokens: whole numbers from -99 to 99 and + - * /, as a valid expression, e.g. 4 13 5 / +', '請輸入 1–15 個 token：-99 到 99 的整數和 + - * /，要是合法的算式，例如 4 13 5 / +')

export function parse(t) {
  const toks = String(t).trim().replace(/^\[|\]$/g, '').split(/[,，\s]+/).map((x) => x.replace(/^["']|["']$/g, '')).filter(Boolean)
  if (toks.length < 1 || toks.length > 15) return { error: ERR }
  const st = []
  for (const x of toks) {
    if (OPS.includes(x)) {
      if (st.length < 2) return { error: ERR }
      const b = st.pop(); const a = st.pop()
      if (x === '/' && b === 0) return { error: L('That expression divides by zero.', '這個算式會除以 0。') }
      st.push(x === '+' ? a + b : x === '-' ? a - b : x === '*' ? a * b : Math.trunc(a / b))
    } else if (/^-?\d{1,2}$/.test(x)) st.push(Number(x))
    else return { error: ERR }
  }
  if (st.length !== 1) return { error: ERR }
  return { value: toks }
}

export function generate(tokens) {
  const S = []
  const st = []
  const snap = (o) => S.push(Object.assign({ tokens, i: null, stack: [...st], pulled: [], done: false }, o))
  snap({ phase: L('Setup', '初始化'), lines: [2], title: L('stack = [] (an empty spike)', 'stack = []（空的插針）'), desc: L('Read the tokens left to right.', '從左往右讀 token。'), formula: 'stack = []' })
  tokens.forEach((tok, i) => {
    const ph = L(`Token ${i}: "${tok}"`, `第 ${i} 個 token："${tok}"`)
    if (OPS.includes(tok)) {
      const b = st[st.length - 1]
      const a = st[st.length - 2]
      snap({ phase: ph, lines: [4, 5, 6], i, pulled: [st.length - 2, st.length - 1], title: L(`"${tok}" is an operator: pull two slips`, `"${tok}" 是運算符號：拔兩張下來`), desc: L(`First pull: b = ${b} (the right side). Second pull: a = ${a}.`, `第一張拔下來：b = ${b}（右邊）。第二張：a = ${a}。`), formula: `b = stack.pop()   # ${b}\na = stack.pop()   # ${a}` })
      st.pop(); st.pop()
      let r, line, f
      if (tok === '+') { r = a + b; line = 7; f = `${a} + ${b}` }
      else if (tok === '-') { r = a - b; line = 8; f = `${a} - ${b}` }
      else if (tok === '*') { r = a * b; line = 9; f = `${a} * ${b}` }
      else { r = Math.trunc(a / b); line = 10; f = `int(${a} / ${b})` }
      st.push(r)
      const note = tok === '/' && a / b !== r ? L(` ${a} / ${b} = ${+(a / b).toFixed(3)}; drop the decimals (toward zero).`, ` ${a} / ${b} = ${+(a / b).toFixed(3)}；去掉小數（往 0 取整）。`) : L('', '')
      snap({ phase: ph, lines: [line], i, title: L(`${f} = ${r}, put it back`, `${f} = ${r}，插回去`), desc: L(`a ${tok} b, not b ${tok} a.${note.en}`, `是 a ${tok} b，不是 b ${tok} a。${note.zh}`), formula: `stack.append(${f})   # stack = [${st.join(', ')}]` })
    } else {
      st.push(Number(tok))
      snap({ phase: ph, lines: [11, 12], i, title: L(`"${tok}" is a number: put it on the spike`, `"${tok}" 是數字：插上去`), desc: L('Turn the string into an int first.', '先把字串轉成 int。'), formula: `stack.append(int("${tok}"))   # stack = [${st.join(', ')}]` })
    }
  })
  snap({ phase: L('End', '結束'), lines: [13], done: true, title: L(`return ${st[0]}`, `回傳 ${st[0]}`), desc: L('One slip left: that is the answer.', '只剩一張：那就是答案。'), formula: `return stack[0]   # ${st[0]}` })
  return S
}

export function render(st, lang) {
  const row = cells(st.tokens, (v, i) => (st.done ? 'done' : i === st.i ? 'nxt' : st.i !== null && i < st.i ? 'dim' : ''), (v, i) => i, lang)
  const pulled = new Set(st.pulled)
  const board = vstack(st.stack.map((v, k) => (pulled.has(k) ? `${k === st.stack.length - 1 ? 'b' : 'a'} = ${v}` : String(v))), st.pulled.length ? 'bad' : 'cur', lang)
  const note = lang === 'zh' ? '由下往上：最上面的最先拿' : 'Bottom to top: the top comes off first'
  return `<div class="row"><b>tokens</b><div class="cells">${row}</div></div>`
    + `<div class="row"><b>stack</b><div>${board}<div class="hint">${note}</div></div></div>`
}

export const legend = [
  ['nxt', L('Current token', '目前的 token')],
  ['cur', L('Top of the stack', '最上面')],
  ['bad', L('Being pulled (top = b)', '被拔下來（最上面 = b）')]
]
