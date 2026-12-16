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
  snap({ phase: L('Setup', '初始化'), lines: [2, 3, 4], title: L(`count = {}, left = 0, best = 0, k = ${k}`, `count = {}，left = 0，best = 0，k = ${k}`), desc: L(`You tolerate up to ${k} noisy reading(s). The window is empty.`, `最多容忍 ${k} 筆雜訊。視窗是空的。`), formula: 'count = {}\nleft = 0\nbest = 0' })
  for (let right = 0; right < s.length; right++) {
    const ch = s[right]
    const ph = L(`right = ${right}`, `right = ${right}`)
    count[ch] = (count[ch] || 0) + 1
    let len = right - left + 1
    let noise = len - most(count)
    snap({ phase: ph, lines: [5, 6], right, title: L(`Reading ${right} ('${ch}') joins: noise ${len} - ${most(count)} = ${noise}`, `第 ${right} 筆（'${ch}'）加入：雜訊 ${len} - ${most(count)} = ${noise}`), desc: noise > k ? L(`${noise} > k = ${k}: too noisy.`, `${noise} > k = ${k}：雜訊太多。`) : L(`${noise} ≤ k = ${k}: OK.`, `${noise} ≤ k = ${k}：可以接受。`), formula: `count['${ch}'] += 1   # {${countStr(count)}}\n(${right} - ${left} + 1) - ${most(count)} = ${noise}` })
    while (noise > k) {
      const out = s[left]
      snap({ phase: ph, lines: [7, 8, 9], right, drop: left, title: L(`Drop reading ${left} ('${out}')`, `丟掉第 ${left} 筆（'${out}'）`), desc: L(`${noise} > ${k}, so the oldest reading leaves.`, `${noise} > ${k}，最舊的讀數離開。`), formula: `count['${out}'] -= 1\nleft += 1   # ${left + 1}` })
      count[out] -= 1
      left++
      len = right - left + 1
      noise = len - most(count)
      snap({ phase: ph, lines: [7], right, title: L(`Window ${left}..${right}: noise ${len} - ${most(count)} = ${noise}`, `視窗 ${left}..${right}：雜訊 ${len} - ${most(count)} = ${noise}`), desc: noise > k ? L('Still too noisy: drop another one.', '還是太多雜訊：再丟一筆。') : L('OK again.', '又可以接受了。'), formula: `while ${noise} > ${k}   # ${noise > k ? 'True' : 'False'}` })
    }
    const old = best
    if (len > best) { best = len; bestRange = [left, right] }
    snap({ phase: ph, lines: [10], right, title: L(`best = max(${old}, ${len}) = ${best}`, `best = max(${old}, ${len}) = ${best}`), desc: len > old ? L(`New longest stable window: "${s.slice(left, right + 1)}".`, `新的最長穩定區間："${s.slice(left, right + 1)}"。`) : L(`best stays ${best}.`, `best 維持 ${best}。`), formula: `best = max(${old}, ${right} - ${left} + 1)   # ${best}` })
  }
  snap({ phase: L('End', '結束'), lines: [11], done: true, title: L(`return ${best}`, `回傳 ${best}`), desc: bestRange ? L(`Longest stable window: "${s.slice(bestRange[0], bestRange[1] + 1)}" (readings ${bestRange[0]}–${bestRange[1]}), with at most ${k} noisy reading(s).`, `最長的穩定區間："${s.slice(bestRange[0], bestRange[1] + 1)}"（第 ${bestRange[0]}–${bestRange[1]} 筆），最多 ${k} 筆雜訊。`) : '', formula: `return best   # ${best}` })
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
  ['bad', L('Leaving (too noisy)', '離開（雜訊太多）')],
  ['done', L('Longest stable window', '最長的穩定區間')]
]
