import { profile, experience, projects } from './profile'
import { UI } from '../utils/ui'

// Each slide: { eyebrow, title, body?, list?, tags?, image? }
// Text fields may be a string or { en, zh }; PresentationMode shows them with $t.

const pick = (v, lang) => (v == null ? '' : typeof v === 'string' ? v : v[lang] ?? v.en ?? '')
// join(a, ' · ', b) → { en, zh } built from each part in that language
const join = (...parts) => ({ en: parts.map((p) => pick(p, 'en')).join(''), zh: parts.map((p) => pick(p, 'zh')).join('') })

function projectSlides(p) {
  const slides = [
    { eyebrow: join(p.role, ' · ', p.period), title: p.title, body: p.summary, tags: p.tech },
    { eyebrow: p.title, title: UI.problem, body: p.problem },
    { eyebrow: p.title, title: UI.approach, body: p.approach, image: p.image }
  ]
  if (p.challenges.length) slides.push({ eyebrow: p.title, title: UI.challenges, list: p.challenges })
  if (p.results.length) slides.push({ eyebrow: p.title, title: UI.results, list: p.results })
  return slides
}

export function buildDeck(projectId) {
  if (projectId) {
    const p = projects.find((x) => x.id === projectId)
    return p ? projectSlides(p) : []
  }

  return [
    { eyebrow: profile.title, title: profile.name, body: profile.summary },
    ...experience.map((job) => ({
      eyebrow: join(UI.experienceSlide, ' · ', job.period),
      title: join(job.role, ' · ', job.company),
      list: job.highlights,
      tags: job.tech
    })),
    ...projects.flatMap(projectSlides),
    {
      eyebrow: UI.thanks,
      title: UI.questions,
      body: [profile.email, profile.github].filter(Boolean).join('  ·  ')
    }
  ]
}
