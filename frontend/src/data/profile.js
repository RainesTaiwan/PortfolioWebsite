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
    { en: 'Brought AI (RAG) into a warehouse system', zh: '把 AI（RAG）導入倉儲系統' },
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

// 經歷與技能：來源是使用者本人的履歷（2026-12-14）。沒有證據的形容詞和數字已刪掉。
// 獨立顧問那段的技術細節已對照自動化倉儲專案的程式碼。
// 格式：{ company, role, period, highlights: [], tech: [] }
export const experience = [
  {
    company: { en: 'Independent', zh: '獨立接案' },
    role: { en: 'System Architect / Consultant', zh: '系統架構師／顧問' },
    period: { en: 'Sep 2024 – Present', zh: '2024/09 – 至今' },
    highlights: [
      { en: 'Built the control system for an automated warehouse as the sole developer, with Java 17, Spring Boot 3 and Vue 3.', zh: '一人開發自動化倉儲的控制系統，使用 Java 17、Spring Boot 3、Vue 3。' },
      { en: 'Integrated PLCs, AMRs and robotic arms. Wrote the layer that turns raw PLC register values into equipment status.', zh: '串接 PLC、AMR 和機械手臂，寫了把 PLC 暫存器數值轉成設備狀態的轉換層。' },
      { en: 'Built a node-based flow engine: hardware status events go through ActiveMQ (JMS), and live dashboard state is kept in Redis.', zh: '建立以節點為單位的流程引擎：設備狀態事件走 ActiveMQ（JMS），即時儀表板狀態存在 Redis。' },
      { en: 'Database changes go only through Flyway migrations. Integration tests run against real MySQL and ActiveMQ with Testcontainers.', zh: '資料庫結構只能透過 Flyway migration 修改；整合測試用 Testcontainers 跑真的 MySQL 和 ActiveMQ。' },
      { en: 'Connected the warehouse system to an on-premise LLM copilot (RAG) that answers warehouse questions.', zh: '把倉儲系統接上地端 LLM 助理（RAG），回答倉儲作業問題。' }
    ],
    tech: ['Java 17', 'Spring Boot 3', 'Vue 3', 'ActiveMQ', 'Redis', 'MySQL', 'Flyway', 'Testcontainers', 'Ollama', 'pgvector']
  },
  {
    company: { en: 'eslite', zh: '誠品' },
    role: { en: 'Software Maintenance Lead', zh: '軟體維運主管' },
    period: { en: 'Apr 2022 – Mar 2024', zh: '2022/04 – 2024/03' },
    highlights: [
      { en: 'Defined SLIs and SLOs together with business and engineering teams.', zh: '和業務、工程團隊一起定義 SLI 和 SLO。' },
      { en: 'Set up monitoring and alerting metrics so problems are found earlier.', zh: '建立監控和告警指標，讓問題更早被發現。' },
      { en: 'Reviewed and checked the unit, feature and integration tests of every team deliverable before it went to production.', zh: '團隊每項交付上線前，審查並驗證單元、功能和整合測試。' },
      { en: 'Led requirement interviews across departments and turned operational needs into system designs.', zh: '主持跨部門需求訪談，把現場作業需求轉成系統設計。' }
    ],
    tech: ['SLI / SLO', 'Monitoring', 'Testing']
  },
  {
    company: { en: 'eslite', zh: '誠品' },
    role: { en: 'Senior Software Engineer', zh: '資深軟體工程師' },
    period: { en: 'Jan 2021 – Apr 2022', zh: '2021/01 – 2022/04' },
    highlights: [
      { en: 'Ran production container workloads on Kubernetes and Docker Swarm.', zh: '在正式環境用 Kubernetes 和 Docker Swarm 運行容器服務。' },
      { en: 'Moved separate microservices onto one Kubernetes setup and standardized deployments with 12-factor app principles.', zh: '把分散的微服務整合到同一套 Kubernetes，並用 12-factor app 原則統一部署方式。' },
      { en: 'Integrated logistics APIs: Shopee, FamilyMart and Black Cat.', zh: '串接物流 API：蝦皮、全家、黑貓。' }
    ],
    tech: ['Kubernetes', 'Docker Swarm', 'Microservices', 'REST APIs']
  },
  {
    company: { en: 'eslite', zh: '誠品' },
    role: { en: 'Software Engineer', zh: '軟體工程師' },
    period: { en: 'Apr 2019 – Jan 2021', zh: '2019/04 – 2021/01' },
    highlights: [
      { en: 'Rewrote a monolithic VB WinForms application as C# microservices.', zh: '把單體的 VB WinForms 程式重寫成 C# 微服務。' },
      { en: 'Packaged the new services with Docker and added them to the CI/CD pipeline.', zh: '用 Docker 打包新服務，並接上 CI/CD 流程。' },
      { en: 'Fixed data mismatches between the WMS and ERP by redesigning the transaction flow for eventual consistency.', zh: '重新設計交易流程，採用最終一致性，解決 WMS 和 ERP 資料不一致的問題。' }
    ],
    tech: ['C#', 'Docker', 'CI/CD', 'SQL Server']
  },
  {
    company: 'Kantar',
    role: { en: 'Software Engineer', zh: '軟體工程師' },
    period: { en: 'Jun 2018 – Feb 2019', zh: '2018/06 – 2019/02' },
    highlights: [
      { en: 'Handled daily system issues and tuned SQL query performance.', zh: '處理每日系統問題，調整 SQL 查詢效能。' },
      { en: 'Wrote SOPs for fixing database issues so they could be resolved faster.', zh: '撰寫資料庫問題處理 SOP，讓問題能更快排除。' }
    ],
    tech: ['SQL']
  }
]

