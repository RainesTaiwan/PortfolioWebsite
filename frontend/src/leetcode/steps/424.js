import { L, cells } from './helpers'
import { esc } from '../../utils/md'

export function parse(t) {
  const m = String(t).trim().match(/^"?([A-Za-z]{1,12})"?\s*[,\s]\s*(?:k\s*=\s*)?(\d{1,2})$/)
  if (!m || Number(m[2]) > 12) return { error: L('Enter 1–12 letters and k (0–12), e.g. AABABBA 1', '請輸入 1–12 個字母和 k（0–12），例如 AABABBA 1') }
  return { value: { s: m[1].toUpperCase(), k: Number(m[2]) } }
}

const most = (c) => Object.values(c).reduce((a, b) => Math.max(a, b), 0)
const countStr = (c) => Object.entries(c).filter(([, v]) => v > 0).map(([ch, v]) => `${ch}:${v}`).join('  ')

export function generate({ s, k }) {
  const S = []
  const count = {}
  let left = 0
  let best = 0
  let bestRange = null
  const snap = (o) => S.push(Object.assign({ s, k, left, right: null, count: { ...count }, best, bestRange: bestRange && [...bestRange], drop: null, done: false }, o))
  snap({ phase: L('Setup', '初始化'), lines: [2, 3, 4], title: L(`count = {}, left = 0, best = 0, k = ${k}`, `count = {}，left = 0，best = 0，k = ${k}`), desc: L(`You have ${k} can(s) of paint. The window is empty.`, `你有 ${k} 罐油漆。視窗是空的。`), formula: 'count = {}\nleft = 0\nbest = 0' })
  for (let right = 0; right < s.length; right++) {
    const ch = s[right]
    const ph = L(`right = ${right}`, `right = ${right}`)
    count[ch] = (count[ch] || 0) + 1
    let len = right - left + 1
    let paint = len - most(count)
    snap({ phase: ph, lines: [5, 6], right, title: L(`Board ${right} ('${ch}') joins: paint needed ${len} - ${most(count)} = ${paint}`, `第 ${right} 塊（'${ch}'）加入：需要油漆 ${len} - ${most(count)} = ${paint}`), desc: paint > k ? L(`${paint} > k = ${k}: over budget.`, `${paint} > k = ${k}：超過預算。`) : L(`${paint} ≤ k = ${k}: fits.`, `${paint} ≤ k = ${k}：夠用。`), formula: `count['${ch}'] += 1   # {${countStr(count)}}\n(${right} - ${left} + 1) - ${most(count)} = ${paint}` })
    while (paint > k) {
      const out = s[left]
      snap({ phase: ph, lines: [7, 8, 9], right, drop: left, title: L(`Drop board ${left} ('${out}')`, `丟掉第 ${left} 塊（'${out}'）`), desc: L(`${paint} > ${k}, so the leftmost board leaves.`, `${paint} > ${k}，最左邊那塊離開。`), formula: `count['${out}'] -= 1\nleft += 1   # ${left + 1}` })
      count[out] -= 1
      left++
      len = right - left + 1
      paint = len - most(count)
      snap({ phase: ph, lines: [7], right, title: L(`Window ${left}..${right}: paint ${len} - ${most(count)} = ${paint}`, `視窗 ${left}..${right}：油漆 ${len} - ${most(count)} = ${paint}`), desc: paint > k ? L('Still over budget: drop another one.', '還是超過預算：再丟一塊。') : L('Fits again.', '又夠用了。'), formula: `while ${paint} > ${k}   # ${paint > k ? 'True' : 'False'}` })
    }
    const old = best
    if (len > best) { best = len; bestRange = [left, right] }
    snap({ phase: ph, lines: [10], right, title: L(`best = max(${old}, ${len}) = ${best}`, `best = max(${old}, ${len}) = ${best}`), desc: len > old ? L(`New longest stretch: "${s.slice(left, right + 1)}".`, `新的最長一段："${s.slice(left, right + 1)}"。`) : L(`best stays ${best}.`, `best 維持 ${best}。`), formula: `best = max(${old}, ${right} - ${left} + 1)   # ${best}` })
  }
  snap({ phase: L('End', '結束'), lines: [11], done: true, title: L(`return ${best}`, `回傳 ${best}`), desc: bestRange ? L(`Longest stretch: "${s.slice(bestRange[0], bestRange[1] + 1)}" (boards ${bestRange[0]}–${bestRange[1]}), repaint at most ${k}.`, `最長的一段："${s.slice(bestRange[0], bestRange[1] + 1)}"（第 ${bestRange[0]}–${bestRange[1]} 塊），最多重漆 ${k} 塊。`) : '', formula: `return best   # ${best}` })
  return S
}

export function render(st, lang) {
  const row = cells([...st.s], (v, i) => {
    if (st.done) return st.bestRange && i >= st.bestRange[0] && i <= st.bestRange[1] ? 'done' : 'dim'
    if (i === st.drop) return 'bad'
    if (st.right !== null && i >= st.left && i <= st.right) return 'cur'
    if (st.right !== null && i > st.right) return 'dim'
    return ''
  }, (v, i) => (i === st.left && !st.done && st.right !== null ? `L ${i}` : i === st.right && !st.done ? `R ${i}` : i), lang)
  const c = countStr(st.count)
  return `<div class="row"><b>s</b><div class="cells">${row}</div></div>`
    + `<div class="row"><b>count</b><div class="mono">{ ${esc(c)} }</div></div>`
    + `<div class="row"><b>best</b><div class="cells"><div class="cell ${st.done ? 'done' : ''}">${st.best}</div></div></div>`
}

export const legend = [
  ['cur', L('Window', '視窗')],
  ['bad', L('Leaving (over budget)', '離開（超過預算）')],
  ['done', L('Longest stretch', '最長的一段')]
]
