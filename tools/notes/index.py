import html, pathlib
OUT = pathlib.Path(__file__).resolve().parents[2] / "frontend/public/leetcode/index.html"
DONE = {"1047", "20", "933"}
GROUPS = [
 ("Stack & Queue", "後進先出的堆疊、先進先出的佇列", [("1047","Remove All Adjacent Duplicates In String","Easy"),("20","Valid Parentheses","Easy"),("933","Number of Recent Calls","Easy")]),
 ("Linked List", "節點用指標串起來；快慢指標", [("876","Middle of the Linked List","Easy"),("83","Remove Duplicates from Sorted List","Easy")]),
 ("Hash Table", "用 key 直接找到位置：set、dict、計數", [("705","Design HashSet","Easy"),("706","Design HashMap","Easy"),("217","Contains Duplicate","Easy"),("242","Valid Anagram","Easy"),("1","Two Sum","Easy"),("49","Group Anagrams","Medium"),("347","Top K Frequent Elements","Medium")]),
 ("Binary Tree · DFS", "遞迴走訪：前序、中序、後序", [("144","Binary Tree Preorder Traversal","Easy"),("94","Binary Tree Inorder Traversal","Easy"),("145","Binary Tree Postorder Traversal","Easy")]),
 ("Binary Tree · BFS", "用佇列一層一層走", [("102","Binary Tree Level Order Traversal","Medium"),("111","Minimum Depth of Binary Tree","Easy")]),
 ("Array · Prefix / Suffix", "左右各走一趟的累積乘積", [("238","Product of Array Except Self","Medium")]),
]
sections = []
for name, sub, items in GROUPS:
    lis = []
    for num, title, diff in items:
        t = f"<span class=num>{num}</span><span class=t>{html.escape(title)}</span><span class=d>{diff}</span>"
        lis.append(f'<li><a href="{num}.html">{t}<span class=go>開啟 →</span></a></li>' if num in DONE
                   else f'<li class=soon><div>{t}<span class=go>製作中</span></div></li>')
    sections.append(f'<section class=grp><h2>{html.escape(name)}</h2><p class=sub>{html.escape(sub)}</p><ul>{"".join(lis)}</ul></section>')
total = sum(len(g[2]) for g in GROUPS)
OUT.write_text(f"""<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>LeetCode 視覺化筆記</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/viz.css">
<style>
.hero{{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:24px;align-items:center;margin-bottom:8px}}
@media(max-width:760px){{.hero{{grid-template-columns:minmax(0,1fr)}}}}
.pic{{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px}}
.grp{{margin-top:22px}}
.upd{{display:inline-block;margin:0 0 10px;padding:4px 12px;border-radius:999px;background:var(--donebg);color:var(--ink);font-weight:700;font-size:15px}}
.grp h2{{font-size:20px;margin:0}}
.sub{{margin:2px 0 10px;color:var(--mute);font-size:15px}}
.grp ul{{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:10px}}
.grp li a,.grp li div{{display:grid;grid-template-columns:3.2em minmax(0,1fr) auto;gap:4px 10px;align-items:center;padding:14px 16px;min-height:44px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);text-decoration:none}}
.grp li a:hover{{border-color:var(--cur)}}
.num{{font:600 15px 'JetBrains Mono',monospace;color:var(--cur)}}
.t{{font-weight:500}}
.d{{font-size:12px;color:var(--mute);grid-column:2}}
.go{{grid-row:1/3;grid-column:3;font-size:14px;color:var(--cur)}}
.soon div{{opacity:.55}} .soon .go{{color:var(--mute)}}
</style>
</head>
<body>
<div class="wrap">
  <div class="hero">
    <div>
      <div class="crumb"><a href="/">← 回到作品集</a> · <a href="../learn/">學習地圖（Goal: Get an offer）</a></div>
      <h1>LeetCode 視覺化筆記</h1>
      <p class="upd">Updated until I get an offer</p>
      <p class="lead">把每一題的資料結構畫出來，一步一步跟著程式碼執行：哪一行正在跑、堆疊或佇列裡有什麼、為什麼這樣做是對的。每題附英文閃卡（觀念 → 程式碼挖空 → 完整作答）。題目敘述為英文改寫並附原題連結；說明以中文撰寫。</p>
      <p style="margin:10px 0 0"><a class="btn" href="pitfalls.html">踩過的坑 →</a></p>
      <p class="note" style="margin-top:10px">已完成 {len(DONE)} / {total} 題 · 依資料結構分類</p>
    </div>
    <div class="pic" aria-hidden="true">
      <div class="row"><b>stack</b><div class="stack"><div class="cell">a</div><div class="cell">c</div><div class="cell nxt">a</div></div></div>
      <div class="row" style="margin-top:12px"><b>queue</b><div class="cells"><div class="cell done">3001</div><div class="cell done">3002</div><div class="cell cur">6003</div></div></div>
    </div>
  </div>
  {"".join(sections)}
  <p class="foot">程式碼皆為 Python。每一頁的步驟與數值都由頁面依程式邏輯即時計算，可以自己輸入測資。</p>
</div>
</body>
</html>
""", encoding="utf-8")
print("index written")
