<template>
  <section id="top" class="hero">
    <div class="container">
      <p class="eyebrow">Role / Title</p>
      <h1 class="headline">
        A short line about<br />
        <span class="accent">what you do.</span>
      </h1>
      <p class="lead">
        One or two sentences of introduction go here. Keep it short and specific.
      </p>
      <div class="actions">
        <a href="#work" class="btn btn-primary">View work</a>
        <a href="#contact" class="btn btn-ghost">Get in touch</a>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HeroSection'
}
</script>

<style scoped>
.hero {
  padding: 120px 0 112px;
}

.eyebrow {
  font-family: var(--font-mono);
  font-size: 14px;
  color: var(--muted);
  margin-bottom: 20px;
}

.headline {
  font-size: clamp(40px, 7vw, 72px);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.035em;
  margin-bottom: 24px;
}

.accent {
  color: var(--accent);
}

.lead {
  max-width: 560px;
  font-size: 18px;
  color: var(--muted);
  margin-bottom: 40px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.btn {
  display: inline-flex;
  align-items: center;
  height: 44px;
  padding: 0 20px;
  border-radius: 999px;
  font-size: 15px;
  font-weight: 500;
  transition: transform 0.15s, background 0.15s, border-color 0.15s;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn-primary {
  background: var(--text);
  color: var(--bg);
}

.btn-ghost {
  border: 1px solid var(--border);
}

.btn-ghost:hover {
  border-color: var(--muted);
}

@media (max-width: 640px) {
  .hero {
    padding: 72px 0 64px;
  }
}
</style>
