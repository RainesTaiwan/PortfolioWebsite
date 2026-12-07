import { L, cells, parseInts, py } from './helpers'

export function parse(t) {
  const [a, b] = String(t).split('|')
  const nums = a !== undefined ? parseInts(a, { min: 2, max: 10, lo: -999, hi: 999 }) : null
  const tg = b !== undefined ? parseInts(b, { min: 1, max: 1, lo: -1998, hi: 1998 }) : null
  if (!nums || !tg) return { error: L('Format: numbers | target, e.g. 2,7,11,15 | 9', '格式：數字 | 目標，例如 2,7,11,15 | 9') }
  const target = tg[0]
  let pairs = 0
  for (let i = 0; i < nums.length; i++) for (let j = i + 1; j < nums.length; j++) if (nums[i] + nums[j] === target) pairs++
  if (pairs !== 1) return { error: L(`The problem promises exactly one answer; this input has ${pairs}.`, `題目保證剛好一組答案；這個輸入有 ${pairs} 組。`) }
  return { value: { nums, target } }
}

export function generate({ nums, target }) {
  const S = []
  const seen = []
  const snap = (o) => S.push(Object.assign({ nums, target, seen: seen.map((p) => [...p]), i: null, hit: null, act: null, result: null }, o))
  snap({ phase: L('Setup', '初始化'), lines: [2], title: L('An empty dict: value → index', '空 dict：值 → 索引'), desc: L(`For each number n we will ask: has target - n (its partner) already appeared?`, `每個數字 n 都問一次：它的另一半 target - n 之前出現過嗎？`), formula: `seen = {}   # target = ${target}` })
  for (let i = 0; i < nums.length; i++) {
    const n = nums[i]
    const need = target - n
    const ph = L(`i = ${i}, n = ${n}`, `i = ${i}，n = ${n}`)
    const at = seen.find((p) => p[0] === need)
    if (at) {
      snap({ phase: ph, lines: [3, 4], i, hit: need, act: 'look', title: L(`Need ${need}: it is in seen at index ${at[1]}`, `需要 ${need}：在 seen 裡，索引 ${at[1]}`), desc: L(`${need} + ${n} = ${target}.`, `${need} + ${n} = ${target}。`), formula: `target - n in seen   # ${target} - ${n} = ${need} → True` })
      const res = [at[1], i]
      snap({ phase: L('End', '結束'), lines: [5], i, hit: need, act: 'done', result: res, title: L(`Return ${py(res)}`, `回傳 ${py(res)}`), desc: L("The partner's index comes first because it was seen earlier.", '另一半先出現，所以它的索引放前面。'), formula: `return [seen[${need}], ${i}]   # ${py(res)}` })
      return S
    }
    snap({ phase: ph, lines: [3, 4], i, act: 'look', title: L(`Need ${need}: not seen yet`, `需要 ${need}：還沒出現過`), desc: L('Check BEFORE storing, so n can never pair with itself.', '先查再存，所以 n 不會和自己配對。'), formula: `target - n in seen   # ${target} - ${n} = ${need} → False` })
    const old = seen.findIndex((p) => p[0] === n)
    if (old >= 0) seen[old][1] = i
    else seen.push([n, i])
    snap({ phase: ph, lines: [6], i, act: 'store', title: L(`Store ${n} → index ${i}`, `存入 ${n} → 索引 ${i}`), desc: L('Later numbers can now find this one as their partner.', '後面的數字就能把它當成另一半找到。'), formula: `seen[${n}] = ${i}` })
  }
  return S
}

export function render(st, lang) {
  const row = cells(st.nums.map(String), (v, i) => (st.result && st.result.includes(i) ? 'done' : i === st.i ? 'cur' : st.i !== null && i > st.i ? '' : 'dim'), (v, i) => i, lang)
  const sv = st.seen.length ? st.seen.map(([v, i]) => `<div class="cell ${v === st.hit ? 'done' : st.act === 'store' && i === st.i ? 'nxt' : ''}"><small>${v}</small>${i}</div>`).join('') : '<span class="empty">{}</span>'
  const res = st.result ? `<div class="row"><b>return</b><div class="cells"><div class="cell done">${py(st.result)}</div></div></div>` : ''
  return `<div class="row"><b>nums</b><div class="cells">${row}</div></div><div class="row"><b>seen</b><div><div class="kv">${sv}</div><div class="hint">${lang === 'zh' ? '上方小字是值（key），格子裡是索引（value）' : 'small label = value (key), box = index (value)'}</div></div></div>${res}`
}

export const legend = [
  ['cur', L('Current number', '目前的數字')],
  ['nxt', L('Just stored', '剛存入')],
  ['done', L('Answer pair', '答案的兩個數')]
]
