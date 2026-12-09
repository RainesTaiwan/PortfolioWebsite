import { profile, experience, projects } from './profile'
import { UI } from '../utils/ui'

// Each slide: { eyebrow, title, body?, list?, tags?, image? }
// Text fields may be a string or { en, zh }; PresentationMode shows them with $t.

const pick = (v, lang) => (v == null ? '' : typeof v === 'string' ? v : v[lang] ?? v.en ?? '')
// join(a, ' · ', b) → { en, zh } built from each part in that language
const join = (...parts) => ({ en: parts.map((p) => pick(p, 'en')).join(''), zh: parts.map((p) => pick(p, 'zh')).join('') })

const plain = (v) => (v == null ? v : typeof v === 'string' ? v.replace(/\*\*/g, '') : { en: plain(v.en), zh: plain(v.zh) })
const STAR = {
  st: { en: 'Situation & task', zh: '情境與任務' },
  a: { en: 'Action: what I decided and why', zh: '行動：我做了什麼決定、為什麼' },
  r: { en: 'Result', zh: '結果' },
  ref: { en: 'Reflection: if I did it again', zh: '反思：如果重來一次' }
}

function starSlides(p) {
  const s = p.star
  const slides = [
    { eyebrow: join(p.role, ' · ', p.period), title: p.title, body: p.summary, tags: p.tech },
    { eyebrow: p.title, title: STAR.st, list: [s.situation, s.task] },
    { eyebrow: p.title, title: STAR.a, list: s.action.map(plain) },
    { eyebrow: p.title, title: STAR.r, list: s.result }
  ]
  if (pick(s.reflection, 'en')) slides.push({ eyebrow: p.title, title: STAR.ref, body: s.reflection })
  return slides
}

function projectSlides(p) {
  if (p.star) return starSlides(p)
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
