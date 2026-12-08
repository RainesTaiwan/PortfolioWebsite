import { L, parseInts, py } from './helpers'

export function parse(t) {
  const v = parseInts(t, { min: 2, max: 12, lo: 0, hi: 99 })
  if (!v) return { error: L('Enter 2–12 integers from 0 to 99, e.g. 1,8,6,2,5,4,8,3,7', '請輸入 2–12 個 0 到 99 的整數，例如 1,8,6,2,5,4,8,3,7') }
  return { value: v }
}

export function generate(h) {
  const S = []
  let left = 0
  let right = h.length - 1
  let best = 0
  let bestPair = null
  const snap = (o) => S.push(Object.assign({ h, left, right, best, bestPair, water: null, result: null }, o))
  snap({ phase: L('Setup', '初始化'), lines: [2, 3], title: L(`left = 0, right = ${right}`, `left = 0，right = ${right}`), desc: L('Start with the widest container: the first and the last line.', '從最寬的容器開始：第一條線和最後一條線。'), formula: `left, right = 0, ${right}\nbest = 0` })
  while (left < right) {
    const ph = L(`left = ${left}, right = ${right}`, `left = ${left}，right = ${right}`)
    const width = right - left
    const level = Math.min(h[left], h[right])
    const area = level * width
    const before = best
    if (area > best) { best = area; bestPair = [left, right] }
    snap({ phase: ph, lines: [4, 5, 6, 7], water: level, title: L(`area = min(${h[left]}, ${h[right]}) × ${width} = ${area}`, `面積 = min(${h[left]}, ${h[right]}) × ${width} = ${area}`), desc: L(`The water can only rise to the shorter line (${level}). ${area > before ? 'New best.' : `Not more than best (${best}).`}`, `水只能裝到比較矮的那條線（${level}）。${area > before ? '新的最大值。' : `沒有比 best（${best}）大。`}`), formula: `width = ${right} - ${left}   # ${width}\narea = min(${h[left]}, ${h[right]}) * ${width}   # ${area}\nbest = max(${before}, ${area})   # ${best}` })
    if (h[left] < h[right]) {
      left += 1
      snap({ phase: ph, lines: [8, 9], title: L(`${h[left - 1]} < ${h[right]} → move left to ${left}`, `${h[left - 1]} < ${h[right]} → left 移到 ${left}`), desc: L(`Any narrower container that keeps line ${left - 1} is capped at height ${h[left - 1]} and is narrower, so it can't beat ${area}. Drop line ${left - 1}.`, `只要還留著第 ${left - 1} 條線，高度最多就是 ${h[left - 1]}，寬度又變小，不可能超過 ${area}。所以第 ${left - 1} 條線可以放棄。`), formula: `height[${left - 1}] < height[${right}]   # ${h[left - 1]} < ${h[right]} → True\nleft += 1   # ${left}` })
    } else {
      right -= 1
      snap({ phase: ph, lines: [8, 10, 11], title: L(`${h[left]} ≥ ${h[right + 1]} → move right to ${right}`, `${h[left]} ≥ ${h[right + 1]} → right 移到 ${right}`), desc: L(h[left] === h[right + 1] ? 'Equal heights: moving either side is safe. This code moves right.' : `Line ${right + 1} is the shorter one, so it can't be part of a bigger container. Drop it.`, h[left] === h[right + 1] ? '兩邊一樣高：移哪一邊都可以，這段程式移 right。' : `第 ${right + 1} 條線比較矮，不可能組成更大的容器，放棄它。`), formula: `height[${left}] < height[${right + 1}]   # ${h[left]} < ${h[right + 1]} → False\nright -= 1   # ${right}` })
    }
  }
  snap({ phase: L('End', '結束'), lines: [12], result: best, title: L(`left meets right → return ${best}`, `left 和 right 相遇 → 回傳 ${best}`), desc: L(`Each step drops one line, so the loop runs n − 1 times: O(n). Best pair: ${bestPair ? py(bestPair) : '-'}.`, `每一步放棄一條線，迴圈跑 n − 1 次：O(n)。最好的一組：${bestPair ? py(bestPair) : '-'}。`), formula: `return best   # ${best}` })
  return S
}

export function render(st, lang) {
  const max = Math.max(1, ...st.h)
  const px = (v) => Math.round((v / max) * 110)
  const cols = st.h.map((v, i) => {
    const on = i === st.left || i === st.right
    const out = i < st.left || i > st.right
    const inBest = st.result !== null && st.bestPair && (i === st.bestPair[0] || i === st.bestPair[1])
    const c = inBest ? 'done' : on ? 'cur' : 'nxt'
    const water = st.water !== null && i >= st.left && i <= st.right ? `<div style="position:absolute;bottom:0;left:-3px;right:-3px;height:${px(st.water)}px;background:var(--accent-soft)"></div>` : ''
    const tag = i === st.left ? 'L' : i === st.right ? 'R' : ''
    return `<div style="display:flex;flex-direction:column;align-items:center;gap:2px;opacity:${out && st.result === null ? 0.35 : 1}">
      <small style="height:14px;font-weight:700;color:var(--accent)">${tag}</small>
      <div style="position:relative;width:30px;height:112px">${water}<div style="position:absolute;bottom:0;left:4px;right:4px;height:${px(v)}px;border:2px solid var(--n-${c});background:var(--n-${c}bg);border-radius:5px 5px 0 0"></div></div>
      <small style="font:600 13px var(--font-mono)">${v}</small><small style="color:var(--muted);font-size:10px">${i}</small></div>`
  }).join('')
  const res = st.result !== null ? `<div class="row"><b>return</b><div class="cells"><div class="cell done">${st.result}</div></div></div>` : ''
  return `<div class="row"><b>height</b><div style="display:flex;align-items:flex-end;gap:4px;flex-wrap:wrap">${cols}</div></div>
  <div class="row"><b>best</b><div class="cells"><div class="cell">${st.best}</div></div></div>${res}`
}

export const legend = [
  ['cur', L('left / right', 'left / right')],
  ['nxt', L('Still possible', '還沒放棄的線')],
  ['done', L('Best pair', '最好的一組')]
]
