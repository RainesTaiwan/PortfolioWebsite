import html, pathlib, re, datetime
ROOT = pathlib.Path(__file__).resolve().parents[2] / "frontend/public"
OUT = ROOT / "learn/index.html"
LC_PAGES = {p.stem for p in (ROOT / "leetcode").glob("*.html") if p.stem.isdigit()}
DONE_UNTIL, CURRENT = 25, 26
GOAL_DATE = "2027-02-15"
WEEKS = {1:"Python 基礎＋GCP 環境",2:"資料結構入門＋Vertex AI",3:"Arrays & Hashing＋RAG",4:"Sliding Window / Stack＋Agent",5:"Linked List / Tree＋履歷與投遞",6:"Heap / 回溯＋AI 系統設計",7:"Graph＋產業架構筆記",8:"DP＋需求訪談",9:"計時混合題＋STAR 故事",10:"面試模擬",11:"依面試回饋補強",12:"維持手感＋Offer 準備"}
D = [
(10,"2026-11-24",1,"Python 程式結構、print、變數與型別","GCP 帳號、建立專案、預算警示、gcloud CLI；Obsidian 筆記庫＋git 第一次 commit"),
(11,"2026-11-25",1,"if / elif / else、比較與邏輯運算","FastAPI Hello World（本機）"),
(12,"2026-11-26",1,"for / while / range、break / continue","Cloud Run：把 FastAPI 部署上雲"),
(13,"2026-11-27",1,"list：索引、len、走訪、加總／計數／找最大","Cloud Storage：上傳／讀取檔案"),
(14,"2026-11-28",1,"函式 def＋dict / set 查表與計數","IAM（服務帳號、最小權限）＋BigQuery"),
(15,"2026-11-29",1,"class 與物件入門","整理第 1 週筆記"),
(16,"2026-11-30",1,"字串常用操作；倉庫小專案","白話說明 GCP 如何滿足金融／製造業資安合規"),
(17,"2026-12-01",2,"遞迴入門：看懂「進去、出來」","VPC Service Controls 與資料外洩防護"),
(18,"2026-12-02",2,"deque 佇列與堆疊、Big-O；LeetCode 1047、20、933","Vertex AI 入門：用 Python 呼叫 Gemini API"),
(19,"2026-12-03",2,"Linked List：LeetCode 876、83","Vertex AI 的資料使用與隱私條款"),
(20,"2026-12-04",2,"Hash 原理：LeetCode 705、706","Python async / await 基礎"),
(21,"2026-12-05",2,"LeetCode 217、242、1；不看骨架重寫 1047、20、933","第 1–2 週檢核：GCP 基礎環境、資安合規說明"),
(22,"2026-12-06",2,"二元樹 DFS：LeetCode 144、145","PKM AI 專案規劃：需求、範圍、架構"),
(23,"2026-12-07",2,"二元樹 BFS：LeetCode 94、102、111","GitHub repo、FastAPI 骨架、CI/CD（GitHub Actions＋WIF）、Secret Manager"),
(24,"2026-12-08",3,"LeetCode 49","RAG 基礎：切塊、Embedding、向量檢索"),
(25,"2026-12-09",3,"LeetCode 347","文件匯入：Cloud Storage、Markdown 依標題切塊、PDF"),
(26,"2026-12-10",3,"LeetCode 238","Hybrid Search（關鍵字＋向量）"),
(27,"2026-12-11",3,"LeetCode 128","Reranking"),
(28,"2026-12-12",3,"LeetCode 11；本週錯題重做；第一次計時 25 分鐘","README 與架構圖第一版"),
(29,"2026-12-13",3,"LeetCode 125、167（Two Pointers 入門）","Grounding：回答附引用來源"),
(30,"2026-12-14",3,"LeetCode 15","PKM 筆記問答 MVP 上線：登入驗證、執行個體上限、專用服務帳號"),
(31,"2026-12-15",4,"LeetCode 121（Sliding Window 入門）","Agent 基礎：tool calling、ReAct"),
(32,"2026-12-16",4,"LeetCode 3","Multi-Agent：LangGraph 或 Google ADK 入門"),
(33,"2026-12-17",4,"LeetCode 20、155","工具代理：查錯題卡、查進度、建立新筆記"),
(34,"2026-12-18",4,"LeetCode 739（單調堆疊）","多代理協作：檢索代理＋出題代理"),
(35,"2026-12-19",4,"LeetCode 424、150；錯題重做","評估報告第一版；修正最差的 3 類錯誤"),
(36,"2026-12-20",4,"LeetCode 704","防幻覺護欄：拒答、引用檢查、輸入驗證"),
(37,"2026-12-21",4,"LeetCode 74、153","自動化評估：測試問題集、準確率與引用正確率"),
(38,"2026-12-22",5,"LeetCode 206、21","可觀測性：log、延遲、token 用量"),
(39,"2026-12-23",5,"LeetCode 141、19","README、架構圖、評估報告定稿"),
(40,"2026-12-24",5,"LeetCode 226、104","履歷：用 XYZ 寫法寫 PKM AI 專案"),
(41,"2026-12-25",5,"LeetCode 100、572","履歷：過往經歷補上量化數據"),
(42,"2026-12-26",5,"LeetCode 143、105；錯題重做；計時 30 分鐘","履歷英文版、LinkedIn 更新、內推準備"),
(43,"2026-12-27",5,"LeetCode 235、98","寫內推請求訊息"),
(44,"2026-12-28",5,"LeetCode 230、199","投遞目標職缺；列出其他 AI / FDE / 後端職缺"),
(45,"2026-12-29",6,"LeetCode 703（heapq 入門）","AI 系統設計：延遲 vs. 成本"),
(46,"2026-12-30",6,"LeetCode 215、973","AI 系統設計：多租戶資料隔離"),
(47,"2026-12-31",6,"LeetCode 208","AI 系統設計：快取策略、語意快取"),
(48,"2027-01-01",6,"LeetCode 78（回溯入門）","LLMOps：監控 token、延遲、幻覺率"),
(49,"2027-01-02",6,"LeetCode 79；第一次模擬面試（45 分鐘）","架構筆記 #1：金融業端到端 AI 部署"),
(50,"2027-01-03",6,"LeetCode 46","Agentic 系統設計：擴展、安全、防無窮迴圈"),
(51,"2027-01-04",6,"LeetCode 39","投遞其他公司 3–5 間"),
(52,"2027-01-05",7,"LeetCode 200（網格 DFS / BFS）","架構筆記 #2：零售業"),
(53,"2027-01-06",7,"LeetCode 133","架構筆記 #3：製造業"),
(54,"2027-01-07",7,"LeetCode 695、994","系統設計模擬：口頭講解 30 分鐘並錄音"),
(55,"2027-01-08",7,"LeetCode 207（拓撲排序）","英文：2 分鐘講完 PKM AI（給工程師）"),
(56,"2027-01-09",7,"LeetCode 743（Dijkstra 入門）；錯題重做","系統設計模擬 #2"),
(57,"2027-01-10",7,"LeetCode 684（Union Find）","英文：同一專案講給高階主管聽"),
(58,"2027-01-11",7,"LeetCode 417","追蹤投遞進度、回覆 Recruiter"),
(59,"2027-01-12",8,"LeetCode 70、746（DP 入門）","需求訪談演練：先問商業目標與限制"),
(60,"2027-01-13",8,"LeetCode 198、213","需求訪談演練：排除不合理範圍"),
(61,"2027-01-14",8,"LeetCode 322","需求訪談演練：提出 1 個月可落地的 MVP"),
(62,"2027-01-15",8,"LeetCode 300","英文錄音 #1：架構說明＋需求訪談"),
(63,"2027-01-16",8,"LeetCode 139；模擬面試 #2","完整模擬：需求訪談＋系統設計（60 分鐘）"),
(64,"2027-01-17",8,"LeetCode 62（2D DP）","英文錄音 #2"),
(65,"2027-01-18",8,"LeetCode 1143","英文錄音 #3：回顧太囉嗦、術語太多的地方"),
(66,"2027-01-19",9,"計時混合題：Arrays / Hashing","STAR 故事 #1：從 0 到 1 交付"),
(67,"2027-01-20",9,"計時混合題：Two Pointers / Sliding Window","STAR 故事 #2：跨部門需求溝通"),
(68,"2027-01-21",9,"計時混合題：Trees","STAR 故事 #3：衝突解決"),
(69,"2027-01-22",9,"計時混合題：Graphs","STAR 故事 #4：WMS / ERP 資料一致性難題"),
(70,"2027-01-23",9,"模擬面試 #3、#4（含模糊需求的小功能實作）","行為面試模擬"),
(71,"2027-01-24",9,"計時混合題：DP","STAR 故事 #5：失敗與學到的事"),
(72,"2027-01-25",9,"錯題庫重做","5 個故事英文版定稿（各 2–3 分鐘）"),
(73,"2027-01-26",10,"每日 1 題 Medium（限時 30 分鐘、邊寫邊講）","Recruiter screen 常見問題"),
(74,"2027-01-27",10,"每日 1 題 Medium（限時 30 分鐘、邊寫邊講）","GCP / AI 專業知識複習"),
(75,"2027-01-28",10,"讀陌生程式碼與系統化除錯","專案深挖：面試官會追問的 10 個問題"),
(76,"2027-01-29",10,"每日 1 題 Medium（限時 30 分鐘、邊寫邊講）","行為面試模擬"),
(77,"2027-01-30",10,"模擬面試 #5、#6","完整模擬面試日"),
(78,"2027-01-31",10,"每日 1 題 Medium（限時 30 分鐘、邊寫邊講）","系統設計模擬"),
(79,"2027-02-01",10,"錯題庫重做","追蹤所有投遞、安排面試時間"),
(80,"2027-02-02",11,"每日 1 題 Medium（挑弱項）","依面試回饋補強"),
(81,"2027-02-03",11,"每日 1 題 Medium（挑弱項）","依面試回饋補強"),
(82,"2027-02-04",11,"讀陌生程式碼與系統化除錯","系統設計模擬"),
(83,"2027-02-05",11,"每日 1 題 Medium（挑弱項）","行為面試模擬"),
(84,"2027-02-06",11,"模擬面試 #7、#8","完整模擬面試日"),
(85,"2027-02-07",11,"每日 1 題 Medium（挑弱項）","Agentic 系統設計模擬"),
(86,"2027-02-08",11,"錯題庫重做","追蹤進度；薪資與條件資料蒐集"),
(87,"2027-02-09",12,"每日 1 題 Medium（維持手感）","依面試回饋補強"),
(88,"2027-02-10",12,"每日 1 題 Medium（維持手感）","依面試回饋補強"),
(89,"2027-02-11",12,"每日 1 題 Medium（維持手感）","Offer 談判準備：條件比較表"),
(90,"2027-02-12",12,"每日 1 題 Medium（維持手感）","系統設計模擬"),
(91,"2027-02-13",12,"總複習：最常錯的 10 題重做","總回顧，決定下一步"),
(92,"2027-02-14",12,"每日 1 題 Medium（維持手感）","行為面試模擬"),
(93,"2027-02-15",12,"錯題庫重做","追蹤所有流程"),
]
assert len(D) == 84 and [d[0] for d in D] == list(range(10, 94))

