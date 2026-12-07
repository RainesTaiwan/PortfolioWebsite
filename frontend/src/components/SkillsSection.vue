<template>
  <section id="skills" class="section">
    <div class="container">
      <p class="section-label">{{ $u('skillsLabel') }}</p>
      <h2 class="section-title">{{ $u('skillsTitle') }}</h2>
      <div class="groups">
        <div v-for="group in skills" :key="group.group" class="group">
          <h3>{{ $t(group.group) }}</h3>
          <ul class="chips">
            <li v-for="(item, i) in group.items" :key="i">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { skills } from '../data/profile'

export default {
  name: 'SkillsSection',
  data() {
    return { skills }
  }
}
</script>

<style scoped>
.groups {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 32px;
}

.group h3 {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 12px;
}

.chips {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chips li {
  font-family: var(--font-mono);
  font-size: 13px;
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
}
</style>
