import { createApp } from 'vue'
import App from './App.vue'
import { t } from './utils/i18n'
import { UI } from './utils/ui'
import './styles/base.css'
import './styles/notes.css'

const app = createApp(App)
// $t({ en, zh } | string) and $u('uiKey') re-render when the language changes (i18n is reactive)
app.config.globalProperties.$t = t
app.config.globalProperties.$u = (key) => t(UI[key])
app.mount('#app')
