<template>
  <section id="contact" class="section">
    <div class="container contact">
      <p class="section-label">Contact</p>
      <h2 class="section-title">Let's work together.</h2>
      <p class="lead">A short line inviting people to reach out.</p>
      <a href="#" class="cta">your@email.com</a>
      <ul class="links">
        <li><a href="#">GitHub</a></li>
        <li><a href="#">LinkedIn</a></li>
      </ul>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ContactSection'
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
