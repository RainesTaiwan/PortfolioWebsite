<template>
  <div class="page container">
    <section class="goal">
      <div>
        <p class="eyebrow">Road to an Offer</p>
        <h1>{{ ui.goal }} <span>{{ t(j.goal) }}</span></h1>
        <p>{{ ui.lead(t(j.roles)) }}</p>
        <p class="rule">{{ t(j.rule) }}</p>
        <div class="links">
          <a class="nbtn" href="#/leetcode">{{ ui.leetcode }} →</a>
          <a class="nbtn" href="#/pitfalls">{{ ui.pitfalls }} →</a>
          <button class="nbtn" @click="jump(`d${j.current}`)">{{ ui.today(j.current) }} →</button>
        </div>
      </div>
      <div class="stat">
        <div class="big">{{ doneN }}<small>/{{ j.days.length }}</small></div>
        <div class="meter"><i :style="{ width: pct + '%' }"></i></div>
        <div class="small">{{ ui.progress(pct, j.deadline) }} · Updated until I get an offer</div>
      </div>
    </section>

    <nav class="wkbar" :aria-label="ui.weeks">
      <button v-for="w in 12" :key="w" :class="weekState(w)" @click="jump(`w${w}`)">W{{ w }}</button>
    </nav>

    <section v-for="w in 12" :id="`w${w}`" :key="w" class="wk">
      <header><h2>Week {{ w }}</h2><p>{{ t(j.weeks[w]) }}</p><span class="wp mono">{{ weekDone(w) }} / {{ daysOf(w).length }}</span></header>
      <ol>
        <li v-for="d in daysOf(w)" :id="`d${d.day}`" :key="d.day" :class="status(d.day)">
          <div class="dn"><b>D{{ d.day }}</b><span>{{ d.date.slice(5).replace('-', '/') }}</span><em>{{ ui.status[status(d.day)] }}</em></div>
          <div class="tr">
            <span class="k">{{ ui.a }}</span>{{ t(d.a) }}
            <span v-if="d.leetcode.some((n) => problems[n])" class="lc">
              <a v-for="n in d.leetcode.filter((n) => problems[n])" :key="n" :href="`#/leetcode/${n}`" class="chip">LeetCode {{ n }} →</a>
            </span>
          </div>
          <div class="tr"><span class="k">{{ ui.b }}</span>{{ t(d.b) }}</div>
        </li>
      </ol>
    </section>
    <div class="finish">D93 · {{ j.deadline }} → {{ t(j.goal) }}</div>
  </div>
</template>

<script>
import j from '../../../content/journey.json'
import { problems } from '../../leetcode'
import { i18n, t } from '../../utils/i18n'

const UI = {
  en: { goal: 'Goal:', lead: (r) => `An 84-day plan with one goal: an offer as an ${r}. Two tracks move forward every day — A: coding and algorithms (Python, LeetCode); B: the blueprint (GCP, a cloud AI project, system design, résumé, interviews).`, leetcode: 'LeetCode visual notes', pitfalls: 'Pitfalls I hit', today: (n) => `Jump to today (D${n})`, progress: (p, d) => `${p}% done · deadline ${d}`, weeks: 'Weeks', a: 'A · Coding', b: 'B · Blueprint', status: { done: 'Done', now: 'In progress', todo: 'Upcoming' } },
  zh: { goal: '目標：', lead: (r) => `84 天的學習地圖，目標只有一個：拿到 ${r}的 offer。每天兩條線同時前進——A 程式與演算法（Python、LeetCode）；B 藍圖（GCP、雲端 AI 專案、系統設計、履歷、面試）。`, leetcode: 'LeetCode 視覺化筆記', pitfalls: '踩過的坑', today: (n) => `跳到今天 D${n}`, progress: (p, d) => `已完成 ${p}% · 截止 ${d}`, weeks: '週次', a: 'A 程式', b: 'B 藍圖', status: { done: '完成', now: '進行中', todo: '未開始' } }
}

