<template>
  <PresentationMode v-if="route.name === 'present'" :project-id="route.id" />
  <template v-else>
    <SiteHeader />
    <main>
      <ProjectDetail v-if="route.name === 'project' && currentProject" :project="currentProject" />
      <JourneyPage v-else-if="route.name === 'journey'" />
      <LeetcodeProblem v-else-if="route.name === 'leetcode' && currentProblem" :problem="currentProblem" />
      <LeetcodeIndex v-else-if="route.name === 'leetcode'" />
      <PitfallsPage v-else-if="route.name === 'pitfalls'" />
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

// Routes live in the hash so the site works on static hosting without rewrites:
//   #/projects/<id>  case study page
//   #/present        full interview deck
//   #/present/<id>   one project's slides
//   #/journey        Road to an Offer learning map
//   #/leetcode       LeetCode visual notes (#/leetcode/<num> one problem)
//   #/pitfalls       pitfalls hit while studying
//   anything else    home page (plain anchors like #projects scroll to a section)
const VIEWS = { projects: 'project', present: 'present', journey: 'journey', leetcode: 'leetcode', pitfalls: 'pitfalls' }
function parseHash(hash) {
  const m = hash.match(/^#\/(projects|present|journey|leetcode|pitfalls)(?:\/([\w-]+))?\/?$/)
  if (!m) return { name: 'home', id: '' }
  return { name: VIEWS[m[1]], id: m[2] || '' }
}
const TITLES = { journey: 'Road to an Offer', leetcode: 'LeetCode Visual Notes', pitfalls: 'Pitfalls' }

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
    return { route: parseHash(window.location.hash) }
  },
  computed: {
    currentProject() {
      return projects.find((p) => p.id === this.route.id)
    },
    currentProblem() {
      return this.route.name === 'leetcode' ? problems[this.route.id] : null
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

      if (this.route.name !== 'home' && this.route.name !== 'present') {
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
      let page = ''
      if (this.route.name === 'project' && this.currentProject) page = t(this.currentProject.title)
      else if (this.currentProblem) page = `LeetCode ${this.currentProblem.num}. ${this.currentProblem.title}`
      else if (TITLES[this.route.name]) page = TITLES[this.route.name]
      document.title = page ? `${page} · ${profile.name}` : profile.name
    }
  }
}
</script>
