// 網站上所有內容都在這個檔案，改這裡就好，不用動元件。
// 留空字串 '' 的欄位會自動隱藏。
// 文字欄位可以寫字串（兩種語言都顯示同一段），或寫 { en: '…', zh: '…' } 讓右上角 EN／中 切換。

export const profile = {
  name: 'Raines Chen',
  // 職稱與核心技術：會出現在每一頁的 <title>、預覽卡片和首頁
  title: { en: 'Forward Deployed Engineer', zh: 'Forward Deployed Engineer' },
  stack: ['Java', 'Python', 'GCP'],
  // 價值主張與成果：使用者本人提供（2026-12-07）。沒有數字就不寫數字。
  tagline: {
    en: 'Two automated warehouse systems, from development to go-live.',
    zh: '參與開發直到上線兩套自動化倉儲系統。'
  },
  summary: '',
  highlights: [
    { en: 'Brought AI (RAG) into a warehouse management system', zh: '將 AI（RAG）導入倉儲系統' },
    { en: 'Replaced a 20-year-old legacy WMS', zh: '更換 20 年的老舊 WMS 倉儲系統' },
    { en: 'Rewrote an automated warehousing system', zh: '重寫自動化倉儲系統' }
  ],
  location: { en: 'Taiwan', zh: '台灣' },
  email: 'raines.taiwan@gmail.com',
  github: 'https://github.com/RainesTaiwan',
  linkedin: 'https://www.linkedin.com/in/raines-chen-b65212264/',
  // 把履歷 PDF 放到 frontend/public/resume.pdf，再把這裡改成 '/resume.pdf'
  resumeUrl: ''
}

// 經歷與技能：還沒有真實內容前保持空的，區塊會自動隱藏（不顯示範本文字）。
// 格式：{ company, role, period, highlights: [], tech: [] }
export const experience = []
// 格式：{ group, items: [] }
export const skills = []

// 每個專案會有一頁案例說明 (/projects/<id>) 和簡報 (/present/<id>)。
// 欄位格式：{ id, title, summary, role, period, status, tech: [], links: { demo, repo }, image,
//   problem, approach, challenges: [], results: [] }
// 只寫查得到的事實：已完成的放 results，還沒做完的放 status / next。
export const projects = [
  {
    id: 'pkm-ai',
    title: 'PKM AI',
    summary: {
      en: 'A personal-knowledge assistant on Google Cloud: ask questions over my own study notes and get answers with citations. Built in public, step by step.',
      zh: 'Google Cloud 上的個人知識庫助理：用自己的學習筆記問答，回答附上出處。邊做邊公開。'
    },
    role: { en: 'Solo: design, build, deploy', zh: '獨立開發：設計、實作、部署' },
    period: { en: 'Dec 2026 — in progress', zh: '2026/12 — 進行中' },
    status: { en: 'In progress', zh: '進行中' },
    tech: ['Python', 'FastAPI', 'Cloud Run', 'GitHub Actions', 'Workload Identity Federation', 'Secret Manager', 'Vertex AI'],
    links: { demo: '', repo: 'https://github.com/RainesTaiwan/pkm-ai' },
    image: '',
    problem: {
      en: 'My study notes are spread across many Markdown and PDF files. I want to ask a question and get an answer grounded in my own notes, with the source cited — and build it the way a production service on Google Cloud should be built.',
      zh: '學習筆記散在很多 Markdown 和 PDF 檔裡。我想直接提問，得到根據自己筆記的回答並附上出處，而且要用正式上線服務的標準在 Google Cloud 上做。'
    },
    approach: {
      en: 'A FastAPI service on Cloud Run, deployed by GitHub Actions. CI authenticates with Workload Identity Federation, so no service-account key exists anywhere; the service runs as its own least-privilege service account, rejects unauthenticated requests, is capped at one instance, and reads secrets from Secret Manager. Retrieval is prototyped (not yet in the repo): Vertex AI text embeddings over Markdown notes split by heading, ranked by cosine similarity.',
      zh: 'FastAPI 服務部署在 Cloud Run，由 GitHub Actions 自動部署。CI 用 Workload Identity Federation 驗證，完全不產生服務帳號金鑰；服務用自己的最小權限服務帳號執行、拒絕未驗證的請求、最多 1 個執行個體，密鑰從 Secret Manager 讀取。檢索目前是原型（還沒放進 repo）：Markdown 筆記依標題切段，用 Vertex AI 文字嵌入，以餘弦相似度排序。'
    },
    challenges: [
      {
        en: 'Deploy failed with "act as service account": the deployer also needed the Service Account User role on the Compute Engine default service account.',
        zh: '部署失敗，錯誤是「act as service account」：部署用的帳號還需要對 Compute Engine 預設服務帳號有 Service Account User 權限。'
      },
      {
        en: 'The embedding model returned 404 in the global endpoint. I probed each region, found where it is served, and pinned the region; a fallback that had been hiding the 404 now only triggers on a 400.',
        zh: '嵌入模型在 global 端點回 404。逐一測試各區域找出有提供的區域並固定使用；原本會把 404 蓋掉的備援邏輯，改成只在 400 時才觸發。'
      },
      {
        en: 'A workflow failed with zero jobs. The run annotations showed a YAML syntax error from preview text pasted into the file — read the logs, do not guess.',
        zh: 'Workflow 啟動就失敗、0 個 job。從執行紀錄的 Annotations 找到原因：檔案裡誤貼了預覽畫面的文字造成 YAML 語法錯誤——看紀錄，不要猜。'
      }
    ],
    results: [
      {
        en: 'Live pipeline: push to main → tests → deploy to Cloud Run, with no long-lived credentials in the repo or CI.',
        zh: '上線流程：推到 main → 測試 → 部署到 Cloud Run，repo 和 CI 裡都沒有長期憑證。'
      },
      {
        en: 'Verified access control: an unauthenticated request gets 403; the service reads its secret from Secret Manager at runtime.',
        zh: '驗證過存取控制：未驗證的請求回 403；服務在執行時從 Secret Manager 讀到密鑰。'
      },
      {
        en: 'Next: notes Q&A with citations (MVP), then quiz generation from my mistake cards.',
        zh: '下一步：附出處的筆記問答（MVP），接著從錯題卡出複習題。'
      }
    ]
  }
]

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
