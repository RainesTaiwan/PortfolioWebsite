<template>
  <SiteHeader />
  <main>
    <HeroSection />
    <AboutSection />
    <WorkSection />
    <ContactSection />
  </main>
  <SiteFooter />
</template>

<script>
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import WorkSection from './components/WorkSection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'

export default {
  name: 'App',
  components: {
    SiteHeader,
    HeroSection,
    AboutSection,
    WorkSection,
    ContactSection,
    SiteFooter
  }
}
</script>
