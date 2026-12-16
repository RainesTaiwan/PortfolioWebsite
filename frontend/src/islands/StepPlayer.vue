<template>
  <div class="player">
    <section class="panel">
      <div class="inrow">
        <span class="hint">{{ ui.examples }}</span>
        <button v-for="p in presets" :key="p" class="nbtn mono" :class="{ on: p === input }" :disabled="!mod" @click="load(p)">{{ p }}</button>
      </div>
      <div class="inrow">
        <input v-model="draft" class="ninput" :aria-label="t(inputLabel, lang)" :disabled="!mod" @keydown.enter="load(draft.trim())" />
        <button class="nbtn" :disabled="!mod" @click="load(draft.trim())">{{ ui.apply }}</button>
      </div>
      <p class="err" role="status">{{ error }}</p>
      <p v-if="!step" class="hint">{{ ui.loading }}</p>
      <template v-else>
        <div class="stepbar">
          <span class="phase">{{ t(step.phase, lang) }}</span>
          <span class="hint mono">{{ ui.step }} {{ idx + 1 }} / {{ steps.length }}</span>
        </div>
        <h3 class="stitle">{{ t(step.title, lang) }}</h3>
        <p class="sdesc">{{ t(step.desc, lang) }}</p>
        <pre v-if="step.formula" class="formula">{{ step.formula }}</pre>
        <!-- stage HTML is built by the step module; every user value in it is escaped -->
        <div class="stage" v-html="stageHtml"></div>
        <div class="legend">
          <span v-for="[cls, label] in mod.legend" :key="cls"><i :class="'cell ' + cls"></i>{{ t(label, lang) }}</span>
        </div>
        <input v-model.number="idx" type="range" class="slider" min="0" :max="steps.length - 1" :aria-label="ui.progress" @input="stop" />
        <div class="ctrl">
          <div class="grp"><button class="nbtn" @click="stop(); idx = 0">↺ {{ ui.reset }}</button><button class="nbtn" @click="toggle">{{ timer ? '⏸ ' + ui.pause : '▶ ' + ui.play }}</button><button class="nbtn" :class="{ on: loop }" :aria-pressed="loop" @click="toggleLoop">⟳ {{ ui.loop }}</button></div>
          <div class="grp"><button class="nbtn" :disabled="idx === 0" @click="go(-1)">← {{ ui.prev }}</button><button class="nbtn primary" :disabled="idx === steps.length - 1" @click="go(1)">{{ ui.next }} →</button></div>
        </div>
        <p class="hint">{{ ui.keys }}</p>
      </template>
    </section>
    <aside class="code">
      <div class="bar"><span>{{ file }}</span><span>{{ cx }}</span></div>
      <pre><span v-for="(line, i) in code" :key="i" class="ln" :class="lineClass(i + 1)"><span class="no">{{ i + 1 }}</span>{{ line }}
</span></pre>
    </aside>
  </div>
</template>

<script>
import { t } from '../utils/i18n'
import { loadSteps } from '../leetcode/loadSteps'

const UI = {
  en: { examples: 'Examples:', apply: 'Apply', step: 'Step', progress: 'Step progress', reset: 'Restart', play: 'Play', loop: 'Repeat', pause: 'Pause', prev: 'Prev', next: 'Next', keys: 'Tip: use the ← → keys to step.', loading: 'Loading the interactive walkthrough… (needs JavaScript)' },
  zh: { examples: '範例：', apply: '套用', step: '步驟', progress: '步驟進度', reset: '重來', play: '自動播放', loop: '重複播放', pause: '暫停', prev: '上一步', next: '下一步', keys: '也可以用鍵盤 ← → 切換步驟。', loading: '互動步驟載入中…（需要 JavaScript）' }
}

