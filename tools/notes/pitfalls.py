import html, pathlib
OUT = pathlib.Path(__file__).resolve().parents[2] / "frontend/public/leetcode/pitfalls.html"
CODE = [  # (title, symptom, cause, fix, where)
 ("方法忘了加括號", "<code>stack.pop</code>、<code>q.popleft</code> 沒有反應，結果不對。", "沒有 <code>()</code> 只是拿到方法本身，並沒有呼叫它。", "寫成 <code>stack.pop()</code>、<code>q.popleft()</code>。", "練習骨架檔"),
 ("打錯字", "<code>qppend</code>、<code>fast.net</code>、<code>cur.per</code> → AttributeError。", "方法或屬性名稱拼錯。", "對照正確名稱：<code>append</code>、<code>next</code>。", "練習骨架檔"),
 ("<code>=</code> 和 <code>==</code> 搞混", "if 條件裡寫成 <code>=</code>，語法錯誤或邏輯錯。", "<code>=</code> 是指定值，<code>==</code> 是比較。", "條件判斷一律用 <code>==</code>。", "練習骨架檔"),
 ("存成節點而不是值", "結果裡出現物件，而不是數字。", "寫成 <code>res.append(node)</code>。", "題目要的是值：<code>res.append(node.val)</code>。", "練習骨架檔"),
 ("該用 while 卻用 if", "只移除一個，後面還有該處理的沒處理。", "if 只檢查一次，while 才會一直做到條件不成立。", "要「一直做到不符合為止」就用 <code>while</code>。", "練習骨架檔"),
 ("list 沒有 push", "<code>AttributeError: 'list' object has no attribute 'push'</code>", "push 是其他語言（JavaScript、Java Stack）的寫法。", "Python list 用 <code>append()</code>；set 用 <code>add()</code>。", "練習骨架檔"),
 ("查錯對象：c in stack", "右括號判斷錯誤。", "判斷「c 是不是右括號」要查對照表，不是查堆疊。", "寫成 <code>if c in pairs:</code>。", "LeetCode 20"),
 ("縮排放錯層", "<code>else</code> 對不到 <code>if</code>，或 <code>res.append(level)</code> 存了很多次。", "Python 用縮排決定程式屬於哪一層。", "<code>else</code> 跟對應的 <code>if</code> 對齊；整層做完才做的事，跟 <code>for</code> 對齊。", "練習骨架檔"),
 ("變數取名 str、list", "之後呼叫 <code>str()</code>、<code>list()</code> 出錯。", "蓋掉了 Python 內建函式。", "換一個名字，例如 <code>text</code>、<code>items</code>。", "練習骨架檔"),
 ("忘了 return", "測試顯示 <code>FAIL ... got None</code>。", "函式沒有 return，預設回傳 None。", "確認最後有 <code>return</code>，而且縮排在函式裡。", "練習骨架檔"),
 ("空樹沒有先檢查", "<code>AttributeError: 'NoneType' object has no attribute 'val'</code>", "root 是 None 還放進佇列，popleft 之後讀 .val。", "開頭先寫 <code>if not root: return []</code>。", "LeetCode 102"),
]
ENV = [
 ("gcloud SSL 憑證錯誤", "<code>CERTIFICATE_VERIFY_FAILED: self-signed certificate</code>", "時好時壞，推測是防毒軟體或網路攔截連線（未查證）。", "重跑同一行通常就好；<b>不要</b>關閉 SSL 驗證。重跑 create 出現 already exists 代表第一次已成功。", "GCP · Cloud Run / IAM"),
 ("Windows ARM64 裝不起套件", "pip 安裝 grpcio、cryptography 失敗。", "這些套件沒有 win_arm64 的 wheel。", "用 x64 Python 建 venv：<code>py -V:3.13-64 -m venv .venv</code>，再用 <code>sysconfig.get_platform()</code> 確認是 win-amd64。", "Python 環境"),
 ("PowerShell 找不到 python.exe", "<code>'..\\.venv\\Scripts\\python.exe' is not recognized</code>", "相對路徑錯：<code>..</code> 是上一層資料夾。", "在 venv 所在的資料夾要用 <code>.\\.venv\\Scripts\\python.exe</code>。", "Python 環境"),
 ("把 PowerShell 語法貼進 .py", ".py 檔一執行就 SyntaxError。", "複製時連 PowerShell 的 here-string 標記一起貼進了程式。", "直接下載原始檔，或只貼程式內容。", "練習檔案"),
 ("GitHub Actions 啟動就失敗、0 個 job", "Startup failure，畫面沒有任何 job。", "YAML 開頭多了從預覽畫面複製來的標題行（第 4 行語法錯）。一開始誤以為是 lockfile，猜錯了。", "看 run 頁面的 Annotations 拿實際錯誤訊息，不要猜；檔案用下載的原檔。", "CI/CD"),
 ("Git 換行符號警告", "<code>LF will be replaced by CRLF</code>", "Windows 會自動把換行轉成 CRLF，Dockerfile 在 Linux 容器可能出問題（推測）。", "加 <code>.gitattributes</code>：<code>* text=auto eol=lf</code>，再 <code>git add --renormalize .</code>。", "Git"),
 ("部署時沒權限扮演 build 用的帳號", "<code>caller does not have permission to act as service account</code>（只給數字 ID）", "部署用的 service account 缺少對 build 用帳號的 <code>roles/iam.serviceAccountUser</code>。", "先用 <code>gcloud iam service-accounts describe &lt;ID&gt;</code> 查出是哪個帳號，再在那個帳號上加權限（不要加在整個專案）。", "Cloud Run + WIF"),
 ("剛加的 IAM 權限還是 403", "impersonation 取 token 回 403。", "IAM 變更需要時間傳播。", "權限確認存在後，等幾分鐘再試。", "IAM"),
 ("Embedding 模型 404", "<code>Publisher model ... was not found</code>", "模型在 <code>global</code> 區域不提供。官方範例寫 global，實際不能用。", "寫小程式在各區域實測；最後選 asia-east1（也符合資料不出台灣）。", "Vertex AI"),
 ("ADC 登入權限不足", "<code>scope not consented</code>", "登入時沒有勾選所有授權範圍。", "重新 <code>gcloud auth application-default login</code>，勾選全部。", "GCP 認證"),
 ("找不到帳單帳戶", "專案無法啟用需要付費的 API。", "專案沒有連到有效的帳單帳戶（另一個帳戶已關閉）。", "把專案連到有效的帳單帳戶，並設定預算警示。", "GCP 帳單"),
 ("repo 意外是 public", "以為是私人 repo，API 顯示 visibility: public。", "建立時選錯或之後被改過（原因未查證）。", "到 Settings → General → Danger Zone 改回 private；repo 裡從一開始就不放金鑰和筆記。", "GitHub"),
 ("Anki 新卡順序不對", "先出完所有題目的觀念卡，才開始出程式碼卡。", "預設的「新卡片排序順序」是「卡片類型→收集順序」。", "改成「收集順序」，並關閉「暫時隱藏新卡片的兄弟卡」。", "Anki"),
]
def table(rows):
    return "".join(f"""<article class="pit"><h3>{t}</h3><dl><dt>現象</dt><dd>{s}</dd><dt>原因</dt><dd>{c}</dd><dt>修法</dt><dd>{f}</dd></dl><div class="where">{html.escape(w)}</div></article>""" for t,s,c,f,w in rows)
