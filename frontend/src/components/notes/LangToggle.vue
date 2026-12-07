<template>
  <div class="lang" role="group" aria-label="Language">
    <button :class="{ on: i18n.lang === 'en' }" :aria-pressed="i18n.lang === 'en'" @click="setLang('en')">EN</button>
    <button :class="{ on: i18n.lang === 'zh' }" :aria-pressed="i18n.lang === 'zh'" @click="setLang('zh')">中</button>
  </div>
</template>

<script>
import { i18n, setLang } from '../../utils/i18n'

export default {
  name: 'LangToggle',
  data() { return { i18n } },
  methods: { setLang }
}
</script>

<style scoped>
.lang { display: inline-flex; border: 1px solid var(--border); border-radius: 999px; overflow: hidden; }
.lang button { font: 600 13px var(--font-sans); min-height: 32px; min-width: 40px; padding: 0 10px; border: 0; background: transparent; color: var(--muted); cursor: pointer; }
.lang button.on { background: var(--accent); color: #fff; }
.lang button:focus-visible { outline: 3px solid var(--accent); outline-offset: -3px; }
</style>
