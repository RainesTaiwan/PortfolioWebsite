<template>
  <section id="about" class="section">
    <div class="container about">
      <div>
        <p class="section-label">About</p>
        <h2 class="section-title">About me</h2>
      </div>
      <div class="body">
        <p>A paragraph about your background goes here.</p>
        <p>A second paragraph about what you are focused on now.</p>
        <ul class="skills">
          <li v-for="n in 6" :key="n">Skill</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AboutSection'
}
</script>

<style scoped>
.about {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 48px;
}

.body p {
  font-size: 17px;
  color: var(--muted);
  margin-bottom: 16px;
}

.skills {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 28px;
}

.skills li {
  font-family: var(--font-mono);
  font-size: 13px;
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
}

@media (max-width: 768px) {
  .about {
    grid-template-columns: 1fr;
    gap: 0;
  }
}
</style>