OUT.write_text(f"""<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>踩過的坑 · LeetCode 視覺化筆記</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/viz.css">
<style>
.pits{{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,360px),1fr));gap:12px;margin-top:10px}}
.pit{{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 16px}}
.pit h3{{font-size:17px;margin:0 0 8px}}
.pit dl{{display:grid;grid-template-columns:3em minmax(0,1fr);gap:4px 10px;margin:0;font-size:15px}}
.pit dt{{color:var(--mute);font-weight:700}}
.pit dd{{margin:0}}
.where{{margin-top:8px;font-size:12px;color:var(--mute)}}
h2{{font-size:22px;margin:28px 0 0}}
</style>
</head>
<body>
<div class="wrap">
  <div class="crumb"><a href="./">← LeetCode 視覺化筆記</a></div>
  <h1>踩過的坑</h1>
  <p class="lead">學習過程中實際遇到的錯誤：看到什麼現象、真正的原因、怎麼修。標註「推測」或「未查證」的地方，是當時沒有確認原因的部分。</p>
  <h2>寫程式（Python / LeetCode）</h2>
  <div class="pits">{table(CODE)}</div>
  <h2>環境與雲端（Windows / Git / GitHub Actions / GCP）</h2>
  <div class="pits">{table(ENV)}</div>
  <p class="foot">持續更新。</p>
</div>
</body>
</html>
""", encoding="utf-8")
print("pitfalls written", len(CODE), len(ENV))
