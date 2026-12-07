import { L, cells, esc, py } from './helpers'

export function parse(t) {
  const p = String(t).split(/[,，|\s]+/).filter(Boolean)
  if (p.length !== 2 || !p.every((x) => /^[a-z]{1,10}$/.test(x))) return { error: L('Enter two lowercase words (1–10 letters), e.g. anagram, nagaram', '請輸入兩個小寫英文單字（1–10 個字母），例如 anagram, nagaram') }
  return { value: p }
}

export function generate([s, t]) {
  const S = []
  const count = {}
  const snap = (o) => S.push(Object.assign({ s, t, count: { ...count }, which: null, i: null, c: null, result: null }, o))
  if (s.length !== t.length) {
    snap({ phase: L('Length check', '長度檢查'), lines: [2, 3], result: false, title: L(`Lengths differ (${s.length} vs ${t.length}) → False`, `長度不同（${s.length} 對 ${t.length}）→ False`), desc: L('Anagrams must use exactly the same letters, so the lengths must match.', '字母重組必須用完全相同的字母，長度一定要一樣。'), formula: `len(s) != len(t)   # ${s.length} != ${t.length} → return False` })
    return S
  }
  snap({ phase: L('Length check', '長度檢查'), lines: [2, 4], title: L(`Same length (${s.length}); start counting`, `長度一樣（${s.length}），開始計數`), desc: L('count maps each letter to a number: +1 for s, -1 for t.', 'count 記錄每個字母的數量：s 的字母 +1，t 的字母 -1。'), formula: 'count = {}' })
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    count[c] = (count[c] || 0) + 1
    snap({ phase: L(`s[${i}] = '${c}'`, `s[${i}] = '${c}'`), lines: [5, 6], which: 's', i, c, title: L(`'${c}' +1 → ${count[c]}`, `'${c}' +1 → ${count[c]}`), desc: L('get(c, 0) gives 0 for a letter we have not seen yet.', 'get(c, 0) 在字母第一次出現時回傳 0。'), formula: `count['${c}'] = count.get('${c}', 0) + 1   # ${count[c]}` })
  }
  for (let i = 0; i < t.length; i++) {
    const c = t[i]
    count[c] = (count[c] || 0) - 1
    snap({ phase: L(`t[${i}] = '${c}'`, `t[${i}] = '${c}'`), lines: [7, 8], which: 't', i, c, title: L(`'${c}' -1 → ${count[c]}`, `'${c}' -1 → ${count[c]}`), desc: count[c] < 0 ? L(`Negative: t uses '${c}' more often than s.`, `變成負數：t 用的 '${c}' 比 s 多。`) : L('Each letter in t cancels one from s.', 't 的每個字母抵銷 s 的一個。'), formula: `count['${c}'] = count.get('${c}', 0) - 1   # ${count[c]}` })
  }
  const ok = Object.values(count).every((v) => v === 0)
  snap({ phase: L('End', '結束'), lines: [9], result: ok, title: ok ? L('Every count is 0 → True', '每個計數都是 0 → True') : L('Some count is not 0 → False', '有計數不是 0 → False'), desc: ok ? L('Every letter cancelled out exactly.', '每個字母都剛好抵銷。') : L('Non-zero letters appear a different number of times in s and t.', '不是 0 的字母，在 s 和 t 出現的次數不同。'), formula: `all(v == 0 for v in count.values())   # ${py(ok)}` })
  return S
}

export function render(st, lang) {
  const row = (str, w) => cells([...str], (v, i) => (st.which === w && i === st.i ? 'cur' : (st.which === 't' && w === 's') || (st.which === w && i < st.i) || st.result !== null ? 'dim' : ''), (v, i) => i, lang)
  const keys = Object.keys(st.count).sort()
  const cnt = keys.length ? keys.map((k) => `<div class="cell ${k === st.c && st.result === null ? 'cur' : st.result !== null ? (st.count[k] === 0 ? 'done' : 'bad') : st.count[k] < 0 ? 'bad' : ''}"><small>${esc(k)}</small>${st.count[k]}</div>`).join('') : `<span class="empty">{}</span>`
  const res = st.result !== null ? `<div class="row"><b>return</b><div class="cells"><div class="cell ${st.result ? 'done' : 'bad'}">${py(st.result)}</div></div></div>` : ''
  return `<div class="row"><b>s</b><div class="cells">${row(st.s, 's')}</div></div><div class="row"><b>t</b><div class="cells">${row(st.t, 't')}</div></div><div class="row"><b>count</b><div class="cells">${cnt}</div></div>${res}`
}

export const legend = [
  ['cur', L('Current letter', '目前的字母')],
  ['done', L('Count is 0', '計數為 0')],
  ['bad', L('Count is not 0', '計數不是 0')]
]
