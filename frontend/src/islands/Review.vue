<template>
  <div class="review">
    <div class="decks" role="group" :aria-label="ui.deck">
      <button v-for="d in deckList" :key="d.id" class="nbtn" :class="{ on: deck === d.id }" :aria-pressed="deck === d.id" @click="pick(d.id)">
        {{ d.label }} <span class="n">{{ d.count }}</span>
      </button>
    </div>

    <div class="stats mono">
      <span><b class="due">{{ dueCount }}</b> {{ ui.due }}</span>
      <span><b class="new">{{ newCount }}</b> {{ ui.new }}</span>
      <span><b>{{ learnedCount }}</b> / {{ inDeck.length }} {{ ui.learned }}</span>
    </div>

    <p v-if="loading" class="hint">{{ lang === 'zh' ? '載入卡片中…' : 'Loading cards…' }}</p>
    <p v-else-if="failed" class="hint">{{ lang === 'zh' ? '卡片載入失敗，請重新整理。' : 'Could not load the cards — please reload.' }}</p>
    <template v-else-if="card">
      <div class="top"><span class="kind">{{ card.deckLabel }} · {{ card.kind }}</span><span class="hint">{{ card.isNew ? ui.newCard : ui.reviewCard }}</span></div>
      <div class="card fcard" :class="{ back: flipped }" tabindex="0" role="button" aria-live="polite" @click="onCard" @keydown.enter.prevent="flip">
        <div class="side">{{ flipped ? 'Answer' : 'Question' }}</div>
        <!-- built from this repo's content; every value is escaped (src/utils/cards.js) -->
        <div v-html="card.front"></div>
        <template v-if="flipped"><hr /><div v-html="card.back"></div></template>
      </div>
      <div v-if="!flipped" class="ctrl"><button class="nbtn primary wide" @click="flip">{{ ui.show }} <kbd>Space</kbd></button></div>
      <div v-else class="ctrl rate">
        <button v-for="(r, k) in RATINGS" :key="r" class="nbtn" :class="r" @click="rate(r)">
          <b>{{ ui.rate[r] }}</b><small>{{ nextLabel(r) }}</small><kbd>{{ k + 1 }}</kbd>
        </button>
      </div>
    </template>
    <div v-else class="done panel">
      <p class="big">🎉 {{ ui.allDone }}</p>
      <p v-if="nextDue" class="hint">{{ ui.nextDue(fmt(nextDue - now)) }}</p>
    </div>

    <p class="hint foot">
      {{ ui.storage }}
      <button class="link" @click="reset">{{ confirmReset ? ui.resetConfirm : ui.reset }}</button>
    </p>
  </div>
</template>

<script>
import { problemCards, pitfallCard, qaCard } from '../utils/cards'

// Simplified SM-2 spaced repetition. Intervals are in days; progress lives in this browser only.
const KEY = 'flashcards-v1'
const DAY = 86400000
const RATINGS = ['again', 'hard', 'good', 'easy']

function schedule(s, r) {
  const prev = s || { ivl: 0, ease: 2.5, reps: 0 }
  let { ivl, ease } = prev
  if (r === 'again') { ivl = 1 / 1440; ease = Math.max(1.3, ease - 0.2) }
  else if (r === 'hard') { ivl = Math.max(1 / 1440 * 10, ivl * 1.2); ease = Math.max(1.3, ease - 0.15) }
  else if (r === 'good') { ivl = ivl >= 1 ? ivl * ease : 1 }
  else { ivl = ivl >= 1 ? ivl * ease * 1.3 : 4; ease += 0.15 }
  return { ivl, ease, reps: prev.reps + 1 }
}

