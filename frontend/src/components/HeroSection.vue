<template>
  <section id="top" class="hero">
    <div class="container">
      <p class="eyebrow">
        {{ profile.title }}<template v-if="profile.location"> · {{ profile.location }}</template>
      </p>
      <h1 class="headline">
        Hi, I'm {{ profile.name }}.<br />
        <span class="accent">{{ profile.tagline }}</span>
      </h1>
      <p class="lead">{{ profile.summary }}</p>
      <div class="actions no-print">
        <a href="#/journey" class="btn btn-primary">Road to an Offer</a>
        <a href="#projects" class="btn btn-ghost">View projects</a>
        <a v-if="profile.resumeUrl" :href="profile.resumeUrl" class="btn btn-ghost" download>
          Download résumé
        </a>
        <a href="#/present" class="btn btn-ghost">▶ Interview mode</a>
      </div>
    </div>
  </section>
</template>

<script>
import { profile } from '../data/profile'

export default {
  name: 'HeroSection',
  data() {
    return { profile }
  }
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
  font-size: clamp(36px, 6.5vw, 68px);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.035em;
  margin-bottom: 24px;
}

.accent {
  color: var(--accent);
}

.lead {
  max-width: 600px;
  font-size: 18px;
  color: var(--muted);
  margin-bottom: 40px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

@media (max-width: 640px) {
  .hero {
    padding: 72px 0 64px;
  }
}
</style>
