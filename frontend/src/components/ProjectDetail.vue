<template>
  <article class="detail">
    <div class="container narrow">
      <div class="topbar no-print">
        <a href="#projects" class="back">{{ $u('allProjects') }}</a>
        <a :href="`#/present/${project.id}`" class="btn btn-ghost btn-sm">{{ $u('present') }}</a>
      </div>

      <header class="intro">
        <p class="section-label">{{ $u('caseStudy') }}</p>
        <h1>{{ $t(project.title) }}</h1>
        <p class="summary">{{ $t(project.summary) }}</p>
        <dl class="facts">
          <div><dt>{{ $u('role') }}</dt><dd>{{ $t(project.role) }}</dd></div>
          <div><dt>{{ $u('period') }}</dt><dd>{{ $t(project.period) }}</dd></div>
          <div>
            <dt>{{ $u('stack') }}</dt>
            <dd>
              <ul class="tags"><li v-for="(t, i) in project.tech" :key="i">{{ t }}</li></ul>
            </dd>
          </div>
        </dl>
        <div v-if="project.links.demo || project.links.repo" class="links no-print">
          <a v-if="project.links.demo" :href="project.links.demo" target="_blank" rel="noopener" class="btn btn-primary btn-sm">{{ $u('liveDemo') }}</a>
          <a v-if="project.links.repo" :href="project.links.repo" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">{{ $u('sourceCode') }}</a>
        </div>
      </header>

      <figure v-if="project.image" class="figure">
        <img :src="project.image" :alt="`${$t(project.title)} architecture`" />
      </figure>

      <section class="block">
        <h2>{{ $u('problem') }}</h2>
        <p>{{ $t(project.problem) }}</p>
      </section>

      <section class="block">
        <h2>{{ $u('approach') }}</h2>
        <p>{{ $t(project.approach) }}</p>
      </section>

      <section class="block">
        <h2>{{ $u('challenges') }}</h2>
        <ul><li v-for="(c, i) in project.challenges" :key="i">{{ $t(c) }}</li></ul>
      </section>

      <section class="block">
        <h2>{{ $u('results') }}</h2>
        <ul class="results"><li v-for="(r, i) in project.results" :key="i">{{ $t(r) }}</li></ul>
      </section>

      <nav class="pager no-print">
        <a v-if="prev" :href="`#/projects/${prev.id}`">← {{ $t(prev.title) }}</a>
        <span v-else></span>
        <a v-if="next" :href="`#/projects/${next.id}`">{{ $t(next.title) }} →</a>
      </nav>
    </div>
  </article>
</template>

<script>
import { projects } from '../data/profile'

export default {
  name: 'ProjectDetail',
  props: {
    project: { type: Object, required: true }
  },
  computed: {
    index() {
      return projects.findIndex((p) => p.id === this.project.id)
    },
    prev() {
      return projects[this.index - 1]
    },
    next() {
      return projects[this.index + 1]
    }
  }
}
</script>

<style scoped>
.detail {
  padding: 48px 0 96px;
}

.narrow {
  max-width: 760px;
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 48px;
}

.back {
  font-size: 14px;
  color: var(--muted);
}

.back:hover {
  color: var(--text);
}

.intro h1 {
  font-size: clamp(32px, 5vw, 48px);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.1;
  margin-bottom: 16px;
}

.summary {
  font-size: 18px;
  color: var(--muted);
  margin-bottom: 32px;
}

.facts {
  display: grid;
  grid-template-columns: repeat(3, auto);
  justify-content: start;
  gap: 16px 48px;
  padding: 20px 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.facts dt {
  font-family: var(--font-mono);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--muted);
  margin-bottom: 4px;
}

.facts dd {
  font-weight: 500;
}

.links {
  display: flex;
  gap: 10px;
  margin-top: 24px;
}

.figure {
  margin: 48px 0 0;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--surface);
}

.block {
  margin-top: 48px;
}

.block h2 {
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.01em;
  margin-bottom: 12px;
}

.block p,
.block li {
  font-size: 17px;
  color: var(--muted);
}

.block ul {
  padding-left: 20px;
}

.block li {
  margin-bottom: 6px;
}

.results li::marker {
  color: var(--accent);
}

.pager {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-top: 72px;
  padding-top: 24px;
  border-top: 1px solid var(--border);
  font-size: 14px;
  font-weight: 500;
  color: var(--accent);
}

@media (max-width: 640px) {
  .facts {
    grid-template-columns: 1fr;
  }
}
</style>
