import { L, parseOps, bucketView, py } from './helpers'

const SIZE = 1000

export function parse(t) {
  const ops = parseOps(t, { put: 2, get: 1, remove: 1 })
  if (!ops) return { error: L('Use 1–10 calls like: put 1 10, put 1001 20, get 1, remove 1 (numbers 0–1000000).', '請輸入 1–10 個呼叫，例如：put 1 10, put 1001 20, get 1, remove 1（數字介於 0–1000000）。') }
  return { value: ops }
}

export function generate(ops) {
  const S = []
  const buckets = {}
  const out = [null]
  let hot = null
  const snap = (o) => S.push(Object.assign({ buckets: JSON.parse(JSON.stringify(buckets)), hot, out: [...out], key: null, act: null, result: null }, o))
  snap({ phase: L('Setup', '初始化'), lines: [2, 3, 4], title: L('MyHashMap(): 1000 empty buckets', 'MyHashMap()：建立 1000 個空桶子'), desc: L('Each bucket holds [key, value] pairs. Only non-empty buckets are drawn.', '每個桶子存 [key, value] 配對。下面只畫出有東西的桶子。'), formula: 'self.buckets = [[] for _ in range(1000)]' })
  ops.forEach(({ op, args }) => {
    const key = args[0]
    const ph = L(`${op}(${args.join(', ')})`, `${op}(${args.join(', ')})`)
    hot = key % SIZE
    if (!buckets[hot]) buckets[hot] = []
    const b = buckets[hot]
    const hl = op === 'put' ? [6] : op === 'get' ? [13] : [18]
    snap({ phase: ph, lines: hl, key, act: 'hash', title: L(`${key} % 1000 = ${hot} → bucket ${hot}`, `${key} % 1000 = ${hot} → 第 ${hot} 號桶子`), desc: L('Jump straight to one bucket, then scan only its pairs.', '直接跳到一個桶子，只掃描裡面的配對。'), formula: `self.buckets[${key} % 1000]   # bucket ${hot} = ${py(b)}` })
    const at = b.findIndex((p) => p[0] === key)
    if (op === 'put') {
      if (at >= 0) {
        const old = b[at][1]
        b[at][1] = args[1]
        snap({ phase: ph, lines: [7, 8, 9, 10], key, act: 'update', title: L(`Key ${key} exists: update ${old} → ${args[1]}`, `key ${key} 已存在：值 ${old} → ${args[1]}`), desc: L('The pair is a list, so its value can be changed in place; then return.', '配對是 list，所以可以直接改值，改完就 return。'), formula: `pair[1] = ${args[1]}   # bucket ${hot} = ${py(b)}` })
      } else {
        b.push([key, args[1]])
        snap({ phase: ph, lines: [7, 11], key, act: 'add', title: L(`New key: append [${key}, ${args[1]}]`, `新的 key：加入 [${key}, ${args[1]}]`), desc: b.length > 1 ? L('Collision: other keys share this bucket; each pair keeps its own key so they never mix up.', '碰撞：別的 key 也在這個桶子；每個配對都帶著自己的 key，所以不會搞混。') : L('The for loop found no pair with this key.', 'for 迴圈沒找到這個 key 的配對。'), formula: `b.append([${key}, ${args[1]}])   # bucket ${hot} = ${py(b)}` })
      }
      out.push(null)
    } else if (op === 'get') {
      const v = at >= 0 ? b[at][1] : -1
      out.push(v)
      snap({ phase: ph, lines: at >= 0 ? [13, 14, 15] : [13, 16], key, act: at >= 0 ? 'found' : 'miss', title: at >= 0 ? L(`Found key ${key} → return ${v}`, `找到 key ${key} → 回傳 ${v}`) : L(`Key ${key} not in bucket ${hot} → return -1`, `第 ${hot} 號桶子沒有 key ${key} → 回傳 -1`), desc: L('Compare k == key for each pair in this bucket.', '在這個桶子裡逐一比較 k == key。'), formula: `return ${v}` })
    } else {
      if (at >= 0) {
        b.splice(at, 1)
        snap({ phase: ph, lines: [19, 20, 21, 22], key, act: 'remove', title: L(`Remove the pair at position ${at}`, `移除第 ${at} 個位置的配對`), desc: L('enumerate gives the position i, and b.pop(i) deletes that pair.', 'enumerate 給出位置 i，b.pop(i) 刪掉那一組。'), formula: `b.pop(${at})   # bucket ${hot} = ${py(b)}` })
      } else {
        snap({ phase: ph, lines: [19, 20], key, act: 'miss', title: L(`Key ${key} not found: nothing to remove`, `找不到 key ${key}：不用刪`), desc: L('The loop ends without a match.', '迴圈跑完都沒有符合的。'), formula: '# no match' })
      }
      out.push(null)
    }
  })
  hot = null
  snap({ phase: L('End', '結束'), lines: [], result: [...out], title: L('All calls done', '全部呼叫完成'), desc: L('Same format as LeetCode: None for constructor/put/remove, the value or -1 for get.', '和 LeetCode 一樣：建構子、put、remove 回傳 None；get 回傳值或 -1。'), formula: `output = ${py(out)}` })
  return S
}

export function render(st, lang) {
  const cls = (p, k, i) => (i !== st.hot || p[0] !== st.key ? '' : st.act === 'remove' ? 'bad' : st.act === 'found' ? 'done' : 'cur')
  return `<div class="row"><b>buckets</b><div>${bucketView(st.buckets, st.hot, (p) => `${p[0]}:${p[1]}`, cls, lang)}</div></div>
  <div class="row"><b>output</b><div class="cells">${st.out.map((v) => `<div class="cell">${py(v)}</div>`).join('')}</div></div>`
}

export const legend = [
  ['cur', L('Added / updated', '加入／更新')],
  ['done', L('Found', '找到')],
  ['bad', L('Removed', '移除')]
]
