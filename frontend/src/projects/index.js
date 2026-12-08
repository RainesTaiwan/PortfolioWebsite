// Extra project content (architecture diagram, interview deep dive, wiki terms): content/projects/<id>.json
const files = import.meta.glob('../../content/projects/*.json', { eager: true, import: 'default' })
/** @type {Record<string, any>} */
export const projectExtras = Object.fromEntries(Object.values(files).map((x) => [x.id, x]))
