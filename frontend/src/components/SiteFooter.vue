<template>
  <footer class="footer">
    <div class="container footer-inner">
      <span>© {{ year }} {{ name }}</span>
      <a href="#top" @click.prevent="toTop">{{ $u('backToTop') }}</a>
    </div>
  </footer>
</template>

<script>
import { profile } from '../data/profile'

export default {
  name: 'SiteFooter',
  data() {
    return { year: new Date().getFullYear(), name: profile.name }
  },
  methods: {
    toTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
}
</script>

<style scoped>
.footer {
  border-top: 1px solid var(--border);
  padding: 28px 0;
  font-size: 13px;
  color: var(--muted);
}

.footer-inner {
  display: flex;
  justify-content: space-between;
  gap: 16px;
}

.footer a:hover {
  color: var(--text);
}
</style>
