<template>
  <section id="contact" class="section">
    <div class="container contact">
      <p class="section-label">{{ $u('contactLabel') }}</p>
      <h2 class="section-title">{{ $u('contactTitle') }}</h2>
      <p class="lead">{{ $u('contactLead') }}</p>
      <a v-if="profile.email" :href="`mailto:${profile.email}`" class="cta">{{ profile.email }}</a>
      <ul class="links">
        <li v-if="profile.github"><a :href="profile.github" target="_blank" rel="noopener">GitHub</a></li>
        <li v-if="profile.linkedin"><a :href="profile.linkedin" target="_blank" rel="noopener">LinkedIn</a></li>
        <li v-if="profile.resumeUrl"><a :href="profile.resumeUrl" download>{{ $u('resumePdf') }}</a></li>
      </ul>
    </div>
  </section>
</template>

<script>
import { profile } from '../data/profile'

export default {
  name: 'ContactSection',
  data() {
    return { profile }
  }
}
</script>

<style scoped>
.contact {
  text-align: center;
}

.contact .section-title {
  margin-bottom: 16px;
}

.lead {
  color: var(--muted);
  margin-bottom: 32px;
}

.cta {
  display: inline-block;
  font-size: clamp(20px, 4vw, 28px);
  font-weight: 600;
  letter-spacing: -0.01em;
  border-bottom: 2px solid var(--accent);
  padding-bottom: 2px;
  transition: color 0.15s;
  word-break: break-all;
}

.cta:hover {
  color: var(--accent);
}

.links {
  list-style: none;
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-top: 32px;
  font-size: 14px;
  color: var(--muted);
}

.links a:hover {
  color: var(--text);
}
</style>