def link_lc(text):
    def rep(m):
        n = m.group(0)
        return f'<a href="../leetcode/{n}.html">{n}</a>' if n in LC_PAGES else n
    # only numbers that follow "LeetCode" in the same item list
    if "LeetCode" not in text: return html.escape(text)
    head, tail = text.split("LeetCode", 1)
    m = re.match(r"([\s0-9、，,]+)(.*)", tail, re.S)
    if not m: return html.escape(text)
    return html.escape(head) + "LeetCode" + re.sub(r"\d+", rep, html.escape(m.group(1))) + html.escape(m.group(2))

def status(day):
    return "done" if day <= DONE_UNTIL else "now" if day == CURRENT else "todo"
LABEL = {"done": "完成", "now": "進行中", "todo": "未開始"}

weeks_html = []
for w in range(1, 13):
    rows = [d for d in D if d[2] == w]
    done = sum(status(d[0]) == "done" for d in rows)
    items = "".join(f"""<li class="{status(d)}" id="d{d}"><div class="dn"><b>D{d}</b><span>{dt[5:].replace('-','/')}</span><em>{LABEL[status(d)]}</em></div>
<div class="tr"><span class="k">A 程式</span>{link_lc(a)}</div><div class="tr"><span class="k">B 藍圖</span>{html.escape(b)}</div></li>""" for d, dt, _, a, b in rows)
    weeks_html.append(f"""<section class="wk" id="w{w}"><header><h2>Week {w}</h2><p>{html.escape(WEEKS[w])}</p><span class="wp">{done} / {len(rows)}</span></header><ol>{items}</ol></section>""")

