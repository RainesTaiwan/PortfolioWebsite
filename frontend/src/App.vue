<template>
  <PresentationMode v-if="route.name === 'present'" :project-id="route.id" />
  <template v-else>
    <SiteHeader />
    <main>
      <ProjectDetail v-if="route.name === 'project' && currentProject" :project="currentProject" />
      <JourneyPage v-else-if="route.name === 'journey'" />
      <LeetcodeProblem v-else-if="route.name === 'leetcode' && currentProblem" :problem="currentProblem" />
      <LeetcodeIndex v-else-if="route.name === 'leetcode' && !route.id" />
      <PitfallsPage v-else-if="route.name === 'pitfalls'" />
      <section v-else-if="notFound" class="section">
        <div class="container">
          <p class="section-label">404</p>
          <h1 class="section-title">{{ $u('notFound') }}</h1>
          <p><a href="/" class="btn btn-ghost">{{ $u('goHome') }}</a></p>
        </div>
      </section>
      <template v-else>
        <HeroSection />
        <JourneySection />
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
import JourneySection from './components/notes/JourneySection.vue'
import JourneyPage from './components/notes/JourneyPage.vue'
import LeetcodeIndex from './components/notes/LeetcodeIndex.vue'
import LeetcodeProblem from './components/notes/LeetcodeProblem.vue'
import PitfallsPage from './components/notes/PitfallsPage.vue'
import { problems } from './leetcode'
import { profile, projects } from './data/profile'
import { t } from './utils/i18n'
import { parsePath, legacyRedirect, interceptLinks } from './utils/router'

const TITLES = { journey: 'Road to an Offer', leetcode: 'LeetCode Visual Notes', pitfalls: 'Pitfalls', notfound: 'Page not found' }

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
    PresentationMode,
    JourneySection,
    JourneyPage,
    LeetcodeIndex,
    LeetcodeProblem,
    PitfallsPage
  },
  data() {
    const old = legacyRedirect(window.location)
    if (old) window.history.replaceState({}, '', old)
    return { route: parsePath(window.location.pathname) }
  },
  computed: {
    currentProject() {
      return projects.find((p) => p.id === this.route.id)
    },
    notFound() {
      const r = this.route
      return r.name === 'notfound' || (r.name === 'project' && !this.currentProject) || (r.name === 'leetcode' && r.id && !this.currentProblem)
    },
    currentProblem() {
      return this.route.name === 'leetcode' ? problems[this.route.id] : null
    }
  },
  mounted() {
    window.addEventListener('popstate', this.onRoute)
    window.addEventListener('hashchange', this.onHashChange)
    document.addEventListener('click', interceptLinks)
    this.updateTitle()
    // On first load the section did not exist yet when the browser read the hash.
    if (this.route.name === 'home' && window.location.hash.length > 1) {
      this.$nextTick(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView())
    }
  },
  unmounted() {
    window.removeEventListener('popstate', this.onRoute)
    window.removeEventListener('hashchange', this.onHashChange)
    document.removeEventListener('click', interceptLinks)
  },
  methods: {
    // An old #/… link opened while the app is already loaded
    onHashChange() {
      const old = legacyRedirect(window.location)
      if (old) {
        window.history.replaceState({}, '', old)
        this.onRoute()
      }
    },
    onRoute() {
      this.route = parsePath(window.location.pathname)
      this.updateTitle()
      // Scroll once the new view has rendered: to the #anchor if there is one, else to the top.
      this.$nextTick(() => {
        const el = window.location.hash && document.getElementById(window.location.hash.slice(1))
        if (el) el.scrollIntoView()
        else window.scrollTo(0, 0)
      })
    },
    updateTitle() {
      let page = ''
      if (this.notFound) page = TITLES.notfound
      else if (this.route.name === 'project' && this.currentProject) page = t(this.currentProject.title)
      else if (this.currentProblem) page = `LeetCode ${this.currentProblem.num}. ${this.currentProblem.title}`
      else if (TITLES[this.route.name]) page = TITLES[this.route.name]
      document.title = page ? `${page} · ${profile.name}` : profile.name
    }
  }
}
</script>
