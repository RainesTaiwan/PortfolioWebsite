// Flashcards built from content/: used by the per-problem flashcards and the /flashcards review page.
// Card text is English (study preference). Every value from content is escaped before it goes into HTML.
import { esc, inline } from './md'

const RE = /\[\[c(\d+)::(.*?)(?:::(.*?))?\]\]/g

// One LeetCode problem → concept card, one cloze card per code blank, full-solution card (in that order).
export function problemCards(num, title, fc) {
  const blanks = [...fc.cloze.matchAll(RE)]
  const codeWith = (active, reveal) => {
    let out = ''
    let last = 0
    blanks.forEach((m, k) => {
      out += esc(fc.cloze.slice(last, m.index))
      const ans = m[2]
      const hint = m[3] || '?'
      if (k === active) out += reveal ? `<mark class="ans">${esc(ans)}</mark>` : `<mark class="blank">[ ${esc(hint)} ]</mark>`
      else out += esc(ans)
      last = m.index + m[0].length
    })
    return `<pre class="fcode">${out}${esc(fc.cloze.slice(last))}</pre>`
  }
  const concept = `<div class="concept"><b>Data structure:</b> ${esc(fc.ds)}<br><b>Core idea:</b> ${esc(fc.idea)}<pre class="diagram${/[┌│└]/.test(fc.diagram) ? ' boxes' : ''}">${esc(fc.diagram)}</pre></div>`
  const head = `<div class="q">LeetCode ${esc(num)}. ${esc(title)}</div>`
  return [
    { id: `lc-${num}-concept`, kind: 'Concept', front: head + '<p><b>Which data structure does this problem use, and why does the approach work?</b></p>', back: concept },
    ...blanks.map((b, k) => ({ id: `lc-${num}-c${k + 1}`, kind: `Code ${k + 1}/${blanks.length}`, front: head + concept + '<p><b>Fill in the blank:</b></p>' + codeWith(k, false), back: codeWith(k, true) })),
    { id: `lc-${num}-full`, kind: 'Full solution', front: head + '<p><b>Write the complete solution from memory, then flip to check.</b></p>', back: concept + `<pre class="fcode">${esc(fc.cloze.replace(RE, '$2'))}</pre>` }
  ]
}

// A pitfall → "what is the cause and the fix?" card. The id comes from the English title so it stays stable.
export function pitfallCard(p) {
  const slug = p.title.en.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return {
    id: `pit-${slug}`,
    kind: 'Pitfall',
    front: `<div class="q">${inline(p.title.en)}</div><p><b>Situation:</b> ${inline(p.situation.en)}</p><p><b>What did you do, and what would you do next time?</b></p>`,
    back: `<p><b>Action:</b> ${inline(p.action.en)}</p><p><b>Result:</b> ${inline(p.result.en)}</p><p><b>Next time:</b> ${inline(p.reflection.en)}</p>`
  }
}

// A plain question/answer card (Part B notes). Text may use `code` and **bold**.
export function qaCard(c) {
  return {
    id: `qa-${c.id}`,
    kind: 'Q&A',
    front: `<div class="q">${esc(c.title)}</div><p><b>${inline(c.q)}</b></p>`,
    back: `<p>${inline(c.a)}</p>`
  }
}
