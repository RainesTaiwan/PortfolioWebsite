// Shared step generator for 144 (preorder), 94 (inorder), 145 (postorder).
import { L, cells, vstack, parseTree, treeSvg, py } from './helpers'

export function parseTreeInput(t) {
  const tree = parseTree(t, 15)
  if (!tree) return { error: L('Use LeetCode level order with null, up to 15 nodes, e.g. [1,null,2,3]', '請用 LeetCode 的層序格式（可用 null），最多 15 個節點，例如 [1,null,2,3]') }
  return { value: tree }
}

const NAME = { pre: L('preorder', '前序'), in: L('inorder', '中序'), post: L('postorder', '後序') }

// order: 'pre' | 'in' | 'post'
export function makeGenerate(order) {
  const ln = order === 'pre' ? { visit: 6, left: 7, right: 8 } : order === 'in' ? { left: 6, visit: 7, right: 8 } : { left: 6, right: 7, visit: 8 }
  const seq = order === 'pre' ? ['visit', 'left', 'right'] : order === 'in' ? ['left', 'visit', 'right'] : ['left', 'right', 'visit']
  return function generate(tree) {
    const { nodes } = tree
    const S = []
    const res = []
    const stack = []
    const recIds = []
    const snap = (o) => S.push(Object.assign({ tree, res: [...res], recIds: [...recIds], stack: [...stack], cur: null, act: null, result: null }, o))
    snap({ phase: L('Setup', '初始化'), lines: [2, 9], title: L(`res = []; start dfs(root)`, `res = []；從 dfs(root) 開始`), desc: L(`${NAME[order].en}: ${seq.map((s) => (s === 'visit' ? 'ROOT' : s)).join(' → ')}.`, `${NAME[order].zh}：${seq.map((s) => (s === 'visit' ? '根' : s === 'left' ? '左' : '右')).join(' → ')}。`), formula: 'res = []\ndfs(root)' })
    const dfs = (id, from) => {
      if (id === null) {
        snap({ phase: L('Base case', '終止條件'), lines: [4, 5], cur: null, act: 'none', title: L(`${from}: None → return`, `${from}：None → return`), desc: L('An empty spot. Every recursion needs this stop, otherwise it never ends.', '空位置。每個遞迴都需要這個停止條件，不然停不下來。'), formula: 'if not node: return' })
        return
      }
      const v = nodes[id].val
      stack.push(String(v))
      snap({ phase: L(`dfs(${v})`, `dfs(${v})`), lines: [3, 4], cur: id, act: 'enter', title: L(`Enter dfs(${v})`, `進入 dfs(${v})`), desc: L(`A new frame goes on the call stack. Order here: ${seq.map((s) => (s === 'visit' ? 'root' : s)).join(' → ')}.`, `呼叫堆疊多一層。這裡的順序：${seq.map((s) => (s === 'visit' ? '根' : s === 'left' ? '左' : '右')).join(' → ')}。`), formula: `dfs(node)   # node.val = ${v}` })
      for (const s of seq) {
        if (s === 'visit') {
          res.push(v)
          recIds.push(id)
          snap({ phase: L(`dfs(${v})`, `dfs(${v})`), lines: [ln.visit], cur: id, act: 'visit', title: L(`Record ${v}`, `記錄 ${v}`), desc: order === 'pre' ? L('Preorder: the root is recorded BEFORE both subtrees.', '前序：根在兩棵子樹之前記錄。') : order === 'in' ? L('Inorder: the root is recorded after the whole left subtree, before the right.', '中序：整棵左子樹走完才記錄根，再走右子樹。') : L('Postorder: the root is recorded only after BOTH subtrees are done.', '後序：兩棵子樹都走完，最後才記錄根。'), formula: `res.append(node.val)   # res = ${py(res)}` })
        } else {
          const child = nodes[id][s]
          snap({ phase: L(`dfs(${v})`, `dfs(${v})`), lines: [ln[s]], cur: id, act: s, title: L(`Go ${s}: dfs(${child === null ? 'None' : nodes[child].val})`, `往${s === 'left' ? '左' : '右'}：dfs(${child === null ? 'None' : nodes[child].val})`), desc: L(`dfs(${v}) pauses here until the ${s} subtree is finished.`, `dfs(${v}) 停在這裡，等${s === 'left' ? '左' : '右'}子樹全部走完才繼續。`), formula: `dfs(node.${s})` })
          dfs(child, `node(${v}).${s}`)
        }
      }
      stack.pop()
      snap({ phase: L(`dfs(${v})`, `dfs(${v})`), lines: [], cur: id, act: 'leave', title: L(`dfs(${v}) finished; return to the caller`, `dfs(${v}) 結束，回到上一層`), desc: L('Its frame leaves the call stack.', '它的那一層離開呼叫堆疊。'), formula: '# back to the caller' })
    }
    dfs(nodes.length ? 0 : null, 'root')
    snap({ phase: L('End', '結束'), lines: [10], result: [...res], title: L(`Return ${py(res)}`, `回傳 ${py(res)}`), desc: L('Each node was visited exactly once: O(n) time, O(h) call stack.', '每個節點剛好走一次：時間 O(n)，呼叫堆疊 O(h)。'), formula: `return res   # ${py(res)}` })
    return S
  }
}

export function render(st, lang) {
  const recorded = new Set(st.recIds)
  const cls = (id) => (id === st.cur ? (st.act === 'visit' ? 'done' : 'cur') : recorded.has(id) ? 'nxt' : '')
  const svg = treeSvg(st.tree, cls)
  return `<div class="row"><b>tree</b><div>${svg}</div></div>
  <div class="row"><b>res</b><div class="cells">${cells(st.res.map(String), (v, i) => (st.act === 'visit' && i === st.res.length - 1 ? 'done' : 'nxt'), null, lang)}</div></div>
  <div class="row"><b>call stack</b><div>${vstack(st.stack, 'cur', lang)}<div class="hint">${lang === 'zh' ? '遞迴呼叫堆疊；最上面是正在執行的 dfs' : 'Recursion call stack; the top is the dfs running now'}</div></div></div>`
}

export const legend = [
  ['cur', L('Current dfs(node)', '目前的 dfs(node)')],
  ['done', L('Just recorded', '剛記錄')],
  ['nxt', L('Already in res', '已在 res')]
]
