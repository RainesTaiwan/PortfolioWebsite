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
      en: 'Control software for an automated pallet warehouse. A flow engine coordinates conveyors (PLC), a robot arm, RFID, AGVs and operator steps, and an on-premise AI Copilot answers questions and queues tasks. Client details are left out; this page covers the architecture and how it was built.',
      zh: '自動化棧板倉儲的控制軟體。流程引擎負責協調輸送帶（PLC）、機械手臂、RFID、AGV 和操作員步驟，地端的 AI Copilot 可以回答問題、排入任務。這頁只談架構和做法，不含客戶資訊。'
    },
    role: { en: 'Sole developer: design, build, test, deploy', zh: '一人開發：設計、實作、測試、部署' },
    period: { en: 'Jul 2025 — Aug 2026', zh: '2025/07 — 2026/08' },
    status: { en: 'In production', zh: '已上線' },
    tech: ['Java 17', 'Spring Boot 3', 'MySQL', 'Flyway', 'ActiveMQ (JMS)', 'Testcontainers', 'Vue 3', 'Docker', 'Spring AI', 'Ollama', 'pgvector'],
    links: { demo: '', repo: '' },
    image: '',
    problem: {
      en: 'Inbound and outbound orders have to move across conveyors, a robot arm, RFID readers, AGVs and operator confirmations. Every device answers asynchronously, and any of them can be late, wrong or offline. A mistake here moves a real pallet, so I needed control logic I could trace, that stayed safe when timing went wrong, and that I could extend with new order types and devices.',
      zh: '入庫和出庫訂單要經過輸送帶、機械手臂、RFID、AGV，還有操作員確認。每個設備都是非同步回應，任何一個都可能延遲、出錯或離線。這裡出錯會搬動真的棧板，所以我需要一套追得到、時序亂掉也不會出事、又能加新訂單類型和新設備的控制邏輯。'
    },
    approach: {
      en: 'Flows are templates stored in MySQL and run by a flow engine. Only one consumer decides which node runs next; executors just report that they finished, and that signal goes out after the database commit. Operator steps use an outbox. Devices sit behind Resource Units, so a new conveyor is new data rather than a schema change. The schema only changes through Flyway, and the integration tests run against real MySQL and ActiveMQ in containers. The AI Copilot runs on site (Ollama, with RAG over pgvector) and its tools can only queue a normal flow request. It never drives the hardware.',
      zh: '流程是存在 MySQL 裡的範本，由流程引擎執行。下一個節點只由一個 consumer 決定，executor 只回報「做完了」，而且要等資料庫 commit 才送出。操作員步驟用 outbox。設備包在 Resource Unit 後面，新增輸送帶只是加資料，不用改表。資料庫結構只透過 Flyway 改，整合測試在容器裡對真的 MySQL 和 ActiveMQ 跑。AI Copilot 在現場跑（Ollama，用 pgvector 做 RAG），它的工具只能排入一般的流程請求，碰不到硬體。'
    },
    challenges: [
      { en: 'The async wake-up path released the next pallet after one "empty" sensor reading, while the first check needed two stable readings. A brief false "empty" could have caused a collision. I moved the debounce counter into the flow context so both paths behave the same.', zh: '非同步喚醒那條路只看一次「空」就放下一個棧板，第一次檢查卻要連續兩次穩定讀值。只要一次短暫的假「空」，就可能撞上。我把防抖計數放進流程 context，讓兩條路的行為一致。' },
      { en: 'A second datasource bean quietly replaced the main one. One repository ran on the wrong database and the whole timeout path never worked, with no error at startup. Every injection now names its datasource explicitly.', zh: '第二個資料來源的 bean 悄悄取代了主要的那個，有一個 repository 一直連錯資料庫，整條逾時處理從沒動過，啟動時也沒報錯。現在每個注入都明確指定資料來源。' },
      { en: 'A migration passed on my freshly rebuilt local database and then crash-looped staging, because real run history still pointed at the deleted nodes. Now I release references first and test what each migration actually changed.', zh: '一個 migration 在剛重建的本機資料庫會過，到 staging 卻每次開機都崩潰，因為真實的執行紀錄還指著被刪掉的節點。現在我會先解除參照，並測試每個 migration 實際改了什麼。' }
    ],
    results: [
      { en: 'Running in production, built by me alone: four order-flow templates (two of them copied by migration), 104 migrations and 72 integration test classes.', zh: '已在正式環境運作，全部我一個人做：四條訂單流程範本（其中兩條用 migration 複製）、104 個 migration、72 個整合測試類別。' },
      { en: 'The AI Copilot is live. It answers with RAG and queues tasks through the normal flow path, and every chat is audited.', zh: 'AI Copilot 已上線，用 RAG 回答問題，透過一般的流程路徑排入任務，每次對話都有稽核紀錄。' },
      { en: 'The questions below are the ones I expect in an interview, with the trade-offs behind each choice.', zh: '下面是我預期面試會被問到的問題，以及每個選擇背後的取捨。' }
    ]
  },
  {
    id: 'highjump-integration',
    title: { en: 'HighJump WMS Integration: Gateway & Execution Layer', zh: 'HighJump WMS 導入：Gateway 與執行層' },
    summary: {
      en: 'We rolled out HighJump (Körber) WMS in an automated warehouse. It couldn\'t drive the AGVs, the sorter or the CAPS picking system, so we built two pieces around it: a gateway for business logic and order confirmation, and an execution layer that runs the equipment. Client details are left out.',
      zh: '我們在一個自動化倉儲導入 HighJump（Körber）WMS。它帶不動 AGV、分揀機和 CAPS 揀貨系統，所以我們在外面做了兩塊：gateway 處理商業邏輯和訂單確認，執行層負責控制設備。這頁不含客戶資訊。'
    },
    role: { en: 'Team member', zh: '團隊成員' },
    period: { en: '2021 — 2023', zh: '2021 — 2023' },
    status: { en: 'In production', zh: '已上線' },
    tech: ['SQL Server', 'T-SQL stored procedures', 'SQL CLR (C#)', 'HighJump WMS', 'EDI / FTP', 'REST APIs'],
    links: { demo: '', repo: '' },
    image: '',
    problem: {
      en: 'The warehouse ran on a vendor WMS, but it also had AGVs, a sorter, a CAPS picking system, e-commerce platforms, an ERP and EDI partners. HighJump\'s built-in functions couldn\'t handle that equipment, and HighJump itself can only call stored procedures. It can\'t call an API.',
      zh: '倉儲用的是原廠 WMS，但同時還有 AGV、分揀機、CAPS 揀貨系統、電商平台、ERP 和 EDI 夥伴。HighJump 內建的功能處理不了這些設備，而且它只能呼叫 stored procedure，不能呼叫 API。'
    },
    approach: {
      en: 'HighJump stays in charge of orders and inventory. Because it can only call stored procedures, the gateway lives in SQL Server. It handles business logic and order confirmation, builds XML or JSON in SQL, and calls outside APIs through C# CLR assemblies. All work goes through a job queue with status codes and retry counts, and every call is logged. The execution layer runs the equipment: sorter batches, chutes, CAPS picking, boxes and case IDs, ship IDs and labels. It sends finished cases back to HighJump.',
      zh: '訂單和庫存還是交給 HighJump。因為它只能呼叫 stored procedure，gateway 就做在 SQL Server 裡：處理商業邏輯和訂單確認，在 SQL 裡組好 XML 或 JSON，再透過 C# 的 CLR 組件呼叫外部 API。所有工作都經過有狀態碼、重試次數的 job queue，每次呼叫都有紀錄。執行層負責設備：分揀機批次、格口、CAPS 揀貨、箱子和箱號、出貨編號和標籤，完成的箱子再傳回 HighJump。'
    },
    challenges: [
      { en: 'Queue jobs were killed as deadlock victims (SQL Server error 1205) and then sat in a failed status, so their orders were stuck. I wrote a procedure that copies those jobs to an audit table and resets them so the scheduler runs them again.', zh: 'queue 裡的工作被 SQL Server 選成死結犧牲者（錯誤碼 1205），結束後就一直停在失敗狀態，訂單也卡住。我寫了一支程序，把這些工作先複製到稽核表，再重設讓排程重跑。' },
      { en: 'Re-closing a box or re-opening an order used to mean editing the database by hand. I wrote procedures so the floor team could do it safely and the same way every time.', zh: '重新封箱、重新開啟訂單，以前要手動改資料庫。我寫了程序，讓現場人員可以安全、每次都用同樣的方式處理。' }
    ],
    results: [
      { en: 'In production. HighJump stays close to standard. The gateway handles business logic, order confirmation and the AGV, e-commerce, ERP and EDI interfaces, and the execution layer runs sorting, picking and packing.', zh: '已上線。HighJump 維持接近標準版；gateway 處理商業邏輯、訂單確認，以及 AGV、電商、ERP、EDI 的介面；執行層負責分揀、揀貨和裝箱。' },
      { en: 'My part: the procedures that send finished cases and documents back to HighJump, the deadlock recovery for the job queue, case-ID control, and the box re-close and order re-open procedures.', zh: '我負責的部分：把完成的箱子和單據傳回 HighJump 的程序、job queue 的死結復原、箱號控制，以及重新封箱、重新開啟訂單的程序。' },
      { en: 'Keeping logic in the database was easy to maintain at first, but under load it caused performance problems. That\'s why my next system puts the logic in application code; see the automated warehouse control system.', zh: '邏輯放在資料庫一開始好維護，但量一大就出現效能問題。所以我下一套系統把邏輯放回應用程式，請看「自動化倉儲控制系統」。' }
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
