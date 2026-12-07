import sys, pathlib; sys.path.insert(0, str(pathlib.Path(__file__).parent))
from page import page

# ---------------- 1047 ----------------
page("1047", "Remove All Adjacent Duplicates In String", "remove-all-adjacent-duplicates-in-string", "Easy",
 ["Stack", "String"],
 "用堆疊（Stack）記住「目前保留下來的字母」。新字母如果跟堆疊頂端一樣就互相抵銷（pop），不一樣就放上去（push）。一次掃描就完成，不用一直重頭找重複。",
 """<p>You get a string <code>s</code> that contains only lowercase English letters. A single removal step picks two letters that sit right next to each other and are identical, and deletes both of them.</p>
<p>Keep applying removal steps until no two neighbouring letters are equal, then return what is left. The final string is the same no matter which order the removals happen in.</p>
<div class="ex"><b>Example 1</b><pre>Input:  s = "abbaca"
Output: "ca"
Why:    "bb" is the only removable pair → "aaca";
        then "aa" is the only pair → "ca", and nothing more can go.</pre></div>
<div class="ex"><b>Example 2</b><pre>Input:  s = "azxxzy"
Output: "ay"</pre></div>
<p><b>Constraints</b></p>
<ul><li><code>1 &lt;= s.length &lt;= 10^5</code></li><li><code>s</code> consists of lowercase English letters only.</li></ul>""",
 """<h2>重點整理</h2>
<ol>
<li><b>為什麼用 Stack</b>：刪掉一對字母後，新的「鄰居」一定是剛剛保留下來的最後一個字母，也就是堆疊頂端。所以只要跟頂端比就好，不用回頭重掃。</li>
<li><code>stack and stack[-1] == c</code>：先確認堆疊不是空的，才能看 <code>stack[-1]</code>（頂端）。順序不能反，空堆疊取 <code>[-1]</code> 會出錯。</li>
<li><code>"".join(stack)</code>：堆疊是 list，最後要接回字串才是答案。</li>
</ol>
<p class="cx">時間 O(n)：每個字母最多 push 一次、pop 一次。額外空間 O(n)：最壞情況全部留在堆疊裡。</p>""",
r"""
const CODE = [
'def removeDuplicates(s):',
'    stack = []',
'    for c in s:',
'        if stack and stack[-1] == c:',
'            stack.pop()',
'        else:',
'            stack.append(c)',
'    return "".join(stack)'];

function generate(s){
  const S=[], st=[];
  const snap=o=>S.push(Object.assign({s, stack:[...st], i:null, act:null, hit:null}, o));
  snap({phase:'初始化', lines:[1,2], title:'準備一個空的堆疊', desc:'stack 用來存「目前保留下來的字母」，頂端是最後保留的那一個。', formula:'stack = []'});
  for(let i=0;i<s.length;i++){
    const c=s[i], top=st.length?st[st.length-1]:null, same=top===c;
    snap({phase:`讀第 ${i} 個字母`, lines:[3,4], i, hit:same?'same':'diff',
      title:`讀到 s[${i}] = '${c}'，跟頂端比較`,
      desc: top===null ? '堆疊是空的，沒有可以比較的字母，條件不成立。' : (same ? `頂端也是 '${top}'，兩個相鄰而且相同，可以抵銷。` : `頂端是 '${top}'，跟 '${c}' 不同，不能抵銷。`),
      formula: top===null ? `stack and ...   # stack 是空的 → False` : `stack[-1] == '${c}'   # '${top}' == '${c}' → ${same?'True':'False'}`});
    if(same){ st.pop();
      snap({phase:`讀第 ${i} 個字母`, lines:[5], i, act:'pop', title:`pop()：'${c}' 跟頂端 '${c}' 一起消失`, desc:`頂端的 '${c}' 被移除，'${c}' 本身也不放進去，等於這一對被刪掉了。新的頂端就是它們左邊的鄰居。`, formula:`stack.pop()   # stack = [${st.map(x=>`'${x}'`).join(', ')}]`});
    } else { st.push(c);
      snap({phase:`讀第 ${i} 個字母`, lines:[6,7], i, act:'push', title:`push：把 '${c}' 放上堆疊`, desc:`'${c}' 暫時保留，成為新的頂端，等著跟下一個字母比較。`, formula:`stack.append('${c}')   # stack = [${st.map(x=>`'${x}'`).join(', ')}]`});
    }
  }
  snap({phase:'完成', lines:[8], i:s.length, title:`回傳 "${st.join('')}"`, desc:'堆疊裡剩下的字母由下往上，就是沒辦法再刪的結果。', formula:`return "".join(stack)   # "${st.join('')}"`, done:true});
  return S;
}

function render(st){
  const chars=[...st.s];
  const sRow=Viz.cells(chars,(v,i)=>i===st.i?(st.act==='pop'?'bad':st.act==='push'?'cur':'pop'):(st.i!==null&&i<st.i?'dim':''),(v,i)=>i);
  const stack=st.stack.length?st.stack.map((v,k)=>`<div class="cell ${k===st.stack.length-1?(st.act==='push'?'cur':'nxt'):''}">${Viz.esc(v)}</div>`).join(''):'<span class="empty">（空）</span>';
  return `<div class="row"><b>s</b><div class="cells">${sRow}</div></div>
  <div class="row"><b>stack</b><div><div class="stack">${stack}</div><div class="note">由下往上疊，最上面是頂端 stack[-1]</div></div></div>
  ${st.done?`<div class="row"><b>return</b><div class="cells"><div class="cell done">"${Viz.esc(st.stack.join(''))}"</div></div></div>`:''}`;
}

function parse(t){
  if(!/^[a-z]{1,16}$/.test(t)) return {error:'請輸入 1–16 個小寫英文字母（例如 abbaca）。'};
  return {value:t};
}

Viz.mount({code:CODE, file:'remove_duplicates.py', cx:'O(n) 時間 · O(n) 空間',
  presets:[{label:'"abbaca"',value:'abbaca'},{label:'"azxxzy"',value:'azxxzy'},{label:'"aabccb"',value:'aabccb'}],
  inputLabel:'字串 s', placeholder:'abbaca', parse, generate, render,
  legend:'<span><i style="border-color:var(--pop);background:var(--popbg)"></i>正在比較的字母</span><span><i style="border-color:var(--cur);background:var(--curbg)"></i>剛 push</span><span><i style="border-color:var(--bad);background:var(--badbg)"></i>抵銷（pop）</span><span><i style="border-color:var(--nxt);background:var(--nxtbg)"></i>目前頂端</span>'});
""")

