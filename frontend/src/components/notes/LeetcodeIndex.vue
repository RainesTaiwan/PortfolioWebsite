<template>
  <div class="page container">
    <p class="crumbs"><a href="#/journey">← {{ ui.journey }}</a></p>
    <h1>{{ ui.title }}</h1>
    <p class="lead-text">{{ ui.lead }}</p>
    <p class="hint" style="margin-top:8px">{{ ui.done(ready, total) }} · <a href="#/pitfalls" style="color:var(--accent)">{{ ui.pitfalls }}</a></p>
    <section v-for="g in groups" :key="g.id" class="grp">
      <h2>{{ t(g.name) }}</h2>
      <p class="hint">{{ t(g.sub) }}</p>
      <ul>
        <li v-for="[num, title] in g.items" :key="num">
          <a v-if="problems[num]" :href="`#/leetcode/${num}`" class="item">
            <span class="num">{{ num }}</span><span class="t">{{ title }}</span><span class="d">{{ problems[num].difficulty }}</span><span class="go">{{ ui.open }} →</span>
          </a>
          <div v-else class="item soon">
            <span class="num">{{ num }}</span><span class="t">{{ title }}</span><span class="d">&nbsp;</span><span class="go">{{ ui.soon }}</span>
          </div>
        </li>
      </ul>
    </section>
  </div>
</template>

<script>
import { i18n, t } from '../../utils/i18n'
import { problems, groups } from '../../leetcode'

const UI = {
  en: { journey: 'Road to an Offer', title: 'LeetCode Visual Notes', lead: 'Each problem draws its data structure and steps through the Python solution line by line — what runs, what is in the stack or queue, and why it works. Problems are restated in my own words with a link to the original; every page ends with flashcards.', done: (a, b) => `${a} of ${b} problems ready · grouped by data structure`, pitfalls: 'Pitfalls I hit', open: 'Open', soon: 'Coming soon' },
  zh: { journey: 'Road to an Offer 學習地圖', title: 'LeetCode 視覺化筆記', lead: '把每一題的資料結構畫出來，一步一步跟著 Python 程式碼執行：哪一行正在跑、堆疊或佇列裡有什麼、為什麼這樣做是對的。題目以英文改寫並附原題連結；每題最後都有閃卡。', done: (a, b) => `已完成 ${a} / ${b} 題 · 依資料結構分類`, pitfalls: '踩過的坑', open: '開啟', soon: '製作中' }
}

export default {
  name: 'LeetcodeIndex',
  data() { return { i18n, problems, groups } },
  computed: {
    ui() { return UI[this.i18n.lang] },
    total() { return groups.reduce((n, g) => n + g.items.length, 0) },
    ready() { return Object.keys(problems).length }
  },
  methods: { t }
}
</script>

<style scoped>
.grp { margin-top: 28px; }
.grp h2 { font-size: 20px; letter-spacing: -0.01em; }
.grp ul { list-style: none; margin-top: 10px; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); gap: 10px; }
.item { display: grid; grid-template-columns: 3.2em minmax(0, 1fr) auto; gap: 2px 10px; align-items: center; padding: 14px 16px; border-radius: 12px; border: 1px solid var(--border); background: var(--surface); min-height: 44px; transition: border-color 0.15s; }
a.item:hover { border-color: var(--accent); }
.num { font: 600 15px var(--font-mono); color: var(--accent); }
.t { font-weight: 500; }
.d { font-size: 12px; color: var(--muted); grid-column: 2; }
.go { grid-row: 1 / 3; grid-column: 3; font-size: 14px; color: var(--accent); }
.soon { opacity: 0.55; }
.soon .go { color: var(--muted); }
</style>
