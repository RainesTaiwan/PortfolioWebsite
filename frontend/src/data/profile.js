// 網站上所有內容都在這個檔案，改這裡就好，不用動元件。
// 留空字串 '' 的欄位會自動隱藏。
// 文字欄位可以寫字串（兩種語言都顯示同一段），或寫 { en: '…', zh: '…' } 讓右上角 EN／中 切換。

export const profile = {
  name: 'Raines Chen',
  // 職稱與核心技術：會出現在每一頁的 <title>、預覽卡片和首頁
  title: { en: 'Forward Deployed Engineer', zh: 'Forward Deployed Engineer' },
  stack: ['Java', 'Python', 'GCP'],
  // 價值主張與成果：使用者本人提供（2026-12-07）。沒有數字就不寫數字。
  tagline: { en: 'Took two automated warehouse systems from development to go-live.', zh: '兩套自動化倉儲系統，從開發做到上線。' },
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
    id: 'warehouse-flow-engine',
    title: { en: 'Automated Warehouse Control System', zh: '自動化倉儲控制系統' },
    summary: {
      en: 'Control software for an automated pallet warehouse: a database-driven flow engine that coordinates conveyors (PLC), a robot arm, RFID, AGVs and operator steps — plus an on-premise AI Copilot with RAG. Architecture and approach only; client details are left out.',
      zh: '自動化棧板倉儲的控制軟體：以資料庫定義流程的流程引擎，協調輸送帶（PLC）、機械手臂、RFID、AGV 和操作員步驟，並有地端 AI Copilot（RAG）。只寫架構和做法，不含客戶資訊。'
    },
    role: { en: 'Sole developer: design, build, test, deploy', zh: '一人開發：設計、實作、測試、部署' },
    period: { en: 'Jul 2025 — Aug 2026 (repository history)', zh: '2025/07 — 2026/08（依 repo 紀錄）' },
    status: { en: 'In production', zh: '已上線' },
    tech: ['Java 17', 'Spring Boot 3', 'MySQL', 'Flyway', 'ActiveMQ (JMS)', 'Testcontainers', 'Vue 3', 'Docker', 'Spring AI', 'Ollama', 'pgvector'],
    links: { demo: '', repo: '' },
    image: '',
    problem: {
      en: 'An automated warehouse has to run inbound and outbound orders across conveyors, a robot arm, RFID readers, AGVs and operator confirmations. Each device talks asynchronously and can be late, wrong or offline, and a mistake moves real pallets — so the control logic must be traceable, safe under timing glitches, and easy to extend with new order types and devices.',
      zh: '自動化倉儲要在輸送帶、機械手臂、RFID、AGV 和操作員確認之間執行入庫、出庫訂單。每個設備都是非同步溝通，可能延遲、出錯或離線，而一個錯誤就會搬動真的棧板。所以控制邏輯必須可追蹤、在時序異常下仍然安全，而且容易擴充新的訂單類型和設備。'
    },
    approach: {
      en: 'A node-based flow engine whose templates live in MySQL. A single router consumer decides the next node; executors only report completion, and routing messages are sent after the database commit (outbox pattern for operator steps). Devices sit behind a Resource Unit abstraction, so new conveyors are data, not schema changes. Schema changes go only through Flyway; integration tests run real MySQL and ActiveMQ in containers. The AI Copilot uses an on-premise LLM with RAG over pgvector, and its tools can only queue a normal flow request — never command hardware.',
      zh: '節點式流程引擎，流程範本存在 MySQL。只有一個路由 consumer 決定下一個節點；executor 只回報完成，路由訊息在資料庫 commit 之後才送出（操作員步驟用 outbox pattern）。設備包在 Resource Unit 抽象後面，新增輸送帶只是加資料，不用改表。資料庫變更只透過 Flyway；整合測試在容器裡跑真的 MySQL 和 ActiveMQ。AI Copilot 用地端 LLM 加上 pgvector 的 RAG，它的工具只能排入一般的流程請求，絕不直接控制硬體。'
    },
    challenges: [
      { en: 'A race condition: the asynchronous wake-up path released the next pallet on a single "empty" sensor reading, while the first check required two stable readings — a transient reading could cause a collision. Fixed by sharing the same debounce counter in the flow context.', zh: '競態條件：非同步喚醒路徑只看一次「淨空」就放行下一個棧板，而第一次檢查需要連續兩次穩定讀值；一次短暫讀值就可能造成碰撞。修法：兩條路徑共用流程 context 裡的同一個防抖計數。' },
      { en: 'A second datasource bean silently replaced the main one, so a repository ran on the wrong database and the whole timeout path never worked — with no startup error. Fixed with explicit qualifiers on every injection.', zh: '第二個資料來源的 bean 默默取代了主要的那個，有一個 repository 連到錯的資料庫，整條逾時處理路徑從沒運作過，啟動時也沒報錯。修法：每個注入點都明確指定 qualifier。' },
      { en: 'A migration passed on a freshly rebuilt local database but crash-looped staging, because real run history still referenced the deleted nodes through a foreign key. Rule since: release references first, and assert migration content in tests.', zh: '一個 migration 在剛重建的本機資料庫會過，到 staging 卻每次開機都崩潰，因為真實執行紀錄還透過外鍵指著被刪的節點。之後的規則：先解除參照，並在測試裡驗證 migration 內容。' }
    ],
    results: [
      { en: 'In production, sole developer: four order-flow templates (inbound and outbound, two of them cloned by migration), 104 versioned migrations and 72 integration test classes in the repository.', zh: '已上線、一人開發：四條訂單流程範本（入庫和出庫，其中兩條用 migration 複製）、repo 裡有 104 個版本化 migration 和 72 個整合測試類別。' },
      { en: 'AI Copilot live: answers with RAG and queues tasks through tools that reuse the normal flow path, with every chat audited.', zh: 'AI Copilot 已上線：用 RAG 回答，透過工具排入任務，而工具走的是一般的流程路徑，每次對話都有稽核紀錄。' },
      { en: 'Interview deep dive below: why each architecture choice was made, with the trade-offs.', zh: '下方有面試深挖問答：每個架構選擇的理由和代價。' }
    ]
  },
  {
    id: 'highjump-integration',
    title: { en: 'HighJump WMS Integration: Gateway & Warehouse Execution', zh: 'HighJump WMS 導入：Gateway 與倉儲執行層' },
    summary: {
      en: 'Rolling out HighJump (Körber) WMS in an automated warehouse. Its built-in functions were too rigid to drive AGVs, sorters and the CAPS picking system, so the work moved outside it: a gateway for business logic and order confirmation, and an execution layer that controls the automation equipment. Architecture and approach only; client details are left out.',
      zh: '在自動化倉儲導入 HighJump（Körber）WMS。它內建的功能太死，沒辦法因應 AGV、分揀機和 CAPS 揀貨系統，所以改在系統外面處理：gateway 負責商業邏輯和訂單確認，執行層負責控制自動化設備。只寫架構和做法，不含客戶資訊。'
    },
    role: { en: 'Team member', zh: '團隊成員' },
    period: { en: '2021 — 2023 (my contributions)', zh: '2021 — 2023（我參與的期間）' },
    status: { en: 'In production', zh: '已上線' },
    tech: ['SQL Server', 'T-SQL stored procedures', 'SQL CLR (C#)', 'HighJump WMS', 'EDI / FTP', 'REST APIs'],
    links: { demo: '', repo: '' },
    image: '',
    problem: {
      en: 'The warehouse runs on a vendor WMS, but it has to work with AGVs, sorters, e-commerce platforms, ERP and EDI partners. The WMS\'s built-in functions were too rigid to drive this equipment, and it can only call stored procedures — it cannot call an API.',
      zh: '倉儲用的是原廠 WMS，但要配合 AGV、分揀機、電商平台、ERP 和 EDI 夥伴。WMS 內建的功能太死，沒辦法因應這些設備，而且它只能呼叫 stored procedure，不能呼叫 API。'
    },
    approach: {
      en: 'Keep HighJump as the system of record and build around it. Because HighJump can only call stored procedures, the gateway lives in SQL Server: it owns business logic and order confirmation, builds XML or JSON requests in SQL, calls external APIs through SQL CLR (C#) assemblies, and runs work through a job queue with status codes, retry counts and a log of every call. A separate execution layer controls the automation equipment: sorter batches, chute assignment, CAPS picking, boxes and case IDs, ship IDs and labels, and uploads finished cases back to HighJump.',
      zh: 'HighJump 維持主系統，其餘在外面建。因為 HighJump 只能呼叫 stored procedure，gateway 就做在 SQL Server 裡：負責商業邏輯和訂單確認，用 SQL 組出 XML 或 JSON 請求，透過 SQL CLR（C#）組件呼叫外部 API；工作都經過有狀態碼、重試次數的 job queue，每次呼叫都有紀錄。另一個執行層負責控制自動化設備：分揀機批次、格口分配、CAPS 揀貨、箱子和箱號、出貨編號和標籤，再把完成的箱子上傳回 HighJump。'
    },
    challenges: [
      { en: 'Queue jobs were killed as deadlock victims (SQL Server error 1205) and stayed failed, leaving orders stuck. I wrote a recovery procedure that copies those jobs to an audit table and resets them so the scheduler runs them again.', zh: 'queue 裡的工作被當成死結犧牲者強制結束（SQL Server 錯誤 1205），之後一直停在失敗狀態，訂單就卡住。我寫了一個復原程序：先把這些工作複製到稽核表，再重設讓排程重新執行。' },
      { en: 'Floor exceptions such as re-closing a box or re-opening an order needed safe, repeatable procedures instead of manual database edits — I wrote those procedures.', zh: '現場的例外狀況，例如重新封箱、重新開啟訂單，需要安全、可重複的程序，而不是手動改資料庫，這些程序是我寫的。' }
    ],
    results: [
      { en: 'In production: HighJump stays close to standard; the gateway handles business logic, order confirmation and the AGV, e-commerce, ERP and EDI interfaces, and the execution layer controls sorting, picking and packing.', zh: '已上線：HighJump 維持接近標準版；gateway 負責商業邏輯、訂單確認，以及 AGV、電商、ERP、EDI 介面，執行層負責控制分揀、揀貨和裝箱。' },
      { en: 'My part: upload procedures that send finished cases and documents back to HighJump, the job-queue deadlock recovery, case-ID control, and the box re-close and order re-open procedures.', zh: '我負責的部分：把完成的箱子和單據上傳回 HighJump 的程序、job queue 死結復原、箱號控制，以及重新封箱、重新開啟訂單的程序。' },
      { en: 'Lesson that shaped my next system: logic in the database was easy to maintain at first, but under load it caused performance problems, so I moved responsibility into application code — see the automated warehouse control system.', zh: '影響我下一套系統的教訓：邏輯放在資料庫一開始好維護，但量大之後造成效能問題，所以我把責任移到應用程式，詳見「自動化倉儲控制系統」。' },
      { en: 'Interview deep dive below: the design choices and their trade-offs.', zh: '下方有面試深挖問答：設計選擇和它們的取捨。' }
    ]
  },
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
