<template>
  <section id="projects" class="section">
    <div class="container">
      <p class="section-label">{{ $u('projLabel') }}</p>
      <h2 class="section-title">{{ $u('projTitle') }}</h2>
      <div class="grid">
        <a
          v-for="project in cards"
          :key="project.id"
          :href="project.href || `#/projects/${project.id}`"
          class="card"
        >
          <div class="thumb">
            <img v-if="project.image" :src="project.image" :alt="$t(project.title)" />
          </div>
          <div class="card-body">
            <div class="meta">{{ $t(project.role) }} · {{ $t(project.period) }}</div>
            <h3>{{ $t(project.title) }}</h3>
            <p>{{ $t(project.summary) }}</p>
            <ul class="tags">
              <li v-for="(t, i) in project.tech" :key="i">{{ t }}</li>
            </ul>
            <span class="more">{{ project.cta ? $t(project.cta) : $u('readCase') }}</span>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<script>
import { projects, projectLinks } from '../data/profile'

export default {
  name: 'ProjectsSection',
  data() {
    return { cards: [...projects, ...projectLinks] }
  }
}
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}

.card {
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
}

.card:hover {
  transform: translateY(-3px);
  border-color: color-mix(in srgb, var(--accent) 35%, var(--border));
  box-shadow: 0 12px 32px -12px rgb(0 0 0 / 0.15);
}

.thumb {
  aspect-ratio: 16 / 9;
  background: linear-gradient(135deg, var(--accent-soft), transparent 70%), var(--bg);
  border-bottom: 1px solid var(--border);
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 22px 24px 24px;
}

.meta {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--muted);
  margin-bottom: 8px;
}

.card-body h3 {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin-bottom: 6px;
}

.card-body p {
  font-size: 15px;
  color: var(--muted);
  margin-bottom: 16px;
}

.more {
  margin-top: auto;
  padding-top: 18px;
  font-size: 14px;
  font-weight: 500;
  color: var(--accent);
}
</style>
