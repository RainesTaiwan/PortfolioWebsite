// 網站上所有內容都在這個檔案，改這裡就好，不用動元件。
// 留空字串 '' 的欄位會自動隱藏。

export const profile = {
  name: 'Raines',
  title: 'Software Engineer',
  tagline: 'A short line about what you build.',
  summary:
    'Two or three sentences about your background, what you specialise in, and what kind of role you are looking for.',
  location: 'Taiwan',
  email: 'raines.taiwan@gmail.com',
  github: 'https://github.com/RainesTaiwan',
  linkedin: 'https://www.linkedin.com/in/raines-chen-b65212264/',
  // 把履歷 PDF 放到 frontend/public/resume.pdf，再把這裡改成 '/resume.pdf'
  resumeUrl: ''
}

export const experience = [
  {
    company: 'Company name',
    role: 'Job title',
    period: '2023 — Present',
    highlights: [
      'An achievement with a measurable result.',
      'A system you built or improved, and its impact.',
      'Something you led or owned end to end.'
    ],
    tech: ['Tech', 'Tech', 'Tech']
  },
  {
    company: 'Company name',
    role: 'Job title',
    period: '2020 — 2023',
    highlights: [
      'An achievement with a measurable result.',
      'A system you built or improved, and its impact.'
    ],
    tech: ['Tech', 'Tech']
  }
]

export const skills = [
  { group: 'Backend', items: ['Skill', 'Skill', 'Skill'] },
  { group: 'Frontend', items: ['Skill', 'Skill', 'Skill'] },
  { group: 'Database', items: ['Skill', 'Skill'] },
  { group: 'Cloud / DevOps', items: ['Skill', 'Skill', 'Skill'] }
]

// 每個專案會有一頁案例說明 (#/projects/<id>) 和簡報 (#/present/<id>)。
// image 放 frontend/public/ 底下的路徑，例如 '/projects/a-architecture.png'
const placeholderProject = (id, letter) => ({
  id,
  title: `Project ${letter}`,
  summary: 'One line describing what the system does and who uses it.',
  role: 'Your role (e.g. Backend lead)',
  period: '2024',
  tech: ['Tech', 'Tech', 'Tech'],
  links: { demo: '', repo: '' },
  image: '',
  problem: 'What problem did this project solve? Who had the problem and why did it matter?',
  approach: 'How did you design the solution? Describe the architecture and the key decisions you made.',
  challenges: [
    'A hard technical problem and how you solved it.',
    'A trade-off you made and why.'
  ],
  results: [
    'A measurable outcome (e.g. reduced processing time by 40%).',
    'Another outcome or impact.'
  ]
})

export const projects = [
  placeholderProject('project-a', 'A'),
  placeholderProject('project-b', 'B'),
  placeholderProject('project-c', 'C')
]

// 專案區額外的卡片：直接連到外部頁面（不產生案例頁，也不進簡報）。
export const projectLinks = [
  {
    id: 'road-to-an-offer',
    title: 'Road to an Offer — Learning Map',
    summary: 'Goal: get an offer. An 84-day public learning log — Python & LeetCode with interactive visual notes and flashcards, GCP and a cloud AI project, system design and interview prep — plus every pitfall hit along the way.',
    role: 'Learning log',
    period: '2026–2027',
    tech: ['Python', 'LeetCode', 'GCP', 'RAG'],
    image: '',
    href: '#/journey',
    cta: 'Open the learning map →'
  }
]
