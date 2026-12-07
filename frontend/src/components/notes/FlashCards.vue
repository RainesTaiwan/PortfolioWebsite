<template>
  <section class="panel fc" lang="en">
    <h2>Flashcards</h2>
    <p class="hint">Concept first, then one card per code blank, then the full solution. Click the card or press Flip.</p>
    <div class="top"><span class="kind">{{ card.kind }}</span><span class="hint mono">{{ i + 1 }} / {{ cards.length }}</span></div>
    <div class="card" :class="{ back: flipped }" tabindex="0" role="button" aria-live="polite" @click="flipped = !flipped" @keydown.enter="flipped = !flipped">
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
import { esc } from '../../utils/md'

const RE = /\[\[c(\d+)::(.*?)(?:::(.*?))?\]\]/g

export default {
  name: 'FlashCards',
  props: { num: { type: String, required: true }, title: { type: String, required: true }, fc: { type: Object, required: true } },
  data() { return { i: 0, flipped: false } },
  computed: {
    cards() {
      const fc = this.fc
      const blanks = [...fc.cloze.matchAll(RE)]
      const codeWith = (active, reveal) => {
        let out = ''
        let last = 0
        blanks.forEach((m, k) => {
          out += esc(fc.cloze.slice(last, m.index))
          const ans = m[2]
          const hint = m[3] || '?'
          if (k === active) out += reveal ? `<mark class="ans">${esc(ans)}</mark>` : `<mark class="blank">[ ${esc(hint)} ]</mark>`
          else out += esc(ans)
          last = m.index + m[0].length
        })
        return `<pre class="fcode">${out}${esc(fc.cloze.slice(last))}</pre>`
      }
      const concept = `<div class="concept"><b>Data structure:</b> ${esc(fc.ds)}<br><b>Core idea:</b> ${esc(fc.idea)}<pre class="diagram">${esc(fc.diagram)}</pre></div>`
      const head = `<div class="q">LeetCode ${esc(this.num)}. ${esc(this.title)}</div>`
      return [
        { kind: 'Concept', front: head + '<p><b>Which data structure does this problem use, and why does the approach work?</b></p>', back: concept },
        ...blanks.map((b, k) => ({ kind: `Code ${k + 1}/${blanks.length}`, front: head + concept + '<p><b>Fill in the blank:</b></p>' + codeWith(k, false), back: codeWith(k, true) })),
        { kind: 'Full solution', front: head + '<p><b>Write the complete solution from memory, then flip to check.</b></p>', back: concept + `<pre class="fcode">${esc(fc.cloze.replace(RE, '$2'))}</pre>` }
      ]
    },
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
.card :deep(.q) { font-weight: 700; margin-bottom: 6px; }
.card :deep(p) { margin: 8px 0; }
.card :deep(.concept) { background: var(--n-nxtbg); border-left: 4px solid var(--n-nxt); border-radius: 8px; padding: 10px 12px; margin: 8px 0; }
.card :deep(.diagram), .card :deep(.fcode) { margin: 8px 0 0; padding: 10px 12px; border-radius: 8px; font: 13px/1.55 var(--font-mono); overflow-x: auto; white-space: pre; }
.card :deep(.diagram) { border: 1px dashed var(--n-nxt); }
.card :deep(.fcode) { background: var(--surface); border: 1px solid var(--border); }
.card :deep(.blank) { background: var(--accent-soft); color: var(--accent); font-weight: 700; border-radius: 4px; padding: 0 3px; }
.card :deep(.ans) { background: var(--n-donebg); color: var(--text); font-weight: 700; border-radius: 4px; padding: 0 3px; outline: 2px solid var(--n-done); }
.ctrl { display: flex; justify-content: space-between; gap: 8px; margin-top: 12px; }
</style>
