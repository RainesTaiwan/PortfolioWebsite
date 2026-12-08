import { L, cells } from './helpers'

export function parse(t) {
  const p = t.split(/[,，\s]+/).filter(Boolean)
  if (!p.length || p.length > 8) return { error: L('Enter 1–8 times separated by commas.', '請輸入 1–8 個時間，用逗號分隔。') }
  const v = []
  for (const x of p) {
    if (!/^\d{1,9}$/.test(x) || Number(x) < 1) return { error: L(`"${x}" is not an integer between 1 and 10^9.`, `「${x}」不是 1 到 10^9 之間的整數。`) }
    v.push(Number(x))
  }
  for (let i = 1; i < v.length; i++) if (v[i] <= v[i - 1]) return { error: L('Times must be strictly increasing.', '時間必須嚴格遞增（每次都比上一次大）。') }
  return { value: v }
}

export function generate(calls) {
  const S = []
  const q = []
  const out = []
  const snap = (o) => S.push(Object.assign({ calls, q: [...q], out: [...out], k: null, t: null, act: null }, o))
  snap({ phase: L('Setup', '初始化'), lines: [3, 4], title: L('Create an empty queue', '建立空佇列'), desc: L('q keeps requests in time order: oldest on the left, newest on the right.', 'q 會依時間順序存放請求；左邊是最舊的，右邊是最新的。'), formula: 'self.q = deque()' })
  calls.forEach((t, k) => {
    const lo = t - 3000
    const ph = L(`ping(${t})`, `ping(${t})`)
    q.push(t)
    snap({ phase: ph, lines: [5, 6], k, t, act: 'append', title: L(`ping(${t}): the new request joins the back`, `ping(${t})：新請求排到最後面`), desc: L(`The window for this call is [${lo}, ${t}].`, `這次要算的視窗是 [${lo}, ${t}]。`), formula: `self.q.append(${t})` })
    while (q[0] < lo) {
      snap({ phase: ph, lines: [7], k, t, act: 'check', title: L(`Front ${q[0]} < ${lo}: too old`, `最前面的 ${q[0]} < ${lo}：太舊了`), desc: L(`${q[0]} is outside [${lo}, ${t}] and must go.`, `${q[0]} 不在視窗 [${lo}, ${t}] 內，要移除。`), formula: `self.q[0] < t - 3000   # ${q[0]} < ${lo} → True` })
      const old = q.shift()
      snap({ phase: ph, lines: [8], k, t, act: 'pop', removed: old, title: L(`popleft(): remove ${old}`, `popleft()：移除 ${old}`), desc: L('Removed from the left, which is the oldest end.', '從左邊（最舊的一端）拿掉。'), formula: `self.q.popleft()   # removes ${old}` })
    }
    snap({ phase: ph, lines: [7], k, t, act: 'stop', title: L(`Front ${q[0]} >= ${lo}: stop`, `最前面的 ${q[0]} >= ${lo}：停止`), desc: L(`${q[0]} is inside the window; everything behind it is newer, so it is inside too.`, `${q[0]} 在視窗內；後面的都比它新，也一定在視窗內，所以不用再檢查。`), formula: `self.q[0] < t - 3000   # ${q[0]} < ${lo} → False` })
    out.push(q.length)
    snap({ phase: ph, lines: [9], k, t, act: 'ret', title: L(`Return ${q.length}`, `回傳 ${q.length}`), desc: L(`${q.length} request(s) fall in [${lo}, ${t}].`, `視窗 [${lo}, ${t}] 內有 ${q.length} 個請求。`), formula: `return len(self.q)   # ${q.length}` })
  })
  return S
}

export function render(st, lang) {
  const calls = cells(st.calls.map(String), (v, i) => (i === st.k ? 'pop' : st.k !== null && i < st.k ? 'dim' : ''), null, lang)
  const lo = st.t !== null ? st.t - 3000 : null
  const q = cells(st.q.map(String), (v, i) => {
    if (st.act === 'check' && i === 0) return 'bad'
    if (st.act === 'append' && i === st.q.length - 1) return 'cur'
    return lo !== null && Number(v) >= lo ? 'done' : ''
  }, null, lang)
  const win = st.t !== null ? `<div class="cells"><div class="cell nxt">[${lo}, ${st.t}]</div></div>` : '<span class="empty">—</span>'
  const note = lang === 'zh' ? '左邊最舊（popleft 的那一端），右邊最新' : 'Oldest on the left (popleft end), newest on the right'
  return `<div class="row"><b>calls</b><div class="cells">${calls}</div></div>
  <div class="row"><b>window</b>${win}</div>
  <div class="row"><b>q</b><div><div class="cells">${q}</div><div class="hint">${note}</div></div></div>
  ${st.removed !== undefined ? `<div class="row"><b>${lang === 'zh' ? '移除' : 'removed'}</b><div class="cells"><div class="cell bad">${st.removed}</div></div></div>` : ''}
  <div class="row"><b>output</b><div class="cells"><div class="cell">[null${st.out.length ? ', ' + st.out.join(', ') : ''}]</div></div></div>`
}

export const legend = [
  ['pop', L('Current ping', '目前這次 ping')],
  ['cur', L('Just queued', '剛排進佇列')],
  ['done', L('Inside the window', '在視窗內')],
  ['bad', L('Too old, removed', '太舊，要移除')]
]
