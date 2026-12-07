// 網站上所有內容都在這個檔案，改這裡就好，不用動元件。
// 留空字串 '' 的欄位會自動隱藏。
// 文字欄位可以寫字串（兩種語言都顯示同一段），或寫 { en: '…', zh: '…' } 讓右上角 EN／中 切換。

export const profile = {
  name: 'Raines Chen',
  // 職稱與核心技術：會出現在每一頁的 <title>、預覽卡片和首頁
  title: { en: 'Forward Deployed Engineer', zh: 'Forward Deployed Engineer' },
  stack: ['Java', 'Python', 'GCP'],
  tagline: 'A short line about what you build.',
  summary:
    'Two or three sentences about your background, what you specialise in, and what kind of role you are looking for.',
  location: { en: 'Taiwan', zh: '台灣' },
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

// 每個專案會有一頁案例說明 (/projects/<id>) 和簡報 (/present/<id>)。
// 目前沒有放專案；之後一個一個加。欄位格式：
// { id, title, summary, role, period, tech: [], links: { demo, repo }, image,
//   problem, approach, challenges: [], results: [] }
export const projects = []

// 專案區額外的卡片：直接連到外部頁面（不產生案例頁，也不進簡報）。
export const projectLinks = [
  {
    id: 'road-to-an-offer',
    title: { en: 'Road to an Offer — Learning Map', zh: '求職之路：學習地圖' },
    summary: {
      en: 'Goal: get an offer. An 84-day public learning log — Python & LeetCode with interactive visual notes and flashcards, GCP and a cloud AI project, system design and interview prep — plus every pitfall hit along the way.',
      zh: '目標：拿到 offer。84 天公開學習紀錄：Python 與 LeetCode（互動視覺化筆記和閃卡）、GCP 與雲端 AI 專案、系統設計與面試準備，以及一路上踩過的每個坑。'
    },
    role: { en: 'Learning log', zh: '學習紀錄' },
    period: '2026–2027',
    tech: ['Python', 'LeetCode', 'GCP', 'RAG'],
    image: '',
    href: '/journey',
    cta: { en: 'Open the learning map →', zh: '打開學習地圖 →' }
  }
]
