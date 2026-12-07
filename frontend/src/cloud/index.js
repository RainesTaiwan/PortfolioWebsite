// Part B (blueprint) notes: content/cloud/*.json, ordered by plan day.
const files = import.meta.glob('../../content/cloud/*.json', { eager: true, import: 'default' })
/** @type {any[]} */
export const topics = Object.values(files).sort((a, b) => a.day - b.day)
/** @type {Record<number, any>} */
export const topicByDay = Object.fromEntries(topics.map((t) => [t.day, t]))
