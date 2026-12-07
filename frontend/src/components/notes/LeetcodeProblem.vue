<template>
  <div class="page container">
    <p class="crumbs"><a href="#/leetcode">← {{ ui.back }}</a> · {{ problem.difficulty }}</p>
    <h1>{{ problem.num }}. {{ problem.title }}</h1>
    <div class="tags"><span v-for="tg in problem.tags" :key="tg" class="chip">{{ tg }}</span></div>
    <p class="lead-text">{{ t(problem.lead) }}</p>

    <section class="panel mdx prob" lang="en">
      <h2>Problem</h2>
      <p class="hint">Restated in my own words — see the <a :href="`https://leetcode.com/problems/${problem.slug}/`" rel="noopener" target="_blank">original problem on LeetCode</a> for the official text.</p>
      <div v-html="problemHtml"></div>
    </section>

    <StepPlayer v-if="problem.steps" :problem="problem" />

    <FlashCards :num="problem.num" :title="problem.title" :fc="problem.flashcards" />

    <section class="panel mdx notes">
      <h2>{{ ui.notes }}</h2>
      <div v-html="notesHtml"></div>
    </section>
    <p class="hint foot"><a href="#/pitfalls">{{ ui.pitfalls }}</a> · {{ ui.foot }}</p>
  </div>
</template>

<script>
import StepPlayer from './StepPlayer.vue'
import FlashCards from './FlashCards.vue'
import { i18n, t } from '../../utils/i18n'
import { md } from '../../utils/md'

const UI = {
  en: { back: 'LeetCode Visual Notes', notes: 'Key points', pitfalls: 'Pitfalls I hit', foot: 'Problem text is my own restatement; every step and value is computed live from the code.' },
  zh: { back: 'LeetCode 視覺化筆記', notes: '重點整理', pitfalls: '踩過的坑', foot: '題目敘述為自行改寫；每一步的數值都由程式邏輯即時計算。' }
}

export default {
  name: 'LeetcodeProblem',
  components: { StepPlayer, FlashCards },
  props: { problem: { type: Object, required: true } },
  data() { return { i18n } },
  computed: {
    ui() { return UI[this.i18n.lang] },
    problemHtml() { return md(this.problem.problem) },
    notesHtml() { return md(t(this.problem.notes)) }
  },
  methods: { t }
}
</script>

<style scoped>
.tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
.prob, .notes { margin-top: 20px; }
.prob a, .foot a { color: var(--accent); }
.foot { margin-top: 20px; }
</style>
