<template>
  <header class="header no-print" :class="{ scrolled }">
    <div class="container header-inner">
      <a href="#top" class="brand">{{ profile.name }}</a>
      <nav class="nav">
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#skills" class="hide-sm">Skills</a>
        <a href="#contact">Contact</a>
        <a v-if="profile.resumeUrl" :href="profile.resumeUrl" class="btn btn-ghost btn-sm hide-sm" download>
          Résumé
        </a>
      </nav>
    </div>
  </header>
</template>

<script>
import { profile } from '../data/profile'

export default {
  name: 'SiteHeader',
  data() {
    return { profile, scrolled: false }
  },
  mounted() {
    this.onScroll()
    window.addEventListener('scroll', this.onScroll, { passive: true })
  },
  unmounted() {
    window.removeEventListener('scroll', this.onScroll)
  },
  methods: {
    onScroll() {
      this.scrolled = window.scrollY > 8
    }
  }
}
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: color-mix(in srgb, var(--bg) 80%, transparent);
  backdrop-filter: saturate(180%) blur(12px);
  -webkit-backdrop-filter: saturate(180%) blur(12px);
  border-bottom: 1px solid transparent;
  transition: border-color 0.2s;
}

.header.scrolled {
  border-bottom-color: var(--border);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.brand {
  font-weight: 700;
  letter-spacing: -0.01em;
}

.nav {
  display: flex;
  align-items: center;
  gap: 24px;
  font-size: 14px;
  color: var(--muted);
}

.nav > a:not(.btn) {
  transition: color 0.15s;
}

.nav > a:not(.btn):hover {
  color: var(--text);
}

@media (max-width: 560px) {
  .nav {
    gap: 16px;
  }
  .hide-sm {
    display: none;
  }
}
</style>