total = len(D); done_n = sum(status(d[0]) == "done" for d in D)
pct = round(done_n * 100 / total)
OUT.write_text(f"""<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Road to an Offer · 學習地圖</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../leetcode/assets/viz.css">
<style>
.goal{{background:light-dark(#0f2a1a,#0c2216);color:#eafff1;border-radius:18px;padding:clamp(20px,4vw,36px);display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:24px;align-items:center}}
@media(max-width:760px){{.goal{{grid-template-columns:minmax(0,1fr)}}}}
.goal .crumb a{{color:#9ff0bf}}
.goal h1{{font-size:clamp(34px,5vw,52px);margin:6px 0}}
.goal h1 span{{color:#4ade80}}
.goal p{{margin:6px 0;color:#c6efd5;max-width:60ch}}
.meter{{background:rgba(255,255,255,.12);border-radius:999px;height:14px;overflow:hidden;margin:10px 0 6px}}
.meter i{{display:block;height:100%;background:#4ade80;border-radius:999px}}
.big{{font:700 clamp(40px,6vw,64px)/1 'JetBrains Mono',monospace;color:#4ade80}}
.small{{font-size:14px;color:#a7d9b9}}
.lanes{{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}}
.lanes a{{background:rgba(255,255,255,.1);color:#eafff1;border-color:rgba(255,255,255,.2)}}
.wkbar{{display:flex;gap:4px;margin-top:18px;flex-wrap:wrap}}
.wkbar a{{flex:1 1 56px;text-align:center;padding:8px 4px;border-radius:8px;background:var(--card);border:1px solid var(--line);font:600 13px 'JetBrains Mono',monospace;text-decoration:none;color:var(--ink);min-height:44px}}
.wkbar a.on{{background:var(--donebg);border-color:var(--done)}}
.wkbar a.cur{{background:var(--curbg);border-color:var(--cur)}}
.wk{{margin-top:22px}}
.wk header{{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap}}
.wk h2{{font-size:22px;margin:0}}
.wk header p{{margin:0;color:var(--mute)}}
.wp{{margin-left:auto;font:600 14px 'JetBrains Mono',monospace;color:var(--mute)}}
.wk ol{{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:8px}}
.wk li{{display:grid;grid-template-columns:7.5em minmax(0,1fr) minmax(0,1fr);gap:6px 14px;background:var(--card);border:1px solid var(--line);border-left:5px solid var(--line);border-radius:12px;padding:12px 14px}}
@media(max-width:760px){{.wk li{{grid-template-columns:minmax(0,1fr)}}}}
.wk li.done{{border-left-color:var(--done)}}
.wk li.now{{border-left-color:var(--cur);background:var(--curbg)}}
.dn{{display:flex;flex-direction:column;gap:2px}}
.dn b{{font:700 18px 'JetBrains Mono',monospace}}
.dn span{{font-size:13px;color:var(--mute)}}
.dn em{{font-style:normal;font-size:12px;font-weight:700;color:var(--mute)}}
li.done .dn em{{color:var(--done)}} li.now .dn em{{color:var(--cur)}}
.tr{{font-size:15px}}
.k{{display:block;font-size:12px;color:var(--mute);font-weight:700}}
.finish{{margin-top:26px;text-align:center;padding:24px;border-radius:16px;background:var(--donebg);border:2px dashed var(--done);font-size:20px;font-weight:700}}
</style>
</head>
<body>
<div class="wrap">
  <section class="goal">
    <div>
      <div class="crumb"><a href="/">← 回到作品集</a></div>
      <h1>Goal: <span>Get an offer</span></h1>
      <p>3 個月、84 天的學習地圖，目標只有一個：拿到 AI / FDE / 後端工程師的 offer。每天兩條線同時前進——<b>A 程式與演算法</b>（Python、LeetCode）和 <b>B 藍圖</b>（GCP、雲端 AI 專案、系統設計、履歷、面試）。</p>
      <p>完成標準：A 程式題跑過全部測資＋觀念題 100%；B 當天產出完成。兩條都完成才算一天。</p>
      <div class="lanes"><a class="btn" href="../leetcode/">LeetCode 視覺化筆記 →</a><a class="btn" href="../leetcode/pitfalls.html">踩過的坑 →</a><a class="btn" href="#d{CURRENT}">跳到今天 D{CURRENT} →</a></div>
    </div>
    <div>
      <div class="big">{done_n}<span style="font-size:.5em">/{total}</span></div>
      <div class="meter"><i style="width:{pct}%"></i></div>
      <div class="small">已完成 {pct}% · 截止 {GOAL_DATE} · Updated until I get an offer</div>
    </div>
  </section>
  <nav class="wkbar" aria-label="週次">{"".join(f'<a href="#w{w}" class="{"on" if all(status(d[0])=="done" for d in D if d[2]==w) else "cur" if any(status(d[0])=="now" for d in D if d[2]==w) else ""}">W{w}</a>' for w in range(1,13))}</nav>
  {"".join(weeks_html)}
  <div class="finish">D93 · {GOAL_DATE} → Get an offer</div>
  <p class="foot">進度由每日完成紀錄更新。LeetCode 題號有視覺化頁面的會直接連過去。</p>
</div>
</body>
</html>
""", encoding="utf-8")
print("learn map written", done_n, total, sorted(LC_PAGES, key=int))
