<template>
  <section class="panel fc" lang="en">
    <h2>Flashcards</h2>
    <p class="hint">Concept first, then one card per code blank, then the full solution. Click the card or press Flip.</p>
    <div class="top"><span class="kind">{{ card.kind }}</span><span class="hint mono">{{ i + 1 }} / {{ cards.length }}</span></div>
    <div class="card fcard" :class="{ back: flipped }" tabindex="0" role="button" aria-live="polite" @click="(e) => { if (!e.target.closest('a')) flipped = !flipped }" @keydown.enter="flipped = !flipped">
      <div class="side">{{ flipped ? 'Answer' : 'Question' }}</div>
      <!-- built from this repo's content; answers and code are escaped -->
      <div v-html="flipped ? card.back : card.front"></div>
    </div>
    <div class="ctrl">
      <button class="nbtn" :disabled="i === 0" @click="move(-1)">← Prev</button>
      <button class="nbtn primary" @click="flipped = !flipped">{{ flipped ? 'Show question' : 'Flip' }}</button>
      <button class="nbtn" :disabled="i === cards.length - 1" @click="move(1)">Next →</button>
    </div>
  </section>
</template>

<script>
import { problemCards } from '../utils/cards'

export default {
  name: 'FlashCards',
  props: { num: { type: String, required: true }, title: { type: String, required: true }, fc: { type: Object, required: true }, prebuilt: { type: Array, default: () => [] } },
  data() { return { i: 0, flipped: false } },
  computed: {
    cards() { return this.prebuilt.length ? this.prebuilt : problemCards(this.num, this.title, this.fc) },
    card() { return this.cards[this.i] }
  },
  watch: { num() { this.i = 0; this.flipped = false } },
  methods: { move(d) { this.i += d; this.flipped = false } }
}
</script>

<style scoped>
.fc { margin-top: 16px; }
.top { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; }
.kind { display: inline-block; padding: 2px 12px; border-radius: 999px; font-size: 13px; font-weight: 700; background: var(--accent-soft); color: var(--accent); }
.card { margin-top: 10px; min-height: 180px; padding: 16px 18px; border-radius: 12px; border: 2px solid var(--border); background: var(--bg); cursor: pointer; }
.card.back { border-color: var(--n-done); }
.card:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.side { font-size: 12px; color: var(--muted); margin-bottom: 6px; }
.ctrl { display: flex; justify-content: space-between; gap: 8px; margin-top: 12px; }
</style>
