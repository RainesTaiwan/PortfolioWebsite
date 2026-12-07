<template>
  <section id="top" class="hero">
    <div class="container">
      <p class="eyebrow">
        {{ $t(profile.title) }}<template v-if="profile.location"> · {{ $t(profile.location) }}</template>
      </p>
      <h1 class="headline">
        {{ $u('hi') }} {{ profile.name }}{{ $u('hiEnd') }}<br />
        <span class="accent">{{ $t(profile.tagline) }}</span>
      </h1>
      <p class="lead">{{ $t(profile.summary) }}</p>
      <div class="actions no-print">
        <a href="#/journey" class="btn btn-primary">{{ $u('navJourney') }}</a>
        <a href="#projects" class="btn btn-ghost">{{ $u('viewProjects') }}</a>
        <a v-if="profile.resumeUrl" :href="profile.resumeUrl" class="btn btn-ghost" download>
          {{ $u('downloadResume') }}
        </a>
        <a href="#/present" class="btn btn-ghost">{{ $u('interviewMode') }}</a>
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