export default {
  name: 'StepPlayer',
  props: {
    num: { type: String, required: true },
    presets: { type: Array, required: true },
    code: { type: Array, required: true },
    file: { type: String, default: '' },
    cx: { type: String, default: '' },
    inputLabel: { type: Object, default: () => ({}) },
    lang: { type: String, default: 'en' }
  },
  data() {
    // mod (the step module) loads in the browser; server HTML shows the code and presets
    return { mod: null, input: '', draft: '', steps: [], idx: 0, timer: null, loop: false, hold: false, errorObj: null }
  },
  computed: {
    ui() { return UI[this.lang] || UI.en },
    step() { return this.steps[this.idx] },
    stageHtml() { return this.step ? this.mod.render(this.step, this.lang) : '' },
    error() { return this.errorObj ? t(this.errorObj, this.lang) : '' }
  },
  async mounted() {
    window.addEventListener('keydown', this.onKey)
    this.mod = await loadSteps(this.num)
    if (this.mod) this.load(this.presets[0])
  },
  unmounted() {
    this.stop()
    window.removeEventListener('keydown', this.onKey)
  },
  methods: {
    t,
    load(text) {
      const r = this.mod.parse(text)
      if (r.error) { this.errorObj = r.error; return }
      this.errorObj = null
      this.stop()
      this.input = text
      this.draft = text
      this.steps = this.mod.generate(r.value)
      this.idx = 0
    },
    go(d) { this.stop(); this.idx = Math.max(0, Math.min(this.steps.length - 1, this.idx + d)) },
    stop() { if (this.timer) { clearInterval(this.timer); this.timer = null } },
    toggle() {
      if (this.timer) { this.stop(); return }
      if (this.idx >= this.steps.length - 1) this.idx = 0
      this.timer = setInterval(() => this.tick(), 1400)
    },
    // Repeat: stay on the last step for one extra beat, then start over.
    tick() {
      if (this.idx < this.steps.length - 1) { this.idx++; return }
      if (!this.loop) { this.stop(); return }
      if (this.hold) { this.hold = false; this.idx = 0 } else this.hold = true
    },
    toggleLoop() {
      this.loop = !this.loop
      this.hold = false
      if (this.loop && !this.timer) this.toggle()
    },
    onKey(e) {
      if (!this.step) return
      if (e.target && e.target.tagName === 'INPUT' && e.target.type === 'text') return
      if (e.key === 'ArrowRight') this.go(1)
      else if (e.key === 'ArrowLeft') this.go(-1)
    },
    lineClass(n) {
      if (!this.step) return ''
      const lines = this.step.lines
      return n === lines[lines.length - 1] ? 'hot' : lines.includes(n) ? 'warm' : ''
    }
  }
}
</script>
<style scoped>
.player { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 16px; align-items: start; margin-top: 16px; }
@media (max-width: 900px) { .player { grid-template-columns: minmax(0, 1fr); } }
.inrow { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 10px; }
.inrow .nbtn.on, .grp .nbtn.on { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); }
.err { color: var(--n-bad); font-size: 14px; min-height: 1.3em; }
.stepbar { display: flex; justify-content: space-between; gap: 8px; align-items: center; flex-wrap: wrap; }
.phase { display: inline-block; padding: 2px 12px; border-radius: 999px; font-size: 13px; font-weight: 700; background: var(--accent-soft); color: var(--accent); }
.stitle { font-size: 19px; margin: 8px 0 4px; letter-spacing: -0.01em; }
.sdesc { color: var(--muted); }
.formula { margin-top: 10px; padding: 8px 12px; border-radius: 10px; background: var(--n-soft); font: 14px/1.6 var(--font-mono); overflow-x: auto; white-space: pre; }
.stage { margin-top: 16px; display: grid; gap: 12px; }
.legend { display: flex; flex-wrap: wrap; gap: 12px; font-size: 13px; color: var(--muted); margin-top: 12px; }
.legend i { display: inline-block; width: 14px; height: 14px !important; min-width: 0 !important; padding: 0; margin-right: 5px; vertical-align: -2px; border-radius: 4px; }
.slider { width: 100%; accent-color: var(--accent); margin-top: 14px; }
.ctrl { display: flex; flex-wrap: wrap; gap: 8px; justify-content: space-between; margin: 12px 0 8px; }
.grp { display: flex; flex-wrap: wrap; gap: 8px; }
.code { background: #0f172a; color: #cbd5e1; border-radius: var(--radius); overflow: hidden; border: 1px solid #1e293b; position: sticky; top: 76px; }
@media (max-width: 900px) { .code { position: static; } }
.bar { padding: 10px 14px; background: #1e293b; font-size: 13px; color: #94a3b8; display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
.code pre { margin: 0; padding: 10px 6px; font: 13px/1.75 var(--font-mono); overflow-x: auto; }
.ln { display: block; padding: 0 10px; border-left: 3px solid transparent; white-space: pre; }
.no { display: inline-block; width: 2em; color: #475569; user-select: none; }
.ln.hot { background: rgba(99, 102, 241, 0.32); border-left-color: #a5b4fc; color: #fff; }
.ln.warm { background: rgba(148, 163, 184, 0.12); color: #e2e8f0; }
</style>