export const education = [
  {
    school: { en: 'Feng Chia University', zh: '逢甲大學' },
    degree: { en: 'B.S., Industrial Engineering', zh: '工業工程學系' },
    period: '2010 – 2015'
  }
]

// 格式：{ group, items: [] }
export const skills = [
  { group: { en: 'Backend', zh: '後端' }, items: ['Java 17', 'Spring Boot 3', 'C#', 'Python', 'FastAPI', 'REST APIs', 'Microservices'] },
  { group: { en: 'Frontend', zh: '前端' }, items: ['Vue 3', 'Vite', 'TypeScript', 'JavaScript', 'Astro'] },
  { group: { en: 'Architecture', zh: '架構' }, items: ['Event-driven architecture', 'ActiveMQ (JMS)', 'Redis', 'Flow engine', '12-factor app'] },
  { group: { en: 'Data', zh: '資料' }, items: ['MySQL', 'SQL Server', 'Flyway', 'pgvector'] },
  { group: { en: 'Cloud & DevOps', zh: '雲端與 DevOps' }, items: ['Docker', 'Kubernetes', 'GCP', 'Cloud Run', 'GitHub Actions', 'GitLab CI/CD', 'Testcontainers', 'SLI / SLO'] },
  { group: { en: 'AI', zh: 'AI' }, items: ['RAG', 'Vertex AI (Gemini)', 'Ollama', 'Spring AI'] },
  { group: { en: 'Domain', zh: '領域' }, items: ['WMS / WCS', 'PLC', 'AMR / AGV', 'Robotic arms'] }
]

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
    period: { en: 'Jul 2025 – Aug 2026', zh: '2025/07 – 2026/08' },
    status: { en: 'In production', zh: '已上線' },
    tech: ['Java 17', 'Spring Boot 3', 'MySQL', 'Flyway', 'ActiveMQ (JMS)', 'Testcontainers', 'Vue 3', 'Docker', 'Spring AI', 'Ollama', 'pgvector'],
    links: { demo: '', repo: '' },
    star: {
      situation: {
        en: 'An automated pallet warehouse where every order crosses conveyors (PLC), a robot arm, RFID readers, AGVs and operator confirmations. Each device answers asynchronously and can be late, wrong or offline, and a mistake moves a real pallet.',
        zh: '一座自動化棧板倉儲，每張訂單都要經過輸送帶（PLC）、機械手臂、RFID、AGV 和操作員確認。每個設備都是非同步回應，可能延遲、出錯或離線，而出錯會搬動真的棧板。'
      },
      task: {
        en: 'As the only developer, I had to design, build, test and deploy the control system: logic I could trace step by step, that stayed safe when timing went wrong, and that could take new order types and devices without a rewrite. The client also wanted AI help without any data leaving the site.',
        zh: '我是唯一的開發者，要負責設計、實作、測試和部署整套控制系統：每一步都追得到、時序亂掉也不會出事、加新訂單類型和新設備不用重寫。客戶還希望導入 AI，但資料不能出廠。'
      },
      action: [
        { en: '**One router, not many.** I made a single node-end consumer the only place that decides which step runs next. Executors only report "done", and that signal goes out after the database commit. Why: when a pallet is in the wrong place, there is exactly one place to look, and no message ever describes data that was rolled back.', zh: '**只有一個地方決定下一步。** 我讓 node-end consumer 成為唯一決定下一個節點的地方，executor 只回報「做完了」，而且等資料庫 commit 之後才送出。為什麼：棧板跑錯位置時只有一個地方要查，也不會有訊息在描述已經 rollback 的資料。' },
        { en: '**Flows and devices as data.** Flows are templates in MySQL, and devices sit behind Resource Units, so a new conveyor or order type is new rows, not new code. The schema only changes through Flyway. Why: every change is a reviewable migration, and I copied two of the four order flows by migration instead of rebuilding them.', zh: '**流程和設備都是資料。** 流程是 MySQL 裡的範本，設備包在 Resource Unit 後面，所以新增輸送帶或訂單類型是加資料，不是改程式。資料庫結構只透過 Flyway 改。為什麼：每個變更都是可以審查的 migration，四條訂單流程裡有兩條就是用 migration 複製出來的。' },
        { en: '**Operator steps that can\'t get lost.** A button press can arrive at any time, so operator steps wait with a timeout and send their "done" signal through an outbox. Why: if the message broker is briefly down, the signal is still in the database and is sent later.', zh: '**操作員步驟不會遺失。** 按鈕隨時可能被按下，所以操作員步驟會帶逾時等待，「做完了」的訊號走 outbox。為什麼：訊息佇列短暫掛掉時，訊號還在資料庫裡，之後會補送。' },
        { en: '**Tests against the real thing.** Integration tests run against real MySQL and ActiveMQ in containers, not mocks. This is how I found and fixed three bugs that mocks would have hidden: an async wake-up path that released the next pallet after one "empty" sensor reading (I moved the debounce counter into the flow context so both paths need two stable readings), a second datasource bean that silently pointed one repository at the wrong database (every injection now names its datasource), and a migration that passed on a fresh database but crash-looped staging because run history still pointed at deleted nodes (I now release references first and test what each migration changed).', zh: '**對真的環境測試。** 整合測試在容器裡對真的 MySQL 和 ActiveMQ 跑，不用 mock。我靠這個找到並修好三個 mock 會藏住的錯：非同步喚醒只看一次「空」就放下一個棧板（我把防抖計數放進流程 context，兩條路都要連續兩次穩定讀值）；第二個資料來源的 bean 讓一個 repository 悄悄連錯資料庫（現在每個注入都明確指定資料來源）；一個 migration 在新資料庫會過、到 staging 卻每次開機崩潰，因為執行紀錄還指著被刪掉的節點（現在我先解除參照，並測試每個 migration 實際改了什麼）。' },
        { en: '**AI that can\'t touch the hardware.** The client didn\'t allow data to leave the site, so the AI Copilot runs on site (Ollama, with RAG over pgvector). Its tools can only queue a normal flow request, which then goes through the same router and checks as any other order. Why: the AI can help, but it never drives a device directly.', zh: '**AI 碰不到硬體。** 客戶不允許資料出廠，所以 AI Copilot 在現場跑（Ollama，用 pgvector 做 RAG）。它的工具只能排入一般的流程請求，之後跟其他訂單一樣經過同一個 router 和同樣的檢查。為什麼：AI 可以幫忙，但絕不直接控制設備。' }
      ],
      result: [
        { en: 'Took the control system into production, measured by four order-flow templates, 104 migrations and 72 integration test classes, by building it alone on a single-router flow engine with container-based tests.', zh: '把控制系統做到正式上線，成果是四條訂單流程範本、104 個 migration、72 個整合測試類別，做法是一個人以單一 router 的流程引擎加上容器化整合測試完成。' },
        { en: 'Launched an on-site AI Copilot, measured by every chat being audited and every action going through the normal flow path, by limiting its tools to queuing flow requests.', zh: '上線地端 AI Copilot，每次對話都有稽核紀錄、每個動作都走一般流程路徑，做法是把它的工具限制成只能排入流程請求。' }
      ],
      reflection: {
        en: 'One conveyor\'s "pallet in position" signal was unreliable: the pallet had arrived, but the sensor matched the in-position pattern only once and then stayed on a value that matched neither "in position" nor "has pallet", so the step timed out after 300 seconds. I worked around it with a fixed 15-second delay after the move instead of finding the cause. If I did it again, I\'d read the PLC ladder logic first to find that conveyor\'s real in-position bit, because a fixed delay hides the problem and has to be added again for every conveyor that behaves the same way.',
        zh: '有一段輸送帶的「棧板到位」訊號不可靠：棧板其實已經到了，感測器只對上一次到位的格式，之後就停在一個既不是「到位」也不是「有棧板」的值，結果這一步等了 300 秒逾時。當時我在移動指令後改成固定等 15 秒繞過去，沒有查出原因。如果重來一次，我會先看 PLC 的階梯圖，找出那段輸送帶真正的到位 bit，因為固定延遲只是把問題藏起來，每遇到一段同樣的輸送帶就要再加一次。'
      }
    },
    image: ''
  },
  {
    id: 'highjump-integration',
    title: { en: 'HighJump WMS Integration: Gateway & Execution Layer', zh: 'HighJump WMS 導入：Gateway 與執行層' },
    summary: {
      en: 'We rolled out HighJump (Körber) WMS in an automated warehouse. It couldn\'t drive the AGVs, the sorter or the CAPS picking system, so we built two pieces around it: a gateway for business logic and order confirmation, and an execution layer that runs the equipment. Client details are left out.',
      zh: '我們在一個自動化倉儲導入 HighJump（Körber）WMS。它帶不動 AGV、分揀機和 CAPS 揀貨系統，所以我們在外面做了兩塊：gateway 處理商業邏輯和訂單確認，執行層負責控制設備。這頁不含客戶資訊。'
    },
    role: { en: 'Team member', zh: '團隊成員' },
    period: { en: '2021 – 2023', zh: '2021 – 2023' },
    status: { en: 'In production', zh: '已上線' },
    tech: ['SQL Server', 'T-SQL stored procedures', 'SQL CLR (C#)', 'HighJump WMS', 'EDI / FTP', 'REST APIs'],
    links: { demo: '', repo: '' },
    star: {
      situation: {
        en: 'HighJump WMS was too rigid for the warehouse\'s AGVs, sorter and CAPS picking, and it can only call stored procedures, not APIs.',
        zh: 'HighJump WMS 太死，處理不了倉儲的 AGV、分揀機和 CAPS 揀貨，而且它只能呼叫 stored procedure，不能呼叫 API。'
      },
      task: {
        en: 'The team built a gateway in SQL Server and an execution layer around it. As a team member, I owned four pieces of it, below.',
        zh: '團隊在外面做了 SQL Server 裡的 gateway 和執行層。我是團隊成員，負責其中四塊，寫在下面。'
      },
      action: [
        { en: '**Recovering deadlocked jobs.** During testing, a physical flow on the floor didn\'t finish. Tracing it back, I found queue jobs that SQL Server had killed as deadlock victims, left in a failed status. An automated warehouse handles exceptions by recovering first and investigating later, and floor staff dealing with an exception can\'t touch the database. Each order can also only run once, because the ERP may send the same order twice. So the floor follows its exception process, resets the equipment and issues a new order, and the system has to keep the evidence itself. I wrote `JobQ_DeathClear`: it finds today\'s and yesterday\'s jobs that failed on a deadlock (at most 10 per status code), copies the full rows to an audit database, then resets their status.', zh: '**復原死結的工作。** 測試期間，現場的實體流程沒有跑完，回頭查才發現 queue 裡的工作被 SQL Server 選成死結犧牲者，停在失敗狀態。自動倉處理異常的原則是先復歸、後處理，現場人員處理異常時也不可能進資料庫操作。而且一張單只能做一次，因為 ERP 有可能重複發單。所以現場照異常流程處理、設備復歸後開新的單，系統則要自己留下證據。我寫了 `JobQ_DeathClear`：找出今天和昨天因死結失敗的工作（每種狀態碼最多 10 筆），先整筆複製到稽核資料庫，再重設它們的狀態。' },
        { en: '**Sending results back to HighJump.** Because HighJump can only call stored procedures, I wrote the procedures that upload finished cases and documents back to it, so it stays the record of orders and inventory.', zh: '**把結果傳回 HighJump。** 因為 HighJump 只能呼叫 stored procedure，我寫了把完成的箱子和單據上傳回去的程序，讓它繼續當訂單和庫存的主要紀錄。' },
        { en: '**Case-ID control.** I built the case-ID control for the boxes the execution layer packs.', zh: '**箱號控制。** 我做了執行層裝箱時用的箱號控制。' },
        { en: '**Replacing hand edits with procedures.** Re-closing a box or re-opening an order used to mean editing the database by hand. I wrote procedures for both, so the floor team could do it safely and the same way every time.', zh: '**用程序取代手動改資料庫。** 重新封箱、重新開啟訂單，以前要手動改資料庫。我把這兩件事寫成程序，讓現場人員可以安全、每次都用同樣的方式處理。' }
      ],
      result: [
        { en: 'Went live with HighJump kept close to standard, by moving equipment and partner interfaces into the gateway and execution layer.', zh: '上線時 HighJump 維持接近標準版，做法是把設備和外部介面放進 gateway 和執行層。' },
        { en: 'Caught the deadlock problem during testing, before go-live; every deadlocked job is kept in an audit table. Box re-close and order re-open no longer need hand edits.', zh: '死結問題在測試期間、上線前就抓到，每筆死結的工作都保留在稽核表；重新封箱、重新開啟訂單不再需要手動改資料庫。' }
      ],
      reflection: {
        en: 'Logic in the database was easy to maintain at first, but when large batches of SKUs and orders came down it caused deadlocks and write-back errors. If I did it again, I\'d put business logic in application code, as I did in my next system.',
        zh: '邏輯放在資料庫一開始好維護，但大量 SKU 和訂單下放時，就造成死結和資料回衝異常。如果重來一次，我會把商業邏輯放在應用程式，就像我下一套系統的做法。'
      }
    },
    image: ''
  },
  {
    id: 'pkm-ai',
    title: 'PKM AI',
    summary: {
      en: 'A Q&A assistant on Google Cloud that answers from my own study notes and cites where each answer came from. I am building it in public, one lesson at a time.',
      zh: '在 Google Cloud 上做的問答助理，用我自己的學習筆記回答，並附上出處。我一堂課一堂課公開地做。'
    },
    role: { en: 'Solo: design, build, deploy', zh: '一人開發：設計、實作、部署' },
    period: { en: 'Dec 2026 to now', zh: '2026/12 至今' },
    status: { en: 'In progress', zh: '進行中' },
    tech: ['Python', 'FastAPI', 'Cloud Run', 'GitHub Actions', 'Workload Identity Federation', 'Secret Manager', 'Vertex AI'],
    links: { demo: '', repo: 'https://github.com/RainesTaiwan/pkm-ai' },
    image: '',
    problem: {
      en: 'My notes are spread across a lot of Markdown and PDF files. I want to ask a question and get an answer based on my own notes, with the source. I also want to build it the way a real production service on Google Cloud should be built.',
      zh: '我的筆記散在很多 Markdown 和 PDF 檔裡。我想直接問問題，拿到根據自己筆記的回答和出處，而且要照正式上線的服務該有的標準，在 Google Cloud 上做。'
    },
    approach: {
      en: 'A FastAPI service on Cloud Run, deployed by GitHub Actions. CI logs in with Workload Identity Federation, so there is no service-account key anywhere. The service runs as its own least-privilege account, rejects unauthenticated requests, runs at most one instance and reads its secrets from Secret Manager. Retrieval so far is a prototype outside the repo: Markdown notes split by heading, embedded with Vertex AI, ranked by cosine similarity.',
      zh: 'FastAPI 服務放在 Cloud Run，用 GitHub Actions 部署。CI 用 Workload Identity Federation 登入，所以任何地方都沒有服務帳號金鑰。服務用自己的最小權限帳號執行，不接受沒驗證的請求，最多一台，密鑰從 Secret Manager 讀。檢索目前還是 repo 外的原型：Markdown 筆記依標題切段，用 Vertex AI 轉成向量，再用餘弦相似度排序。'
    },
    challenges: [
      { en: 'The deploy failed with "act as service account". The deployer also needed the Service Account User role on the Compute Engine default service account.', zh: '部署失敗，錯誤是「act as service account」。原來部署帳號還需要對 Compute Engine 預設服務帳號有 Service Account User 權限。' },
      { en: 'The embedding model returned 404 on the global endpoint. I tried each region, found the ones that serve it, and pinned one. A fallback had been hiding the 404, so now it only kicks in on a 400.', zh: 'embedding 模型在 global 端點回 404。我一個區域一個區域試，找到有提供的再固定下來。原本有個備援把 404 蓋掉了，現在只在 400 時才會啟動。' },
      { en: 'A workflow failed with zero jobs. The run annotations showed a YAML error from preview text I had pasted into the file by mistake. Reading the log was faster than guessing.', zh: '有一次 workflow 一個 job 都沒跑就失敗。執行紀錄的 Annotations 寫得很清楚：我不小心把預覽畫面的文字貼進檔案，造成 YAML 語法錯誤。直接看紀錄比用猜的快。' }
    ],
    results: [
      { en: 'Push to main runs the tests and deploys to Cloud Run, with no long-lived credentials in the repo or in CI.', zh: '推到 main 就會跑測試、部署到 Cloud Run，repo 和 CI 裡都沒有長期憑證。' },
      { en: 'Access control works: a request without credentials gets 403, and the service reads its secret from Secret Manager at runtime.', zh: '存取控制有效：沒帶憑證的請求拿到 403，服務在執行時從 Secret Manager 讀到密鑰。' },
      { en: 'Next: Q&A over this site\'s notes with citations, signed in and only for me.', zh: '下一步：用這個網站的筆記做附出處的問答，要登入，只有我能用。' }
    ]
  }
]

// 專案區額外的卡片：直接連到外部頁面（不產生案例頁，也不進簡報）。
export const projectLinks = [
  {
    id: 'road-to-an-offer',
    title: { en: 'Road to an Offer: Learning Map', zh: '求職之路：學習地圖' },
    summary: {
      en: 'My plan to get an offer, done in public: Python and LeetCode with interactive notes and flashcards, GCP and a cloud AI project, system design and interview prep, and the mistakes I made along the way.',
      zh: '我為了拿到 offer 的計畫，公開進行：Python 和 LeetCode（有互動解說和閃卡）、GCP 和雲端 AI 專案、系統設計和面試準備，還有一路上踩到的坑。'
    },
    role: { en: 'Learning log', zh: '學習紀錄' },
    period: '2026–2027',
    tech: ['Python', 'LeetCode', 'GCP', 'RAG'],
    image: '',
    href: '/journey',
    cta: { en: 'Open the learning map →', zh: '打開學習地圖 →' }
  }
]
