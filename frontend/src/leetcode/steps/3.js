import { L, cells } from './helpers'
import { esc } from '../../utils/md'

export function parse(t) {
  const s = String(t)
  if (s.length < 1 || s.length > 16 || !/^[\x20-\x7e]+$/.test(s)) return { error: L('Enter 1–16 printable ASCII characters, e.g. abcabcbb', '請輸入 1–16 個可列印的 ASCII 字元，例如 abcabcbb') }
  return { value: s }
}

const show = (c) => (c === ' ' ? '␣' : c)

export function generate(s) {
  const S = []
  const last = {}
  let left = 0
  let best = 0
  let bestRange = null
  const snap = (o) => S.push(Object.assign({ s, left, right: null, last: { ...last }, best, bestRange: bestRange && [...bestRange], done: false, hit: null }, o))
  snap({ phase: L('Setup', '初始化'), lines: [2, 3, 4], title: L('last = {}, left = 0, best = 0', 'last = {}，left = 0，best = 0'), desc: L('The window is empty. last will remember where each character was seen.', '視窗是空的。last 會記住每個字元在哪裡出現過。'), formula: 'last = {}\nleft = 0\nbest = 0' })
  for (let right = 0; right < s.length; right++) {
    const ch = s[right]
    const ph = L(`right = ${right}`, `right = ${right}`)
    const seen = ch in last
    const inside = seen && last[ch] >= left
    if (inside) {
      const old = last[ch]
      snap({ phase: ph, lines: [5, 6], right, hit: old, title: L(`'${show(ch)}' is already in the window at ${old}`, `'${show(ch)}' 已經在視窗裡，位置 ${old}`), desc: L(`last['${show(ch)}'] = ${old} ≥ left = ${left}, so the window would have a repeat.`, `last['${show(ch)}'] = ${old} ≥ left = ${left}，視窗會有重複。`), formula: `if '${show(ch)}' in last and ${old} >= ${left}:   # True` })
      left = old + 1
    }
    last[ch] = right
    const len = right - left + 1
    const old = best
    if (len > best) {
      best = len
      bestRange = [left, right]
    }
    let title, desc
    if (inside) {
      title = L(`left jumps to ${left}; window length ${len}`, `left 跳到 ${left}；視窗長度 ${len}`)
      desc = L(`Every window still holding the old '${show(ch)}' repeats, so skip them all at once.`, `所有還包含舊的 '${show(ch)}' 的視窗都會重複，所以一次全部跳過。`)
    } else if (seen) {
      title = L(`'${show(ch)}' was seen at ${S[S.length - 1].last[ch]}, but that's left of the window`, `'${show(ch)}' 在位置 ${S[S.length - 1].last[ch]} 出現過，但已經在視窗左邊外面`)
      desc = L(`last['${show(ch)}'] < left = ${left}, so it isn't a repeat. Window length ${len}.`, `last['${show(ch)}'] < left = ${left}，不算重複。視窗長度 ${len}。`)
    } else {
      title = L(`Add '${show(ch)}': window length ${len}`, `加入 '${show(ch)}'：視窗長度 ${len}`)
      desc = len > old ? L(`New best: ${len}.`, `新的最佳：${len}。`) : L(`best stays ${best}.`, `best 維持 ${best}。`)
    }
    snap({ phase: ph, lines: inside ? [7, 8, 9] : [5, 6, 8, 9], right, title, desc, formula: `${inside ? `left = last['${show(ch)}'] + 1   # ${left}\n` : ''}last['${show(ch)}'] = ${right}\nbest = max(${old}, ${right} - ${left} + 1)   # ${best}` })
  }
  snap({ phase: L('End', '結束'), lines: [10], done: true, title: L(`return ${best}`, `回傳 ${best}`), desc: bestRange ? L(`Longest: "${s.slice(bestRange[0], bestRange[1] + 1)}" (positions ${bestRange[0]}–${bestRange[1]}).`, `最長的是 "${s.slice(bestRange[0], bestRange[1] + 1)}"（位置 ${bestRange[0]}–${bestRange[1]}）。`) : '', formula: `return best   # ${best}` })
  return S
}

export function render(st, lang) {
  const row = cells([...st.s].map(show), (v, i) => {
    if (st.done) return st.bestRange && i >= st.bestRange[0] && i <= st.bestRange[1] ? 'done' : 'dim'
    if (i === st.hit) return 'nxt'
    if (st.right !== null && i >= st.left && i <= st.right) return 'cur'
    if (st.right !== null && i > st.right) return 'dim'
    return ''
  }, (v, i) => (i === st.left && !st.done ? `L ${i}` : i === st.right && !st.done ? `R ${i}` : i), lang)
  const entries = Object.entries(st.last).map(([k, v]) => `${esc(show(k))}:${v}`).join('  ')
  return `<div class="row"><b>s</b><div class="cells">${row}</div></div>`
    + `<div class="row"><b>last</b><div class="mono">{ ${entries} }</div></div>`
    + `<div class="row"><b>best</b><div class="cells"><div class="cell ${st.done ? 'done' : ''}">${st.best}</div></div></div>`
}

export const legend = [
  ['cur', L('Window (no repeats)', '視窗（沒有重複）')],
  ['nxt', L('Old copy of the repeated char', '重複字元的舊位置')],
  ['done', L('Longest window', '最長的視窗')]
]
