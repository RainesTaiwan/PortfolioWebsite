import { L, parseOps, bucketView, py } from './helpers'

const SIZE = 1000

export function parse(t) {
  const ops = parseOps(t, { add: 1, remove: 1, contains: 1 })
  if (!ops) return { error: L('Use 1–10 calls like: add 1, add 1001, contains 1, remove 1 (keys 0–1000000).', '請輸入 1–10 個呼叫，例如：add 1, add 1001, contains 1, remove 1（key 介於 0–1000000）。') }
  return { value: ops }
}

export function generate(ops) {
  const S = []
  const buckets = {}
  const out = [null]
  let hot = null
  const snap = (o) => S.push(Object.assign({ buckets: JSON.parse(JSON.stringify(buckets)), hot, out: [...out], key: null, act: null, result: null }, o))
  snap({ phase: L('Setup', '初始化'), lines: [2, 3, 4], title: L('MyHashSet(): 1000 empty buckets', 'MyHashSet()：建立 1000 個空桶子'), desc: L('Each bucket is its own new list. Only non-empty buckets are drawn below.', '每個桶子都是獨立的新 list。下面只畫出有東西的桶子。'), formula: 'self.buckets = [[] for _ in range(1000)]' })
  ops.forEach(({ op, args: [key] }) => {
    const ph = L(`${op}(${key})`, `${op}(${key})`)
    hot = key % SIZE
    if (!buckets[hot]) buckets[hot] = []
    const b = buckets[hot]
    const lines = op === 'add' ? [7, 8, 5, 6] : op === 'remove' ? [11, 12, 5, 6] : [15, 16, 5, 6]
    snap({ phase: ph, lines, key, act: 'hash', title: L(`${key} % 1000 = ${hot} → bucket ${hot}`, `${key} % 1000 = ${hot} → 第 ${hot} 號桶子`), desc: L('The hash function jumps straight to one bucket; we never scan the other 999.', '雜湊函數直接跳到某一個桶子，不用看其他 999 個。'), formula: `self._bucket(${key})   # buckets[${key} % 1000] = buckets[${hot}] = ${py(b)}` })
    const has = b.includes(key)
    if (op === 'add') {
      if (has) {
        snap({ phase: ph, lines: [9], key, act: 'skip', title: L(`${key} is already in bucket ${hot}: do nothing`, `${key} 已經在第 ${hot} 號桶子：不做事`), desc: L('A set stores each key once.', '集合裡每個 key 只存一次。'), formula: `key not in b   # False` })
      } else {
        b.push(key)
        snap({ phase: ph, lines: [9, 10], key, act: 'add', title: L(`Append ${key} to bucket ${hot}`, `把 ${key} 加進第 ${hot} 號桶子`), desc: b.length > 1 ? L(`Collision: ${b.slice(0, -1).join(', ')} also live here. Chaining keeps them all in the same list.`, `碰撞：${b.slice(0, -1).join(', ')} 也在這個桶子。鏈結法讓它們一起放在同一個 list。`) : L('The key not in b check passed.', 'key not in b 成立。'), formula: `b.append(${key})   # bucket ${hot} = ${py(b)}` })
      }
      out.push(null)
    } else if (op === 'remove') {
      if (has) {
        b.splice(b.indexOf(key), 1)
        snap({ phase: ph, lines: [13, 14], key, act: 'remove', title: L(`Remove ${key} from bucket ${hot}`, `從第 ${hot} 號桶子移除 ${key}`), desc: L('list.remove deletes the value from this bucket only.', 'list.remove 只會刪掉這個桶子裡的值。'), formula: `b.remove(${key})   # bucket ${hot} = ${py(b)}` })
      } else {
        snap({ phase: ph, lines: [13], key, act: 'skip', title: L(`${key} is not there: nothing to remove`, `${key} 不在裡面：不用刪`), desc: L('The if check prevents a ValueError from list.remove.', '先用 if 檢查，避免 list.remove 找不到而丟 ValueError。'), formula: `key in b   # False` })
      }
      out.push(null)
    } else {
      out.push(has)
      snap({ phase: ph, lines: [16], key, act: has ? 'found' : 'miss', title: L(`contains(${key}) → ${has ? 'True' : 'False'}`, `contains(${key}) → ${has ? 'True' : 'False'}`), desc: L(`Only bucket ${hot} is searched.`, `只搜尋第 ${hot} 號桶子。`), formula: `return ${key} in ${py(b)}   # ${has ? 'True' : 'False'}` })
    }
  })
  hot = null
  snap({ phase: L('End', '結束'), lines: [], result: [...out], title: L('All calls done', '全部呼叫完成'), desc: L('The output list matches LeetCode’s format: None for constructor/add/remove, True/False for contains.', '輸出格式和 LeetCode 一樣：建構子、add、remove 回傳 None；contains 回傳 True/False。'), formula: `output = ${py(out)}` })
  return S
}

export function render(st, lang) {
  const cls = (x, k, i) => (i !== st.hot ? '' : x === st.key ? (st.act === 'remove' ? 'bad' : st.act === 'found' || st.act === 'skip' ? 'done' : 'cur') : '')
  return `<div class="row"><b>buckets</b><div>${bucketView(st.buckets, st.hot, (x) => x, cls, lang)}</div></div>
  <div class="row"><b>output</b><div class="cells">${st.out.map((v) => `<div class="cell">${py(v)}</div>`).join('')}</div></div>`
}

export const legend = [
  ['cur', L('Just added', '剛加入')],
  ['done', L('Found', '找到')],
  ['bad', L('Removed', '移除')]
]