const UI = {
  en: { deck: 'Deck', all: 'All cards', pitfalls: 'Pitfalls', due: 'due', new: 'new', learned: 'learned', newCard: 'New card', reviewCard: 'Review', show: 'Show answer', rate: { again: 'Again', hard: 'Hard', good: 'Good', easy: 'Easy' }, allDone: 'Nothing left to review in this deck right now.', nextDue: (t) => `Next card is due in ${t}.`, storage: 'Progress is saved in this browser only (no account).', reset: 'Reset progress', resetConfirm: 'Click again to erase all progress' },
  zh: { deck: '牌組', all: '全部', pitfalls: '踩過的坑', due: '待複習', new: '新卡', learned: '已學', newCard: '新卡片', reviewCard: '複習', show: '顯示答案', rate: { again: '重來', hard: '困難', good: '良好', easy: '簡單' }, allDone: '這個牌組目前沒有要複習的卡片了。', nextDue: (t) => `下一張要在 ${t} 後複習。`, storage: '進度只存在這個瀏覽器裡（不用登入）。', reset: '重設進度', resetConfirm: '再按一次就會清除全部進度' }
}

export default {
  name: 'Review',
  props: {
    collection: { type: String, default: 'leetcode' },
    prebuilt: { type: Array, default: () => [] }, // cards already built (and wiki-linked) at build time
    src: { type: String, default: '' }, // or: URL of a JSON file with those cards (keeps the page small)
    problems: { type: Array, default: () => [] }, // [{ num, title, group, fc }]
    groups: { type: Array, default: () => [] }, // [{ id, label }] — deck order
    qa: { type: Array, default: () => [] }, // [{ id, group, q, a, title }]
    pitfalls: { type: Array, default: () => [] },
    lang: { type: String, default: 'en' }
  },
  data() {
    return { RATINGS, deck: 'all', store: {}, flipped: false, now: 0, confirmReset: false, fetched: [], loading: !!this.src, failed: false }
  },
  computed: {
    ui() { return UI[this.lang] || UI.en },
    allCards() {
      const label = Object.fromEntries(this.groups.map((g) => [g.id, g.label]))
      const built = this.src ? this.fetched : this.prebuilt
      if (built.length) return built.map((c) => ({ ...c, deckLabel: c.deck === 'pitfalls' ? this.ui.pitfalls : label[c.deck] || c.deck }))
      const lc = this.problems.flatMap((p) => problemCards(p.num, p.title, p.fc).map((c) => ({ ...c, deck: p.group, deckLabel: label[p.group] || p.group })))
      const qa = this.qa.map((c) => ({ ...qaCard(c), deck: c.group, deckLabel: label[c.group] || c.group }))
      const pit = this.pitfalls.map((p) => ({ ...pitfallCard(p), deck: 'pitfalls', deckLabel: this.ui.pitfalls }))
      return [...lc, ...qa, ...pit]
    },
    deckList() {
      const n = (id) => this.allCards.filter((c) => c.deck === id).length
      return [{ id: 'all', label: this.ui.all, count: this.allCards.length }, ...this.groups.map((g) => ({ id: g.id, label: g.label, count: n(g.id) })), { id: 'pitfalls', label: this.ui.pitfalls, count: n('pitfalls') }].filter((d) => d.count)
    },
    inDeck() { return this.deck === 'all' ? this.allCards : this.allCards.filter((c) => c.deck === this.deck) },
    dueCards() { return this.inDeck.filter((c) => this.store[c.id] && this.store[c.id].due <= this.now).sort((a, b) => this.store[a.id].due - this.store[b.id].due) },
    newCards() { return this.inDeck.filter((c) => !this.store[c.id]) },
    dueCount() { return this.dueCards.length },
    newCount() { return this.newCards.length },
    learnedCount() { return this.inDeck.filter((c) => this.store[c.id]).length },
    // Reviews first, then new cards in content order (concept → code blanks → full solution)
    card() {
      const c = this.dueCards[0] || this.newCards[0]
      return c ? { ...c, isNew: !this.store[c.id] } : null
    },
    nextDue() {
      const ds = this.inDeck.map((c) => this.store[c.id]?.due).filter((d) => d && d > this.now)
      return ds.length ? Math.min(...ds) : 0
    }
  },
  async mounted() {
    try { this.store = JSON.parse(localStorage.getItem(KEY) || '{}') } catch (e) { this.store = {} }
    if (this.src) {
      try { const r = await fetch(this.src); if (!r.ok) throw new Error(String(r.status)); this.fetched = await r.json() } catch (e) { this.failed = true }
      this.loading = false
    }
    try { const d = localStorage.getItem(KEY + ':deck:' + this.collection); if (d && this.deckList.some((x) => x.id === d)) this.deck = d } catch (e) { /* storage unavailable */ }
    this.now = Date.now()
    // re-check what is due (cards rated Again come back after a minute)
    this.timer = setInterval(() => { this.now = Date.now() }, 30000)
    window.addEventListener('keydown', this.onKey)
  },
  unmounted() {
    clearInterval(this.timer)
    window.removeEventListener('keydown', this.onKey)
  },
  methods: {
    onCard(e) { if (!e.target.closest('a')) this.flip() },
    pick(id) {
      this.deck = id
      this.flipped = false
      try { localStorage.setItem(KEY + ':deck:' + this.collection, id) } catch (e) { /* storage unavailable */ }
    },
    flip() { this.flipped = !this.flipped },
    rate(r) {
      if (!this.card) return
      const s = schedule(this.store[this.card.id], r)
      this.now = Date.now()
      this.store = { ...this.store, [this.card.id]: { ...s, due: this.now + s.ivl * DAY } }
      try { localStorage.setItem(KEY, JSON.stringify(this.store)) } catch (e) { /* storage unavailable */ }
      this.flipped = false
      this.confirmReset = false
    },
    nextLabel(r) { return this.fmt(schedule(this.store[this.card.id], r).ivl * DAY) },
    fmt(ms) {
      const m = Math.round(ms / 60000)
      if (m < 60) return `${Math.max(1, m)} min`
      const h = Math.round(m / 60)
      if (h < 24) return `${h} h`
      const d = Math.round(h / 24)
      return d < 30 ? `${d} d` : `${Math.round(d / 30)} mo`
    },
    reset() {
      if (!this.confirmReset) { this.confirmReset = true; return }
      this.store = {}
      this.confirmReset = false
      try { localStorage.removeItem(KEY) } catch (e) { /* storage unavailable */ }
    },
    onKey(e) {
      if (!this.card || (e.target && /INPUT|TEXTAREA/.test(e.target.tagName))) return
      if (e.key === ' ' && e.target === document.body) { e.preventDefault(); this.flip() }
      else if (this.flipped && ['1', '2', '3', '4'].includes(e.key)) this.rate(RATINGS[Number(e.key) - 1])
    }
  }
}
</script>

