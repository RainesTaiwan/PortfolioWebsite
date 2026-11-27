<template>
  <PresentationMode v-if="route.name === 'present'" :project-id="route.id" />
  <template v-else>
    <SiteHeader />
    <main>
      <ProjectDetail v-if="route.name === 'project' && currentProject" :project="currentProject" />
      <template v-else>
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </template>
    </main>
    <SiteFooter />
  </template>
</template>

<script>
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import ProjectDetail from './components/ProjectDetail.vue'
import PresentationMode from './components/PresentationMode.vue'
import { profile, projects } from './data/profile'

// Routes live in the hash so the site works on static hosting without rewrites:
//   #/projects/<id>  case study page
//   #/present        full interview deck
//   #/present/<id>   one project's slides
//   anything else    home page (plain anchors like #projects scroll to a section)
function parseHash(hash) {
  const m = hash.match(/^#\/(projects|present)(?:\/([\w-]+))?\/?$/)
  if (!m) return { name: 'home', id: '' }
  return { name: m[1] === 'projects' ? 'project' : 'present', id: m[2] || '' }
}

export default {
  name: 'App',
  components: {
    SiteHeader,
    HeroSection,
    ExperienceSection,
    ProjectsSection,
    SkillsSection,
    ContactSection,
    SiteFooter,
    ProjectDetail,
    PresentationMode
  },
  data() {
    return { route: parseHash(window.location.hash) }
  },
  computed: {
    currentProject() {
      return projects.find((p) => p.id === this.route.id)
    }
  },
  mounted() {
    window.addEventListener('hashchange', this.onHashChange)
    this.updateTitle()
    // On first load the section did not exist yet when the browser read the hash.
    if (this.route.name === 'home' && window.location.hash.length > 1) {
      this.$nextTick(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView())
    }
  },
  unmounted() {
    window.removeEventListener('hashchange', this.onHashChange)
  },
  methods: {
    onHashChange() {
      const prev = this.route.name
      this.route = parseHash(window.location.hash)
      this.updateTitle()

      if (this.route.name === 'project') {
        window.scrollTo(0, 0)
      } else if (this.route.name === 'home' && prev !== 'home') {
        // Coming back from another view: the section anchor did not exist
        // when the browser tried to scroll, so scroll once it has rendered.
        this.$nextTick(() => {
          const el = document.getElementById(window.location.hash.slice(1))
          if (el) el.scrollIntoView()
          else window.scrollTo(0, 0)
        })
      }
    },
    updateTitle() {
      document.title =
        this.route.name === 'project' && this.currentProject
          ? `${this.currentProject.title} · ${profile.name}`
          : profile.name
    }
  }
}
</script>
