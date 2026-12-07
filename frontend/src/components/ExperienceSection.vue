<template>
  <section id="experience" class="section">
    <div class="container">
      <p class="section-label">{{ $u('expLabel') }}</p>
      <h2 class="section-title">{{ $u('expTitle') }}</h2>
      <ol class="timeline">
        <li v-for="(job, i) in experience" :key="i" class="item">
          <div class="period">{{ $t(job.period) }}</div>
          <div class="content">
            <h3>{{ $t(job.role) }} <span class="at">· {{ $t(job.company) }}</span></h3>
            <ul class="highlights">
              <li v-for="(h, j) in job.highlights" :key="j">{{ $t(h) }}</li>
            </ul>
            <ul class="tags">
              <li v-for="(t, k) in job.tech" :key="k">{{ t }}</li>
            </ul>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<script>
import { experience } from '../data/profile'

export default {
  name: 'ExperienceSection',
  data() {
    return { experience }
  }
}
</script>

<style scoped>
.timeline {
  list-style: none;
  position: relative;
}

.item {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 32px;
  padding-bottom: 40px;
}

.item:last-child {
  padding-bottom: 0;
}

.period {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--muted);
  padding-top: 3px;
}

.content {
  position: relative;
  padding-left: 28px;
  border-left: 1px solid var(--border);
}

.content::before {
  content: '';
  position: absolute;
  left: -5px;
  top: 8px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 4px var(--bg);
}

.content h3 {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin-bottom: 10px;
}

.at {
  color: var(--muted);
  font-weight: 500;
}

.highlights {
  padding-left: 18px;
  color: var(--muted);
  margin-bottom: 16px;
}

.highlights li {
  margin-bottom: 4px;
}

@media (max-width: 640px) {
  .item {
    grid-template-columns: 1fr;
    gap: 6px;
  }
}
</style>