<style scoped>
.decks { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
.decks .nbtn.on { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); }
.decks .n { font: 12px var(--font-mono); color: var(--muted); margin-left: 4px; }
.stats { display: flex; flex-wrap: wrap; gap: 18px; margin: 16px 0 8px; font-size: 14px; color: var(--muted); }
.stats b { color: var(--text); }
.stats .due { color: var(--n-pop); }
.stats .new { color: var(--accent); }
.top { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
.kind { display: inline-block; padding: 2px 12px; border-radius: 999px; font-size: 13px; font-weight: 700; background: var(--accent-soft); color: var(--accent); }
.card { margin-top: 10px; min-height: 220px; padding: 16px 18px; border-radius: 12px; border: 2px solid var(--border); background: var(--surface); cursor: pointer; }
.card.back { border-color: var(--n-done); }
.card:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.card hr { border: 0; border-top: 1px dashed var(--border); margin: 14px 0; }
.side { font-size: 12px; color: var(--muted); margin-bottom: 6px; }
.ctrl { display: flex; gap: 8px; margin-top: 12px; }
.wide { flex: 1; min-height: 48px; }
.rate .nbtn { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 2px; min-height: 60px; }
.rate small { font-size: 12px; color: var(--muted); }
.rate .again b { color: var(--n-bad); }
.rate .hard b { color: var(--n-pop); }
.rate .good b { color: var(--n-done); }
.rate .easy b { color: var(--accent); }
kbd { font: 11px var(--font-mono); color: var(--muted); border: 1px solid var(--border); border-radius: 4px; padding: 0 4px; }
.done { text-align: center; margin-top: 16px; }
.done .big { font-size: 20px; font-weight: 600; }
.foot { margin-top: 18px; }
.link { background: none; border: 0; padding: 0; color: var(--accent); cursor: pointer; font: inherit; text-decoration: underline; }
@media (max-width: 560px) { .rate { flex-wrap: wrap; } .rate .nbtn { flex: 1 1 calc(50% - 8px); } }
</style>
