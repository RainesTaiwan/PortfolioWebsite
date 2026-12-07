import { esc } from '../../utils/md'

export const L = (en, zh) => ({ en, zh })
export const E = { empty: L('(empty)', '（空）') }

export function cells(arr, clsFn, labelFn, lang = 'en') {
  if (!arr.length) return `<span class="empty">${E.empty[lang]}</span>`
  return arr
    .map((v, i) => `<div class="cell ${clsFn ? clsFn(v, i) : ''}">${labelFn ? `<small>${esc(labelFn(v, i))}</small>` : ''}${esc(v)}</div>`)
    .join('')
}

export function vstack(arr, topCls, lang = 'en') {
  if (!arr.length) return `<div class="vstack"><span class="empty">${E.empty[lang]}</span></div>`
  return `<div class="vstack">${arr.map((v, k) => `<div class="cell ${k === arr.length - 1 ? topCls : ''}">${esc(v)}</div>`).join('')}</div>`
}

export { esc }
