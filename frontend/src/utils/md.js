// Tiny Markdown renderer for the notes in frontend/content (authored in this repo).
// Supports: paragraphs, **bold**, `code`, [links](url), - / 1. lists, ``` fenced code blocks.
// All text is escaped first, so content can never inject HTML.

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
}

export function inline(text) {
  // Pull code spans out first so **bold** may wrap them, then escape and restore.
  const codes = []
  const masked = String(text).replace(/`([^`]+)`/g, (m, c) => {
    codes.push(`<code>${esc(c)}</code>`)
    return `\uE000${codes.length - 1}\uE000`
  })
  return esc(masked)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" rel="noopener" target="_blank">$1</a>')
    .replace(/\[([^\]]+)\]\((\/[^\s)]*)\)/g, '<a href="$2">$1</a>')
    .replace(/\uE000(\d+)\uE000/g, (m, n) => codes[Number(n)])
}

export function md(text) {
  const lines = String(text || '').replace(/\r\n/g, '\n').split('\n')
  const out = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (line.startsWith('```')) {
      const buf = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) buf.push(lines[i++])
      i++
      const body = buf.join('\n')
      // box-drawing diagrams need tight lines so the vertical borders connect
      out.push(`<pre${/[┌┐└┘│├┤┬┴]/.test(body) ? ' class="boxes"' : ''}><code>${esc(body)}</code></pre>`)
    } else if (/^\s*-\s+/.test(line)) {
      const items = []
      while (i < lines.length && /^\s*-\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*-\s+/, ''))
      out.push(`<ul>${items.map((x) => `<li>${inline(x)}</li>`).join('')}</ul>`)
    } else if (/^\s*\d+\.\s+/.test(line)) {
      const items = []
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+\.\s+/, ''))
      out.push(`<ol>${items.map((x) => `<li>${inline(x)}</li>`).join('')}</ol>`)
    } else if (line.trim() === '') {
      i++
    } else {
      const buf = []
      while (i < lines.length && lines[i].trim() !== '' && !lines[i].startsWith('```') && !/^\s*(-|\d+\.)\s+/.test(lines[i])) buf.push(lines[i++])
      out.push(`<p>${inline(buf.join(' '))}</p>`)
    }
  }
  return out.join('\n')
}