# ---------------- 20 ----------------
page("20", "Valid Parentheses", "valid-parentheses", "Easy",
 ["Stack", "String", "Hash Map"],
 "用堆疊（Stack）記住「還沒關上的左括號」。最晚打開的必須最早關上（後進先出），所以每遇到右括號，就檢查堆疊頂端是不是對應的左括號。",
 """<p>You get a string <code>s</code> made up only of the six characters <code>( ) [ ] { }</code>. Decide whether the brackets are valid. A string is valid when all of these hold:</p>
<ol><li>Every opening bracket is closed by a closing bracket of the same type.</li>
<li>Opening brackets are closed in the right order — the one opened most recently must be closed first.</li>
<li>Every closing bracket has a matching opening bracket of the same type before it.</li></ol>
<div class="ex"><b>Example 1</b><pre>Input: s = "()"      Output: true</pre></div>
<div class="ex"><b>Example 2</b><pre>Input: s = "()[]{}"  Output: true</pre></div>
<div class="ex"><b>Example 3</b><pre>Input: s = "(]"      Output: false</pre></div>
<div class="ex"><b>Example 4</b><pre>Input: s = "([])"    Output: true</pre></div>
<div class="ex"><b>Example 5</b><pre>Input: s = "([)]"    Output: false</pre></div>
<p><b>Constraints</b></p>
<ul><li><code>1 &lt;= s.length &lt;= 10^4</code></li><li><code>s</code> contains only the characters <code>'()[]{}'</code>.</li></ul>""",
 """<h2>重點整理</h2>
<ol>
<li><b>pairs 是「右括號 → 左括號」</b>的對照表。<code>c in pairs</code> 判斷 c 是不是右括號；查的是這張表，不是堆疊。</li>
<li><code>not stack or stack.pop() != pairs[c]</code>：堆疊空了（右括號沒有對象）就直接 False；否則 pop 出頂端，不是對應的左括號也是 False。因為 <code>or</code> 會短路，堆疊空的時候不會執行 pop。</li>
<li>最後要 <code>return not stack</code>：掃完還有左括號沒被關上（例如 <code>"(("</code>）也是 False。</li>
</ol>
<p class="cx">時間 O(n)：每個字元處理一次。額外空間 O(n)：最壞情況全是左括號。</p>""",
r"""
const CODE = [
'def isValid(s):',
'    pairs = {")": "(", "]": "[", "}": "{"}',
'    stack = []',
'    for c in s:',
'        if c in pairs:',
'            if not stack or stack.pop() != pairs[c]:',
'                return False',
'        else:',
'            stack.append(c)',
'    return not stack'];
const PAIRS={')':'(',']':'[','}':'{'};

function generate(s){
  const S=[], st=[];
  const snap=o=>S.push(Object.assign({s, stack:[...st], i:null, act:null, result:null}, o));
  snap({phase:'初始化', lines:[2,3], title:'準備對照表和空堆疊', desc:'pairs 把每個右括號對應到它的左括號；stack 存還沒關上的左括號。', formula:'pairs = {")": "(", "]": "[", "}": "{"}\nstack = []'});
  for(let i=0;i<s.length;i++){
    const c=s[i];
    if(c in PAIRS){
      snap({phase:`第 ${i} 個字元`, lines:[4,5], i, act:'look', title:`'${c}' 是右括號`, desc:`c in pairs 成立，要檢查它能不能關上最近打開的左括號（堆疊頂端）。它需要的是 '${PAIRS[c]}'。`, formula:`'${c}' in pairs → True   # 需要 '${PAIRS[c]}'`});
      if(!st.length){
        snap({phase:'結束', lines:[6,7], i, act:'bad', result:false, title:`堆疊是空的：'${c}' 沒有對象 → False`, desc:'沒有任何還沒關上的左括號，這個右括號多出來了。or 短路，不會執行 pop。', formula:'not stack → True → return False'});
        return S;
      }
      const top=st.pop();
      if(top!==PAIRS[c]){
        snap({phase:'結束', lines:[6,7], i, act:'bad', popped:top, result:false, title:`pop 出 '${top}'，不是 '${PAIRS[c]}' → False`, desc:`最近打開的是 '${top}'，卻被 '${c}' 關上，順序或種類不對。`, formula:`stack.pop() != pairs['${c}']   # '${top}' != '${PAIRS[c]}' → return False`});
        return S;
      }
      snap({phase:`第 ${i} 個字元`, lines:[6], i, act:'match', popped:top, title:`pop 出 '${top}'：配對成功`, desc:`'${top}' 和 '${c}' 是一對，這組括號關好了，從堆疊移除。`, formula:`stack.pop() != pairs['${c}']   # '${top}' == '${PAIRS[c]}' → 繼續`});
    } else {
      st.push(c);
      snap({phase:`第 ${i} 個字元`, lines:[8,9], i, act:'push', title:`'${c}' 是左括號：push`, desc:'左括號先放進堆疊，等之後的右括號來關。', formula:`stack.append('${c}')   # stack = [${st.map(x=>`'${x}'`).join(', ')}]`});
    }
  }
  const ok=st.length===0;
  snap({phase:'結束', lines:[10], i:s.length, result:ok, title: ok?'掃完了，堆疊是空的 → True':`掃完了，還剩 ${st.length} 個沒關上 → False`, desc: ok?'每個左括號都被正確關上。':'有左括號一直沒有被關上。', formula:`return not stack   # ${ok}`});
  return S;
}

function render(st){
  const sRow=Viz.cells([...st.s],(v,i)=>i===st.i?(st.act==='bad'?'bad':st.act==='match'?'done':st.act==='push'?'cur':'pop'):(st.i!==null&&i<st.i?'dim':''),(v,i)=>i);
  const stack=st.stack.length?st.stack.map((v,k)=>`<div class="cell ${k===st.stack.length-1?'nxt':''}">${Viz.esc(v)}</div>`).join(''):'<span class="empty">（空）</span>';
  const popped=st.popped?`<div class="row"><b>pop 出</b><div class="cells"><div class="cell ${st.act==='bad'?'bad':'done'}">${Viz.esc(st.popped)}</div></div></div>`:'';
  const res=st.result!==null?`<div class="row"><b>return</b><div class="cells"><div class="cell ${st.result?'done':'bad'}">${st.result?'True':'False'}</div></div></div>`:'';
  return `<div class="row"><b>s</b><div class="cells">${sRow}</div></div>
  <div class="row"><b>stack</b><div><div class="stack">${stack}</div><div class="note">還沒關上的左括號；最上面是最晚打開的</div></div></div>${popped}${res}`;
}

function parse(t){
  if(!/^[()[\]{}]{1,16}$/.test(t)) return {error:'只能輸入 ()[]{} 這六種字元，1–16 個。'};
  return {value:t};
}

Viz.mount({code:CODE, file:'valid_parentheses.py', cx:'O(n) 時間 · O(n) 空間',
  presets:[{label:'"()[]{}"',value:'()[]{}'},{label:'"([])"',value:'([])'},{label:'"([)]"',value:'([)]'},{label:'"(]"',value:'(]'},{label:'"(("',value:'(('}],
  inputLabel:'括號字串 s', placeholder:'([])', parse, generate, render,
  legend:'<span><i style="border-color:var(--pop);background:var(--popbg)"></i>正在檢查</span><span><i style="border-color:var(--cur);background:var(--curbg)"></i>剛 push</span><span><i style="border-color:var(--done);background:var(--donebg)"></i>配對成功</span><span><i style="border-color:var(--bad);background:var(--badbg)"></i>不合法</span>'});
""")