export default {
  name: 'JourneyPage',
  data() { return { i18n, j, problems } },
  computed: {
    ui() { return UI[this.i18n.lang] },
    doneN() { return j.days.filter((d) => d.day <= j.doneUntil).length },
    pct() { return Math.round((this.doneN * 100) / j.days.length) }
  },
  methods: {
    t,
    status(day) { return day <= j.doneUntil ? 'done' : day === j.current ? 'now' : 'todo' },
    daysOf(w) { return j.days.filter((d) => d.week === w) },
    weekDone(w) { return this.daysOf(w).filter((d) => this.status(d.day) === 'done').length },
    weekState(w) {
      const ds = this.daysOf(w)
      if (ds.every((d) => this.status(d.day) === 'done')) return 'on'
      if (ds.some((d) => this.status(d.day) === 'now')) return 'cur'
      return ''
    },
    jump(id) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  }
}
</script>

<style scoped>
.goal { background: #0f2a1a; color: #eafff1; border-radius: 20px; padding: clamp(22px, 4vw, 40px); display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 28px; align-items: center; }
@media (max-width: 760px) { .goal { grid-template-columns: minmax(0, 1fr); } }
.eyebrow { font-family: var(--font-mono); font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; color: #86efac; }
.goal h1 { color: #fff; font-size: clamp(34px, 5vw, 54px); margin: 6px 0 10px; }
.goal h1 span { color: #4ade80; }
.goal p { color: #c6efd5; max-width: 60ch; margin-bottom: 8px; }
.goal .rule { font-size: 14px; color: #a7d9b9; }
.links { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.links .nbtn { background: rgba(255, 255, 255, 0.1); color: #eafff1; border-color: rgba(255, 255, 255, 0.22); }
.big { font: 700 clamp(44px, 6vw, 68px)/1 var(--font-mono); color: #4ade80; }
.big small { font-size: 0.45em; }
.meter { background: rgba(255, 255, 255, 0.14); border-radius: 999px; height: 14px; overflow: hidden; margin: 12px 0 8px; }
.meter i { display: block; height: 100%; background: #4ade80; border-radius: 999px; }
.small { font-size: 14px; color: #a7d9b9; }
.wkbar { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 20px; position: sticky; top: 64px; z-index: 5; padding: 8px 0; background: var(--bg); }
.wkbar button { flex: 1 1 54px; min-height: 44px; border-radius: 10px; border: 1px solid var(--border); background: var(--surface); color: var(--text); font: 600 13px var(--font-mono); cursor: pointer; }
.wkbar button.on { background: var(--n-donebg); border-color: var(--n-done); }
.wkbar button.cur { background: var(--accent-soft); border-color: var(--accent); }
.wk { margin-top: 26px; scroll-margin-top: 130px; }
.wk header { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; }
.wk h2 { font-size: 22px; letter-spacing: -0.01em; }
.wk header p { color: var(--muted); }
.wp { margin-left: auto; font-size: 14px; color: var(--muted); }
.wk ol { list-style: none; margin-top: 10px; display: grid; gap: 8px; }
.wk li { display: grid; grid-template-columns: 7em minmax(0, 1fr) minmax(0, 1fr); gap: 6px 16px; background: var(--surface); border: 1px solid var(--border); border-left: 5px solid var(--border); border-radius: 12px; padding: 12px 16px; scroll-margin-top: 130px; }
@media (max-width: 760px) { .wk li { grid-template-columns: minmax(0, 1fr); } }
.wk li.done { border-left-color: var(--n-done); }
.wk li.now { border-left-color: var(--accent); background: var(--accent-soft); }
.dn { display: flex; flex-direction: column; }
.dn b { font: 700 18px var(--font-mono); }
.dn span { font-size: 13px; color: var(--muted); }
.dn em { font-style: normal; font-size: 12px; font-weight: 700; color: var(--muted); }
li.done .dn em { color: var(--n-done); }
li.now .dn em { color: var(--accent); }
.tr { font-size: 15px; }
.k { display: block; font-size: 12px; color: var(--muted); font-weight: 700; }
.lc { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
.lc .chip { color: var(--accent); background: var(--accent-soft); }
.finish { margin-top: 28px; text-align: center; padding: 24px; border-radius: 16px; background: var(--n-donebg); border: 2px dashed var(--n-done); font-size: 20px; font-weight: 700; }
</style>
