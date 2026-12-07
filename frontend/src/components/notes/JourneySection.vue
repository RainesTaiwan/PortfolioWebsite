<template>
  <section id="journey" class="section">
    <div class="container">
      <p class="section-label">Road to an Offer</p>
      <h2 class="section-title">{{ ui.title }}</h2>
      <p class="lead">{{ ui.lead }}</p>
      <div class="stats">
        <div><b>{{ doneN }}<small>/{{ j.days.length }}</small></b><span>{{ ui.days }}</span></div>
        <div><b>{{ lcDone }}</b><span>{{ ui.lc }}</span></div>
        <div><b>{{ pages }}</b><span>{{ ui.pages }}</span></div>
        <div><b>{{ pitfalls }}</b><span>{{ ui.pits }}</span></div>
      </div>
      <div class="actions">
        <a href="#/journey" class="btn btn-primary">{{ ui.open }}</a>
        <a href="#/leetcode" class="btn btn-ghost">{{ ui.notes }}</a>
        <a href="#/pitfalls" class="btn btn-ghost">{{ ui.pitsBtn }}</a>
      </div>
    </div>
  </section>
</template>

<script>
import j from '../../../content/journey.json'
import pit from '../../../content/pitfalls.json'
import { problems } from '../../leetcode'
import { i18n } from '../../utils/i18n'

const UI = {
  en: { title: 'Goal: get an offer — learning in public', lead: 'An 84-day plan run in the open: Python and LeetCode with interactive visual notes and flashcards, a cloud AI project on GCP, system design and interview prep — and every mistake along the way.', days: 'days completed', lc: 'LeetCode problems solved', pages: 'interactive walkthroughs', pits: 'pitfalls documented', open: 'Open the learning map', notes: 'LeetCode visual notes', pitsBtn: 'Pitfalls I hit' },
  zh: { title: '目標：拿到 offer——公開學習紀錄', lead: '公開進行的 84 天計畫：Python 與 LeetCode（附互動視覺化與閃卡）、GCP 上的雲端 AI 專案、系統設計與面試準備，以及路上踩過的每一個坑。', days: '天已完成', lc: '題 LeetCode 已完成', pages: '題互動視覺化', pits: '個踩過的坑', open: '打開學習地圖', notes: 'LeetCode 視覺化筆記', pitsBtn: '踩過的坑' }
}

export default {
  name: 'JourneySection',
  data() { return { i18n, j } },
  computed: {
    ui() { return UI[this.i18n.lang] },
    doneN() { return j.days.filter((d) => d.day <= j.doneUntil).length },
    // distinct LeetCode problems listed on completed days
    lcDone() { return new Set(j.days.filter((d) => d.day <= j.doneUntil).flatMap((d) => d.leetcode)).size },
    pages() { return Object.keys(problems).length },
    pitfalls() { return pit.items.length }
  }
}
</script>

<style scoped>
.lead { color: var(--muted); max-width: 64ch; margin-top: 8px; }
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; margin: 28px 0; }
.stats div { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 18px 20px; }
.stats b { display: block; font: 700 34px/1.1 var(--font-mono); color: var(--accent); }
.stats small { font-size: 0.5em; color: var(--muted); }
.stats span { font-size: 14px; color: var(--muted); }
.actions { display: flex; flex-wrap: wrap; gap: 10px; }
</style>
