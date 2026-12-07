// History API routing (clean URLs like /leetcode/20).
// Azure Static Web Apps serves index.html for unknown paths (staticwebapp.config.json → navigationFallback),
// so a refresh or a shared link on any route still loads the app.
//
//   /                     home (in-page anchors: /#projects, /#contact …)
//   /journey              Road to an Offer learning map
//   /leetcode             LeetCode visual notes; /leetcode/<num> one problem
//   /pitfalls             pitfalls hit while studying
//   /projects/<id>        project case study
//   /present              interview deck; /present/<id> one project's slides
//   anything else         not found

const VIEWS = { projects: 'project', present: 'present', journey: 'journey', leetcode: 'leetcode', pitfalls: 'pitfalls' }

export function parsePath(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/' || path === '/index.html') return { name: 'home', id: '' }
  const m = path.match(/^\/(projects|present|journey|leetcode|pitfalls)(?:\/([\w-]+))?$/)
  if (!m) return { name: 'notfound', id: '' }
  return { name: VIEWS[m[1]], id: m[2] || '' }
}

// Old URLs that were shared before clean routing: #/leetcode/20, /leetcode/20.html, /learn/
export function legacyRedirect(loc) {
  if (loc.hash.startsWith('#/')) return loc.hash.slice(1)
  const old = {
    '/learn': '/journey',
    '/learn/index.html': '/journey',
    '/leetcode/index.html': '/leetcode',
    '/leetcode/pitfalls.html': '/pitfalls'
  }
  const path = loc.pathname.replace(/\/+$/, '')
  if (old[path]) return old[path]
  const m = path.match(/^\/leetcode\/(\d+)\.html$/)
  return m ? `/leetcode/${m[1]}` : null
}

export function navigate(to) {
  window.history.pushState({}, '', to)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

// Send same-origin <a href="/..."> clicks through pushState instead of a full page load.
export function interceptLinks(e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  const a = e.target.closest && e.target.closest('a[href]')
  if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return
  const url = new URL(a.getAttribute('href'), window.location.href)
  if (url.origin !== window.location.origin) return
  // Same page, only the #anchor differs: let the browser scroll natively.
  if (url.pathname === window.location.pathname && url.hash) return
  e.preventDefault()
  navigate(url.pathname + url.search + url.hash)
}
