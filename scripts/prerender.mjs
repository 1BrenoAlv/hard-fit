import { readFile, rm, writeFile } from 'node:fs/promises'

const templatePath = new URL('../dist/index.html', import.meta.url)
const serverBundlePath = new URL(
  '../.prerender/entry-server.js',
  import.meta.url,
)
const serverOutputDirectory = new URL('../.prerender/', import.meta.url)

const template = await readFile(templatePath, 'utf8')
const { render } = await import(serverBundlePath)
const appHtml = render()
const rootPlaceholder = '<div id="root"></div>'

if (!template.includes(rootPlaceholder)) {
  throw new Error('Não foi possível localizar o elemento raiz para o prerender.')
}

const prerenderedPage = template.replace(
  rootPlaceholder,
  `<div id="root">${appHtml}</div>`,
)

await writeFile(templatePath, prerenderedPage)
await rm(serverOutputDirectory, { recursive: true, force: true })
