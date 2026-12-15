import { L, vstack, esc } from './helpers'

// "push 5, push 3, getMin, pop" -> [{op:'push', v:5}, {op:'getMin'}, ...]
export function parse(t) {
  const err = { error: L('Use push N, pop, top, getMin separated by commas (max 12 ops), e.g. push 5, push 3, getMin, pop, getMin', '用逗號分隔 push N、pop、top、getMin（最多 12 個），例如 push 5, push 3, getMin, pop, getMin') }
  const parts = String(t).split(/[,，]/).map((s) => s.trim()).filter(Boolean)
  if (!parts.length || parts.length > 12) return err
  const ops = []
  let size = 0
  for (const p of parts) {
    let m
    if ((m = /^push\s+(-?\d{1,3})$/i.exec(p))) { ops.push({ op: 'push', v: Number(m[1]) }); size++ } else if (/^pop$/i.test(p)) { if (!size) return err; ops.push({ op: 'pop' }); size-- } else if (/^top$/i.test(p)) { if (!size) return err; ops.push({ op: 'top' }) } else if (/^getmin$/i.test(p)) { if (!size) return err; ops.push({ op: 'getMin' }) } else return err
  }
  return { value: ops }
}

const pair = ([v, m]) => `(${v}, ${m})`

export function generate(ops) {
  const S = []
  const st = []
  const out = []
  const snap = (o) => S.push(Object.assign({ stack: st.map(pair), out: [...out], act: null, done: false }, o))
  snap({ phase: L('Setup', '初始化'), lines: [2, 3], title: L('Empty stack of (value, min so far)', '空的 stack，放 (值, 到目前為止的最小值)'), desc: L('Each item will carry a note: the smallest value from it down.', '每個元素都會帶一張便利貼：從它往下最小的值。'), formula: 'self.stack = []' })
  ops.forEach((o, k) => {
    const ph = L(`Op ${k + 1}`, `第 ${k + 1} 個操作`)
    if (o.op === 'push') {
      const below = st.length ? st[st.length - 1][1] : null
      const m = below === null ? o.v : Math.min(o.v, below)
      st.push([o.v, m])
      snap({
        phase: ph, lines: [4, 5, 6], act: 'push',
        title: L(`push(${o.v}): note = ${m}`, `push(${o.v})：便利貼 = ${m}`),
        desc: below === null ? L('Nothing below, so the note is the value itself.', '下面沒有東西，便利貼就是自己。') : L(`min(${o.v}, note below ${below}) = ${m}.`, `min(${o.v}, 下面的便利貼 ${below}) = ${m}。`),
        formula: `cur_min = ${below === null ? `${o.v}   # empty stack` : `min(${o.v}, ${below})   # ${m}`}\nself.stack.append((${o.v}, ${m}))`
      })
    } else if (o.op === 'pop') {
      const [v] = st.pop()
      snap({ phase: ph, lines: [7, 8], act: 'pop', title: L(`pop(): remove (${v}, …)`, `pop()：拿掉 (${v}, …)`), desc: st.length ? L(`The note now on top (${st[st.length - 1][1]}) was written when that item was on top, so it is still right.`, `現在最上面的便利貼（${st[st.length - 1][1]}）是當初它在最上面時寫的，所以還是對的。`) : L('The stack is empty now.', '現在 stack 空了。'), formula: 'self.stack.pop()' })
    } else if (o.op === 'top') {
      const v = st[st.length - 1][0]
      out.push(`top → ${v}`)
      snap({ phase: ph, lines: [9, 10], act: 'read', title: L(`top() → ${v}`, `top() → ${v}`), desc: L('Read the value part of the top pair.', '讀最上面那組的「值」。'), formula: `return self.stack[-1][0]   # ${v}` })
    } else {
      const m = st[st.length - 1][1]
      out.push(`getMin → ${m}`)
      snap({ phase: ph, lines: [11, 12], act: 'read', title: L(`getMin() → ${m}`, `getMin() → ${m}`), desc: L('Read the note on the top pair. No scanning.', '讀最上面那組的便利貼，不用掃整疊。'), formula: `return self.stack[-1][1]   # ${m}` })
    }
  })
  snap({ phase: L('Done', '完成'), lines: [], done: true, title: L('All operations done', '所有操作完成'), desc: out.length ? out.join('   ') : L('No reads were asked for.', '沒有讀取的操作。'), formula: out.join('\n') || '-' })
  return S
}

export function render(st, lang) {
  const note = lang === 'zh' ? '由下往上疊，每格是 (值, 到這裡為止的最小值)' : 'Bottom to top; each cell is (value, min so far)'
  const top = st.act === 'push' ? 'cur' : st.act === 'read' ? 'done' : 'nxt'
  const outs = st.out.length ? `<div class="row"><b>${lang === 'zh' ? '輸出' : 'output'}</b><div class="hint">${esc(st.out.join('   '))}</div></div>` : ''
  return `<div class="row"><b>stack</b><div>${vstack(st.stack, top, lang)}<div class="hint">${note}</div></div></div>${outs}`
}

export const legend = [
  ['cur', L('Just pushed', '剛 push')],
  ['done', L('Read for top / getMin', 'top / getMin 讀的那格')],
  ['nxt', L('Current top', '目前頂端')]
]