# ---------------- 933 ----------------
page("933", "Number of Recent Calls", "number-of-recent-calls", "Easy",
 ["Queue", "Design", "Sliding Window"],
 "用佇列（Queue，先進先出）存最近的請求時間。時間是遞增的，所以最舊的一定在最前面：新請求排到後面，再從前面把超過 3000 毫秒的舊請求移走，剩下的數量就是答案。",
 """<p>Design a class <code>RecentCounter</code> that counts how many requests arrived in a recent time window.</p>
<ul><li><code>RecentCounter()</code> creates a counter with no requests recorded yet.</li>
<li><code>int ping(int t)</code> records a new request at time <code>t</code> (in milliseconds) and returns how many requests happened in the last 3000 milliseconds, the new one included — in other words, how many requests have a time in the inclusive range <code>[t - 3000, t]</code>.</li></ul>
<p>Every call to <code>ping</code> is guaranteed to use a strictly larger <code>t</code> than the call before it.</p>
<div class="ex"><b>Example 1</b><pre>Input:  ["RecentCounter", "ping", "ping", "ping", "ping"]
        [[], [1], [100], [3001], [3002]]
Output: [null, 1, 2, 3, 3]

ping(1)    requests [1]                 window [-2999, 1]  → 1
ping(100)  requests [1, 100]            window [-2900, 100] → 2
ping(3001) requests [1, 100, 3001]      window [1, 3001]   → 3
ping(3002) requests [1, 100, 3001, 3002] window [2, 3002]  → 3</pre></div>
<p><b>Constraints</b></p>
<ul><li><code>1 &lt;= t &lt;= 10^9</code></li><li>Each test case calls <code>ping</code> with strictly increasing values of <code>t</code>.</li><li>At most <code>10^4</code> calls are made to <code>ping</code>.</li></ul>""",
 """<h2>重點整理</h2>
<ol>
<li><b>為什麼用 Queue</b>：時間嚴格遞增，所以佇列從前到後一定是由舊到新。要淘汰的舊請求永遠在最前面，用 <code>popleft()</code> 拿掉就好（先進先出）。</li>
<li><code>while self.q[0] &lt; t - 3000</code>：視窗是 <code>[t-3000, t]</code>，含兩端。所以剛好等於 <code>t-3000</code> 的請求要留下，只有「小於」才移除。</li>
<li>不會發生空佇列取 <code>q[0]</code> 的錯誤：剛 append 的 <code>t</code> 一定在視窗內，while 最多把它前面的都拿掉。</li>
</ol>
<p class="cx">每次 ping 平均 O(1)：每個時間只會被 append 一次、popleft 一次。空間最多存 3001 毫秒內的請求。</p>""",
r"""
const CODE = [
'from collections import deque',
'class RecentCounter:',
'    def __init__(self):',
'        self.q = deque()',
'    def ping(self, t):',
'        self.q.append(t)',
'        while self.q[0] < t - 3000:',
'            self.q.popleft()',
'        return len(self.q)'];

function generate(calls){
  const S=[], q=[], out=[];
  const snap=o=>S.push(Object.assign({calls, q:[...q], out:[...out], k:null, t:null, act:null}, o));
  snap({phase:'初始化', lines:[3,4], title:'建立空佇列', desc:'q 會依時間順序存放請求；左邊是最舊的，右邊是最新的。', formula:'self.q = deque()'});
  calls.forEach((t,k)=>{
    const lo=t-3000;
    q.push(t);
    snap({phase:`ping(${t})`, lines:[5,6], k, t, act:'append', title:`ping(${t})：新請求排到最後面`, desc:`這次要算的視窗是 [${lo}, ${t}]。`, formula:`self.q.append(${t})`});
    while(q[0]<lo){
      snap({phase:`ping(${t})`, lines:[7], k, t, act:'check', title:`最前面的 ${q[0]} < ${lo}：太舊了`, desc:`${q[0]} 不在視窗 [${lo}, ${t}] 內，要移除。`, formula:`self.q[0] < t - 3000   # ${q[0]} < ${lo} → True`});
      const old=q.shift();
      snap({phase:`ping(${t})`, lines:[8], k, t, act:'pop', removed:old, title:`popleft()：移除 ${old}`, desc:'從左邊（最舊的一端）拿掉。', formula:`self.q.popleft()   # 移除 ${old}`});
    }
    snap({phase:`ping(${t})`, lines:[7], k, t, act:'stop', title:`最前面的 ${q[0]} >= ${lo}：停止`, desc:`${q[0]} 在視窗內；後面的都比它新，也一定在視窗內，所以不用再檢查。`, formula:`self.q[0] < t - 3000   # ${q[0]} < ${lo} → False`});
    out.push(q.length);
    snap({phase:`ping(${t})`, lines:[9], k, t, act:'ret', title:`回傳 ${q.length}`, desc:`視窗 [${lo}, ${t}] 內有 ${q.length} 個請求。`, formula:`return len(self.q)   # ${q.length}`});
  });
  return S;
}

function render(st){
  const calls=Viz.cells(st.calls.map(String),(v,i)=>i===st.k?'pop':(st.k!==null&&i<st.k?'dim':''));
  const lo=st.t!==null?st.t-3000:null;
  const q=Viz.cells(st.q.map(String),(v,i)=>{const x=Number(v); if(st.act==='check'&&i===0)return 'bad'; if(st.act==='append'&&i===st.q.length-1)return 'cur'; return lo!==null&&x>=lo?'done':'';});
  const win=st.t!==null?`<div class="cells"><div class="cell nxt">[${lo}, ${st.t}]</div></div>`:'<span class="empty">—</span>';
  const out=st.out.length?`[null, ${st.out.join(', ')}]`:'[null]';
  return `<div class="row"><b>calls</b><div class="cells">${calls}</div></div>
  <div class="row"><b>window</b>${win}</div>
  <div class="row"><b>q</b><div><div class="cells">${q}</div><div class="note">左邊最舊（popleft 的那一端），右邊最新</div></div></div>
  ${st.removed!==undefined?`<div class="row"><b>移除</b><div class="cells"><div class="cell bad">${st.removed}</div></div></div>`:''}
  <div class="row"><b>output</b><div class="cells"><div class="cell">${out}</div></div></div>`;
}

function parse(t){
  const p=t.split(/[,，\s]+/).filter(Boolean);
  if(!p.length||p.length>8) return {error:'請輸入 1–8 個時間，用逗號分隔。'};
  const v=[]; for(const x of p){ if(!/^\d{1,9}$/.test(x)||Number(x)<1) return {error:`「${x}」不是 1 到 10^9 之間的整數。`}; v.push(Number(x)); }
  for(let i=1;i<v.length;i++) if(v[i]<=v[i-1]) return {error:'時間必須嚴格遞增（每次都比上一次大）。'};
  return {value:v};
}

Viz.mount({code:CODE, file:'recent_counter.py', cx:'ping 平均 O(1) · 空間 O(視窗內請求數)',
  presets:[{label:'1,100,3001,3002',value:'1,100,3001,3002'},{label:'1,2,3001,3002,6003',value:'1,2,3001,3002,6003'},{label:'642,1849,4921,5936,5957',value:'642,1849,4921,5936,5957'}],
  inputLabel:'ping 的時間（遞增）', placeholder:'1,100,3001,3002', parse, generate, render,
  legend:'<span><i style="border-color:var(--pop);background:var(--popbg)"></i>目前這次 ping</span><span><i style="border-color:var(--cur);background:var(--curbg)"></i>剛排進佇列</span><span><i style="border-color:var(--done);background:var(--donebg)"></i>在視窗內</span><span><i style="border-color:var(--bad);background:var(--badbg)"></i>太舊，要移除</span>'});
""")
print("written")
