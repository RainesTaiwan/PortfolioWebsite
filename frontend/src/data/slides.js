import { profile, experience, projects } from './profile'

// Each slide: { eyebrow, title, body?, list?, tags?, image? }

function projectSlides(p) {
  const slides = [
    { eyebrow: `${p.role} · ${p.period}`, title: p.title, body: p.summary, tags: p.tech },
    { eyebrow: p.title, title: 'Problem', body: p.problem },
    { eyebrow: p.title, title: 'Approach', body: p.approach, image: p.image }
  ]
  if (p.challenges.length) slides.push({ eyebrow: p.title, title: 'Challenges', list: p.challenges })
  if (p.results.length) slides.push({ eyebrow: p.title, title: 'Results', list: p.results })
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
      eyebrow: `Experience · ${job.period}`,
      title: `${job.role} · ${job.company}`,
      list: job.highlights,
      tags: job.tech
    })),
    ...projects.flatMap(projectSlides),
    {
      eyebrow: 'Thank you',
      title: 'Questions?',
      body: [profile.email, profile.github].filter(Boolean).join('  ·  ')
    }
  ]
}
