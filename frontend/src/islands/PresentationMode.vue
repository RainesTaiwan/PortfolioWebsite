<template>
  <div class="deck" @click="onClick">
    <div class="toolbar" @click.stop>
      <a :href="exitHref" class="tool">{{ u('exit') }}</a>
      <span class="count">{{ index + 1 }} / {{ slides.length }}</span>
      <button class="tool" type="button" @click="toggleFullscreen">{{ u('fullscreen') }}</button>
    </div>

    <div v-if="slide" :key="index" class="slide">
      <p class="eyebrow">{{ tt(slide.eyebrow) }}</p>
      <h1>{{ tt(slide.title) }}</h1>
      <div class="slide-body" :class="{ split: slide.image }">
        <div>
          <p v-if="slide.body" class="body">{{ tt(slide.body) }}</p>
          <ul v-if="slide.list" class="list">
            <li v-for="(item, i) in slide.list" :key="i">{{ tt(item) }}</li>
          </ul>
          <ul v-if="slide.tags" class="tags">
            <li v-for="(t, i) in slide.tags" :key="i">{{ t }}</li>
          </ul>
        </div>
        <img v-if="slide.image" :src="slide.image" alt="" class="image" />
      </div>
    </div>
    <p v-else class="empty">{{ u('nothing') }}</p>

    <div class="progress"><span :style="{ width: progress }"></span></div>
    <p class="hint">{{ u('deckHint') }}</p>
  </div>
</template>

<script>
import { buildDeck } from '../data/slides'
import { t, href } from '../utils/i18n'
import { UI } from '../utils/ui'

export default {
  name: 'PresentationMode',
  props: {
    projectId: { type: String, default: '' },
    lang: { type: String, default: 'en' }
  },
  data() {
    return { index: 0 }
  },
  computed: {
    slides() {
      return buildDeck(this.projectId)
    },
    slide() {
      return this.slides[this.index]
    },
    progress() {
      return `${((this.index + 1) / Math.max(this.slides.length, 1)) * 100}%`
    },
    exitHref() {
      return href(this.projectId ? `/projects/${this.projectId}` : '/', this.lang)
    }
  },
  watch: {
    projectId() {
      this.index = 0
    }
  },
  mounted() {
    window.addEventListener('keydown', this.onKey)
    document.body.style.overflow = 'hidden'
  },
  unmounted() {
    window.removeEventListener('keydown', this.onKey)
    document.body.style.overflow = ''
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
  },
  methods: {
    tt(x) {
      return t(x, this.lang)
    },
    u(key) {
      return t(UI[key], this.lang)
    },
    go(step) {
      this.index = Math.min(Math.max(this.index + step, 0), this.slides.length - 1)
    },
    onKey(e) {
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) {
        e.preventDefault()
        this.go(1)
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) {
        e.preventDefault()
        this.go(-1)
      } else if (e.key === 'Home') {
        this.index = 0
      } else if (e.key === 'End') {
        this.index = this.slides.length - 1
      } else if (e.key === 'Escape' && !document.fullscreenElement) {
        window.location.href = this.exitHref
      }
    },
    onClick(e) {
      this.go(e.clientX < window.innerWidth / 3 ? -1 : 1)
    },
    toggleFullscreen() {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {})
      } else {
        document.documentElement.requestFullscreen?.().catch(() => {})
      }
    }
  }
}
</script>

<style scoped>
.deck {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: var(--bg);
  padding: 72px clamp(24px, 8vw, 120px);
  user-select: none;
  cursor: pointer;
}

.toolbar {
  position: absolute;
  top: 16px;
  left: 16px;
  right: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: default;
}

.tool {
  font: inherit;
  font-size: 13px;
  color: var(--muted);
  background: none;
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 6px 14px;
  cursor: pointer;
}

.tool:hover {
  color: var(--text);
  border-color: var(--muted);
}

.count {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--muted);
}

.slide {
  max-width: 1100px;
  width: 100%;
  margin: 0 auto;
  animation: in 0.25s ease-out;
}

@keyframes in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}

.eyebrow {
  font-family: var(--font-mono);
  font-size: clamp(13px, 1.4vw, 16px);
  color: var(--accent);
  margin-bottom: 16px;
}

h1 {
  font-size: clamp(32px, 5.5vw, 64px);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.08;
  margin-bottom: 32px;
}

.slide-body.split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
}

.body {
  font-size: clamp(18px, 2.2vw, 26px);
  color: var(--muted);
  max-width: 900px;
  line-height: 1.5;
}

.list {
  padding-left: 1.2em;
  font-size: clamp(18px, 2.2vw, 26px);
  color: var(--muted);
  line-height: 1.5;
}

.list li {
  margin-bottom: 12px;
}

.list li::marker {
  color: var(--accent);
}

.tags {
  margin-top: 28px;
}

.image {
  width: 100%;
  max-height: 60vh;
  object-fit: contain;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
}

.empty {
  text-align: center;
  color: var(--muted);
}

.progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  background: var(--border);
}

.progress span {
  display: block;
  height: 100%;
  background: var(--accent);
  transition: width 0.25s;
}

.hint {
  position: absolute;
  bottom: 16px;
  left: 0;
  right: 0;
  text-align: center;
  font-size: 12px;
  color: var(--muted);
}

@media (max-width: 720px) {
  .slide-body.split {
    grid-template-columns: 1fr;
  }
  .hint {
    display: none;
  }
}
</style>
