// Lazy-load one problem's step module, so each page only ships the walkthrough it shows.
const stepFiles = import.meta.glob('./steps/[0-9]*.js')

export function loadSteps(num) {
  const f = stepFiles[`./steps/${num}.js`]
  return f ? f() : Promise.resolve(null)
}
