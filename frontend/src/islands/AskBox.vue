<template>
  <div class="ask">
    <p v-if="!configured" class="panel hint">{{ ui.notConfigured }}</p>

    <template v-else>
      <div class="who">
        <template v-if="user">
          <span>{{ ui.signedIn }} <b>{{ user.email }}</b></span>
          <button class="link" @click="signOut">{{ ui.signOut }}</button>
        </template>
        <template v-else>
          <span class="hint">{{ gisFailed ? ui.gisFailed : ui.signInFirst }}</span>
        </template>
      </div>
      <div v-show="!user" ref="btn" class="gbtn"></div>

      <form class="q" @submit.prevent="ask">
        <label for="ask-q" class="lbl">{{ ui.question }}</label>
        <textarea id="ask-q" v-model="question" class="ninput area" rows="3" maxlength="500" :placeholder="ui.placeholder" :disabled="!user || busy"></textarea>
        <div class="row">
          <button class="nbtn primary" type="submit" :disabled="!user || busy || !question.trim()">
            <span v-if="busy" class="spin" aria-hidden="true"></span>{{ busy ? ui.asking : ui.ask }}
          </button>
          <span class="hint mono">{{ question.length }}/500</span>
        </div>
      </form>

      <div aria-live="polite">
        <p v-if="error" class="panel err">{{ error }}</p>
        <div v-if="result" class="panel ans">
          <p v-if="!result.found" class="hint">{{ ui.notFound }}</p>
          <p class="text">{{ result.answer }}</p>
          <template v-if="sources.length">
            <h3>{{ ui.sources }}</h3>
            <ol>
              <li v-for="s in sources" :key="s.url"><a :href="s.url">{{ s.title }}</a> <span class="hint mono">[{{ s.ns.join(', ') }}]</span></li>
            </ol>
          </template>
        </div>
      </div>
    </template>
  </div>
</template>

<script>
// Set at build time (GitHub Actions secrets → PUBLIC_* env vars). Both end up in the public JS:
// an OAuth client ID is meant to be public, and the API checks every token itself.
const CLIENT_ID = import.meta.env.PUBLIC_OAUTH_CLIENT_ID || ''
const API_URL = (import.meta.env.PUBLIC_ASK_API_URL || '').replace(/\/$/, '')

const UI = {
  en: {
    notConfigured: 'The Q&A is not connected on this build.',
    signInFirst: 'Sign in with Google to ask. Only the site owner\'s account is allowed.',
    gisFailed: 'Google sign-in could not load (blocked by the browser or offline).',
    signedIn: 'Signed in as', signOut: 'Sign out',
    question: 'Your question', placeholder: 'e.g. Why does LeetCode 11 move the shorter side?',
    ask: 'Ask', asking: 'Asking…', sources: 'Sources',
    notFound: 'Not in my notes:',
    e401: 'Your sign-in has expired or is not valid. Sign in again.',
    e403: 'This account is not allowed. The Q&A is limited to the site owner.',
    e503: 'The API is running, but sign-in is not set up on the server.',
    e422: 'The question must be 1 to 500 characters.',
    offline: 'The API is offline. It only runs while I\'m practising, to keep costs at zero.',
    other: (s) => `The API answered with an error (HTTP ${s}).`
  },
  zh: {
    notConfigured: '這個版本的網站沒有連上問答服務。',
    signInFirst: '用 Google 登入後才能問。只有網站擁有者的帳號可以使用。',
    gisFailed: 'Google 登入載入失敗（可能被瀏覽器擋住或沒有網路）。',
    signedIn: '已登入：', signOut: '登出',
    question: '你的問題', placeholder: '例如：Why does LeetCode 11 move the shorter side?',
    ask: '送出', asking: '查詢中…', sources: '來源',
    notFound: '筆記裡沒有這個答案：',
    e401: '登入已過期或無效，請重新登入。',
    e403: '這個帳號沒有權限。問答只開放給網站擁有者。',
    e503: 'API 有在執行，但伺服器上還沒有設定登入。',
    e422: '問題長度要在 1 到 500 字之間。',
    offline: 'API 目前沒有開。為了不產生費用，只有在我練習的時候才會開。',
    other: (s) => `API 回傳錯誤（HTTP ${s}）。`
  }
}

