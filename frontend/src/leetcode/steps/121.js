import { L, cells, parseInts } from './helpers'

export function parse(t) {
  const prices = parseInts(t, { min: 1, max: 12, lo: 0, hi: 999 })
  if (!prices) return { error: L('Enter 1–12 prices from 0 to 999, e.g. 7,1,5,3,6,4', '請輸入 1–12 個 0 到 999 的價格，例如 7,1,5,3,6,4') }
  return { value: { prices } }
}

export function generate({ prices }) {
  const S = []
  let minPrice = prices[0]
  let buy = 0
  let best = 0
  let pair = null
  const snap = (o) => S.push(Object.assign({ prices, minPrice, buy, best, pair: pair && [...pair], today: null, done: false }, o))
  snap({ phase: L('Setup', '初始化'), lines: [2, 3], title: L(`min_price = ${minPrice}, best = 0`, `min_price = ${minPrice}，best = 0`), desc: L('The cheapest day so far is day 0. No trade yet, so the profit is 0.', '目前最便宜的是第 0 天。還沒交易，利潤是 0。'), formula: `min_price = prices[0]   # ${minPrice}\nbest = 0` })
  prices.forEach((price, i) => {
    const ph = L(`Day ${i}`, `第 ${i} 天`)
    if (price < minPrice) {
      minPrice = price
      buy = i
      snap({ phase: ph, lines: [4, 5, 6], today: i, title: L(`${price} is a new low → buy day moves to day ${i}`, `${price} 是新的最低價 → 買進日移到第 ${i} 天`), desc: L(`Selling today would make ${price} - ${price} = 0. A cheaper buy day is better for every future day, so the window's left edge jumps here.`, `今天賣的利潤是 ${price} - ${price} = 0。更便宜的買進日對之後每一天都比較好，所以視窗的左邊跳到這裡。`), formula: `min_price = min(min_price, ${price})   # ${minPrice}\nbest = max(${best}, ${price} - ${minPrice})   # ${best}` })
      return
    }
    const profit = price - minPrice
    const old = best
    if (profit > best) {
      best = profit
      pair = [buy, i]
    }
    snap({
      phase: ph, lines: [4, 5, 6], today: i,
      title: profit > old
        ? L(`Sell at ${price}: ${price} - ${minPrice} = ${profit} → new best`, `今天賣 ${price}：${price} - ${minPrice} = ${profit} → 新的最佳`)
        : L(`Sell at ${price}: ${price} - ${minPrice} = ${profit}, best stays ${best}`, `今天賣 ${price}：${price} - ${minPrice} = ${profit}，best 維持 ${best}`),
      desc: L(`The cheapest buy day before today is day ${buy} (${minPrice}).`, `今天以前最便宜的買進日是第 ${buy} 天（${minPrice}）。`),
      formula: `min_price = min(${minPrice}, ${price})   # ${minPrice}\nbest = max(${old}, ${price} - ${minPrice})   # ${best}`
    })
  })
  snap({ phase: L('End', '結束'), lines: [7], done: true, title: L(`return ${best}`, `回傳 ${best}`), desc: pair ? L(`Buy on day ${pair[0]} at ${prices[pair[0]]}, sell on day ${pair[1]} at ${prices[pair[1]]}.`, `第 ${pair[0]} 天用 ${prices[pair[0]]} 買，第 ${pair[1]} 天用 ${prices[pair[1]]} 賣。`) : L('No day makes money, so don\'t trade: 0.', '沒有任何一天能賺錢，所以不交易：0。'), formula: `return best   # ${best}` })
  return S
}

export function render(st, lang) {
  const row = cells(st.prices.map(String), (v, i) => {
    if (st.done && st.pair && (i === st.pair[0] || i === st.pair[1])) return 'done'
    if (i === st.today) return 'nxt'
    if (i === st.buy) return 'cur'
    if (st.today !== null && i > st.today) return 'dim'
    return ''
  }, (v, i) => (i === st.buy ? `buy ${i}` : i === st.today ? `today ${i}` : i), lang)
  return `<div class="row"><b>prices</b><div class="cells">${row}</div></div>`
    + `<div class="row"><b>min_price</b><div class="cells"><div class="cell cur">${st.minPrice}</div></div></div>`
    + `<div class="row"><b>best</b><div class="cells"><div class="cell ${st.done ? 'done' : ''}">${st.best}</div></div></div>`
}

export const legend = [
  ['cur', L('Buy day (cheapest so far)', '買進日（目前最便宜）')],
  ['nxt', L('Today', '今天')],
  ['done', L('Best buy and sell', '最佳的買和賣')]
]
