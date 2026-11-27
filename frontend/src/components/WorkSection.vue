<template>
  <section id="work" class="section">
    <div class="container">
      <p class="section-label">Work</p>
      <h2 class="section-title">Selected projects</h2>
      <div class="grid">
        <article v-for="project in projects" :key="project.id" class="card">
          <div class="thumb" aria-hidden="true"></div>
          <div class="card-body">
            <h3>{{ project.title }}</h3>
            <p>{{ project.summary }}</p>
            <ul class="tags">
              <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
const placeholder = (id) => ({
  id,
  title: 'Project title',
  summary: 'A one-line description of the project and your role in it.',
  tags: ['Tag', 'Tag']
})

export default {
  name: 'WorkSection',
  data() {
    return {
      projects: [1, 2, 3, 4].map(placeholder)
    }
  }
}
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.card {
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
  background:
    linear-gradient(135deg, var(--accent-soft), transparent 70%),
    var(--bg);
  border-bottom: 1px solid var(--border);
}

.card-body {
  padding: 22px 24px 24px;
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

.tags {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tags li {
  font-family: var(--font-mono);
  font-size: 12px;
  padding: 3px 10px;
  border: 1px solid var(--border);
  border-radius: 999px;
  color: var(--muted);
}

@media (max-width: 720px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