// Display only: the server does the real check (signature, audience, expiry, allowlist).
function readToken(jwt) {
  const b64 = jwt.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
  const json = decodeURIComponent(atob(b64).split('').map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0')).join(''))
  return JSON.parse(json)
}

let gisPromise = null
function loadGis() {
  if (window.google?.accounts?.id) return Promise.resolve()
  if (!gisPromise) {
    gisPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script')
      s.src = 'https://accounts.google.com/gsi/client'
      s.async = true
      s.onload = resolve
      s.onerror = reject
      document.head.appendChild(s)
    })
  }
  return gisPromise
}

export default {
  props: { lang: { type: String, default: 'en' } },
  data() {
    return { token: null, user: null, question: '', busy: false, error: '', result: null, gisFailed: false }
  },
  computed: {
    ui() { return UI[this.lang] || UI.en },
    configured() { return Boolean(CLIENT_ID && API_URL) },
    // Several chunks can come from the same page: show each page once, with all its citation numbers.
    sources() {
      const by = new Map()
      for (const s of this.result?.sources || []) {
        if (!by.has(s.url)) by.set(s.url, { url: s.url, title: s.title, ns: [] })
        by.get(s.url).ns.push(s.n)
      }
      return [...by.values()]
    }
  },
  async mounted() {
    if (!this.configured) return
    try {
      await loadGis()
      window.google.accounts.id.initialize({ client_id: CLIENT_ID, callback: this.onCredential })
      window.google.accounts.id.renderButton(this.$refs.btn, { theme: 'outline', size: 'large', locale: this.lang === 'zh' ? 'zh-TW' : 'en' })
    } catch {
      this.gisFailed = true
    }
  },
  methods: {
    onCredential(resp) {
      // The token stays in memory only: nothing is written to localStorage or cookies.
      this.token = resp.credential
      const p = readToken(this.token)
      this.user = { email: p.email, exp: p.exp }
      this.error = ''
    },
    signOut() {
      this.token = null
      this.user = null
      this.result = null
      window.google?.accounts?.id?.disableAutoSelect()
    },
    async ask() {
      const q = this.question.trim()
      if (!q || !this.token) return
      if (this.user.exp * 1000 < Date.now()) { this.signOut(); this.error = this.ui.e401; return }
      this.busy = true
      this.error = ''
      this.result = null
      try {
        const r = await fetch(API_URL + '/ask', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + this.token },
          body: JSON.stringify({ question: q })
        })
        if (r.ok) this.result = await r.json()
        else if (r.status === 401) { this.signOut(); this.error = this.ui.e401 }
        else this.error = this.ui['e' + r.status] || this.ui.other(r.status)
      } catch {
        // No CORS headers or no server: a deleted Cloud Run service lands here too.
        this.error = this.ui.offline
      } finally {
        this.busy = false
      }
    }
  }
}
</script>

<style scoped>
.ask { margin-top: 24px; max-width: 760px; }
.who { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; margin-bottom: 12px; }
.gbtn { min-height: 44px; margin-bottom: 16px; }
.q { display: grid; gap: 8px; }
.lbl { font-weight: 600; }
.area { width: 100%; min-height: 96px; padding: 10px 12px; font: 15px var(--font-sans); resize: vertical; }
.row { display: flex; gap: 12px; align-items: center; }
.panel { margin-top: 16px; padding: 14px 16px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface); }
.err { border-color: var(--n-bad); }
.ans .text { white-space: pre-wrap; }
.ans h3 { font-size: 15px; margin: 14px 0 6px; }
.ans ol { margin: 0; padding-left: 22px; }
.link { background: none; border: 0; padding: 0; color: var(--accent); cursor: pointer; font: inherit; text-decoration: underline; }
.spin { width: 14px; height: 14px; border: 2px solid rgb(255 255 255 / 0.4); border-top-color: #fff; border-radius: 50%; animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .spin { animation: none; } }
</style>
