<template>
  <div class="page container">
    <p class="crumbs"><a href="#/journey">← {{ ui.journey }}</a></p>
    <h1>{{ ui.title }}</h1>
    <p class="lead-text">{{ ui.lead }}</p>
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
          <div class="where">{{ where(p.where) }}</div>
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
  en: { journey: 'Road to an Offer', title: 'Pitfalls I hit', lead: 'Real mistakes from studying: what I saw, the actual cause, and the fix. Anything marked "not verified" or "assumption" was not confirmed at the time.', symptom: 'Saw', cause: 'Cause', fix: 'Fix' },
  zh: { journey: 'Road to an Offer 學習地圖', title: '踩過的坑', lead: '學習過程中實際遇到的錯誤：看到什麼現象、真正的原因、怎麼修。標註「推測」或「未查證」的地方，是當時沒有確認原因的部分。', symptom: '現象', cause: '原因', fix: '修法' }
}
const WHERE = { 練習骨架檔: 'Practice skeleton files' }

export default {
  name: 'PitfallsPage',
  data() { return { i18n, data } },
  computed: { ui() { return UI[this.i18n.lang] } },
  methods: {
    t,
    byCat(key) { return data.items.filter((p) => p.category === key) },
    inline(s) { return mdInline(s) },
    where(w) { return this.i18n.lang === 'en' && WHERE[w] ? WHERE[w] : w }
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
.where { margin-top: 10px; font-size: 12px; color: var(--muted); }
.pit :deep(code) { font-family: var(--font-mono); font-size: 0.88em; background: var(--n-soft); padding: 1px 5px; border-radius: 5px; overflow-wrap: anywhere; }
</style>
