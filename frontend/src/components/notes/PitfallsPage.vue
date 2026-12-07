<template>
  <div class="page container">
    <p class="crumbs"><a href="#/journey">← {{ ui.journey }}</a></p>
    <h1>{{ ui.title }}</h1>
    <p class="lead-text">{{ ui.lead }}</p>
    <p class="keyline"><span class="basis log">{{ ui.basis.log }}</span> {{ ui.key.log }} <span class="basis guess">{{ ui.basis.guess }}</span> {{ ui.key.guess }} <span class="basis none">{{ ui.basis.none }}</span> {{ ui.key.none }}</p>
    <section v-for="(cat, key) in data.categories" :key="key" class="cat">
      <h2>{{ t(cat) }}</h2>
      <div class="grid">
        <article v-for="(p, i) in byCat(key)" :key="i" class="pit">
          <h3 v-html="inline(t(p.title))"></h3>
          <dl>
            <dt>{{ ui.symptom }}</dt><dd v-html="inline(t(p.symptom))"></dd>
            <dt>{{ ui.cause }}</dt><dd v-html="inline(t(p.cause))"></dd>
            <dt>{{ ui.fix }}</dt><dd v-html="inline(t(p.fix))"></dd>
          </dl>
          <div class="where">
            <a v-if="p.where.lc" :href="`#/leetcode/${p.where.lc}`">LeetCode {{ p.where.lc }} →</a>
            <span v-else>{{ topic(p.where.topic) }}</span>
            <span v-if="p.where.days">· {{ p.where.days.join(', ') }}</span>
            <span class="basis" :class="p.where.basis">{{ ui.basis[p.where.basis] }}</span>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<script>
import { inline as mdInline } from '../../utils/md'
import data from '../../../content/pitfalls.json'
import { i18n, t } from '../../utils/i18n'

const UI = {
  en: { journey: 'Road to an Offer', title: 'Pitfalls I hit', lead: 'Real mistakes from studying: what I saw, the actual cause, and the fix. Anything marked "not verified" or "assumption" was not confirmed at the time.', symptom: 'Saw', cause: 'Cause', fix: 'Fix', basis: { log: 'logged', guess: 'guess', none: 'source not recorded' }, key: { log: '= the error was written down that day (debug log or progress note).', guess: '= only the day the concept was taught is known, not the day of the mistake.', none: '= no record of where it happened.' } },
  zh: { journey: 'Road to an Offer 學習地圖', title: '踩過的坑', lead: '學習過程中實際遇到的錯誤：看到什麼現象、真正的原因、怎麼修。標註「推測」或「未查證」的地方，是當時沒有確認原因的部分。', symptom: '現象', cause: '原因', fix: '修法', basis: { log: '有紀錄', guess: '推測', none: '出處未記錄' }, key: { log: '＝當天有把這個錯誤記下來（除錯紀錄或進度備註）。', guess: '＝只知道相關觀念是哪天教的，不確定錯誤是哪天發生。', none: '＝沒有找到在哪裡發生的紀錄。' } }
}
const TOPIC = { 練習骨架檔: 'Practice skeleton files', 練習檔案: 'Practice files', 'Python 環境': 'Python environment', 'GCP 認證': 'GCP authentication', 'GCP 帳單': 'GCP billing' }

export default {
  name: 'PitfallsPage',
  data() { return { i18n, data } },
  computed: { ui() { return UI[this.i18n.lang] } },
  methods: {
    t,
    byCat(key) { return data.items.filter((p) => p.category === key) },
    inline(s) { return mdInline(s) },
    topic(w) { return this.i18n.lang === 'en' && TOPIC[w] ? TOPIC[w] : w }
  }
}
</script>

<style scoped>
.cat { margin-top: 32px; }
.cat h2 { font-size: 22px; letter-spacing: -0.01em; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr)); gap: 12px; margin-top: 12px; }
.pit { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 16px 18px; }
.pit h3 { font-size: 17px; margin-bottom: 8px; }
dl { display: grid; grid-template-columns: 3.6em minmax(0, 1fr); gap: 4px 10px; font-size: 15px; }
dt { color: var(--muted); font-weight: 600; }
.where { margin-top: 10px; font-size: 12.5px; color: var(--muted); display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.where a { color: var(--accent); font-weight: 600; text-decoration: none; }
.keyline { font-size: 13px; color: var(--muted); line-height: 2; }
.basis { display: inline-block; font-size: 11.5px; padding: 1px 8px; border-radius: 999px; border: 1px solid var(--border); }
.basis.log { border-color: var(--n-done); color: var(--n-done); }
.basis.guess { border-color: var(--n-nxt); color: var(--n-nxt); }
.pit :deep(code) { font-family: var(--font-mono); font-size: 0.88em; background: var(--n-soft); padding: 1px 5px; border-radius: 5px; overflow-wrap: anywhere; }
</style>
