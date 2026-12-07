import html, pathlib, json
CARDS = json.load(open(pathlib.Path(__file__).with_name('cards.json'), encoding='utf-8'))
OUT = pathlib.Path(__file__).resolve().parents[2] / "frontend/public/leetcode"

def page(num, title, slug, difficulty, tags, lead, problem_html, notes_html, script):
    tags_html = "".join(f"<li>{html.escape(t)}</li>" for t in tags)
    fc = json.dumps(CARDS[num], ensure_ascii=False).replace("</", "<\\/")
    doc = f"""<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>LeetCode {num} {html.escape(title)} · 視覺化筆記</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/viz.css">
</head>
<body>
<div class="wrap">
  <header>
    <div class="crumb"><a href="./">← LeetCode 視覺化筆記</a> · {html.escape(difficulty)}</div>
    <h1>{num}. {html.escape(title)}</h1>
    <ul class="tags">{tags_html}</ul>
    <p class="lead">{lead}</p>
  </header>

  <section class="card prob" lang="en">
    <h2>Problem</h2>
    <p class="src">Restated in my own words — see the <a href="https://leetcode.com/problems/{slug}/" rel="noopener">original problem on LeetCode</a> for the official text.</p>
    {problem_html}
  </section>

  <div class="viz" id="viz"></div>

  <section class="card fcwrap" lang="en">
    <h2>Flashcards</h2>
    <p class="note">Concept first, then one card per code blank, then the full solution. Click the card or press Flip.</p>
    <div id="fc"></div>
  </section>

  <section class="card notes">
    {notes_html}
  </section>
  <p class="foot"><a href="pitfalls.html">踩過的坑</a> · 題目敘述為自行改寫；程式碼與每一步的數值皆由頁面依程式邏輯即時計算。</p>
</div>
<script src="assets/viz.js"></script>
<script>
{{
{script}
}}
{{
const FC = {fc};
Viz.flashcards(document.getElementById('fc'), '{num}', FC);
}}
</script>
</body>
</html>
"""
    (OUT / f"{num}.html").write_text(doc, encoding="utf-8")
    return OUT / f"{num}.html"
