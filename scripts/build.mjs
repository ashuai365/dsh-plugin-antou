import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = file => fs.readFileSync(path.join(root, file), 'utf8')

function component(name) {
  const src = read('design/components/' + name + '.html')
  const styles = [...src.matchAll(/<style>([\s\S]*?)<\/style>/gi)].map(m => m[1]).join('\n')
  const body = src.replace(/<style>[\s\S]*?<\/style>/gi, '')
  return { body, styles }
}

const sidebar = component('sidebar')
const topbar = component('topbar')

function fill(template, vars) {
  return template.replace(/\{\{\s*(\w+)\s*\|\s*([^}]*?)\s*\}\}/g, (_, key, fallback) => (
    vars[key] !== undefined ? vars[key] : fallback.trim()
  ))
}

function expandComponents(html) {
  let out = html.replace(/<c-sidebar\s+active="([^"]*)"\s*><\/c-sidebar>/g, (_, active) => (
    fill(sidebar.body, { active })
  ))
  out = out.replace(/<c-topbar\s+([^>]*?)\s*><\/c-topbar>/g, (_, attrs) => {
    const vars = {}
    for (const match of attrs.matchAll(/([a-zA-Z-]+)="([^"]*)"/g)) vars[match[1]] = match[2]
    return fill(topbar.body, vars)
  })
  return out
}

function shadowCss(css) {
  return css
    .replace(/:root\b/g, ':host')
    // tokens.css 的主题块写作 [data-theme="tech"]，shadow 里要落到宿主上
    .replace(/(^|[\s,{}>+~])\[data-theme="([^"]+)"\]/gm, '$1:host([data-theme="$2"])')
    .replace(/html\[data-([a-z-]+)="([^"]*)"\]/g, ':host([data-$1="$2"])')
    .replace(/(^|[\s,{}>+~])html(?=[\s,{:.])/gm, '$1:host')
    .replace(/(^|[\s,{}>+~])body(?=[\s,{:.])/gm, '$1:host')
}

function parsePage(file) {
  const src = read('design/' + file)
  const match = src.match(/<body[^>]*>([\s\S]*)<\/body>/i)
  if (!match) throw new Error('no <body> in ' + file)
  let html = match[1]
  const styles = [...html.matchAll(/<style>([\s\S]*?)<\/style>/gi)].map(m => m[1]).join('\n')
  html = html.replace(/<style>[\s\S]*?<\/style>/gi, '')
  html = html.replace(/<script[\s\S]*?<\/script>/gi, '')
  html = expandComponents(html).replace(/icons\.svg#/g, '#')
  return { html: html.trim(), css: shadowCss(styles) }
}

const OVERRIDES = `
:host {
  display: block;
  height: 100%;
  min-height: 0;
  overflow: hidden;
}
.antou-root {
  height: 100%;
  min-height: 0;
}
.antou-host {
  height: 100%;
}
.shell {
  height: 100%;
  min-height: 0;
}
.sidebar {
  height: 100%;
  min-height: 0;
}
.main {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
}
.ed-body {
  min-height: 160px;
  outline: none;
}
.ed-body:focus {
  outline: none;
}
[contenteditable="true"] {
  outline: none;
}
.antou-editable:empty::before {
  content: attr(data-placeholder);
  color: var(--color-faint);
}
.antou-modal {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgb(0 0 0 / 0.34);
  backdrop-filter: blur(2px);
}
.antou-sheet {
  width: min(420px, 100%);
  display: grid;
  gap: 14px;
  padding: 22px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  background: var(--color-surface-solid);
  box-shadow: var(--shadow-lg);
  color: var(--color-text);
}
.antou-sheet h3 {
  margin: 0;
  font-family: var(--font-sans);
  font-size: var(--text-lg);
  font-weight: 600;
}
.antou-sheet label {
  display: grid;
  gap: 6px;
  color: var(--color-muted);
  font-size: var(--text-sm);
}
.antou-sheet input,
.antou-sheet select,
.antou-sheet textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--color-line-strong);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
  font-size: var(--text-sm);
}
.antou-sheet textarea {
  resize: vertical;
}
.antou-sheet input:focus,
.antou-sheet select:focus,
.antou-sheet textarea:focus {
  border-color: var(--color-text);
  outline: none;
}
.am-foot {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 4px;
}
.antou-btn {
  min-height: 36px;
  padding: 0 16px;
  border: 1px solid var(--color-line-strong);
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
  font-size: var(--text-sm);
  cursor: pointer;
}
.antou-btn:hover {
  border-color: var(--color-text);
}
.antou-btn-dark {
  border-color: var(--color-primary);
  background: var(--color-primary);
  color: var(--color-primary-ink);
}
.antou-toast {
  position: fixed;
  left: 50%;
  bottom: 28px;
  z-index: 95;
  transform: translate(-50%, 10px);
  padding: 10px 16px;
  border-radius: var(--radius-full);
  background: var(--color-text);
  color: var(--color-bg);
  font-size: var(--text-sm);
  opacity: 0;
  pointer-events: none;
  transition: opacity 160ms ease, transform 160ms ease;
}
.antou-toast.is-on {
  opacity: 1;
  transform: translate(-50%, 0);
}
.antou-focus {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 92;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-full);
  background: var(--color-surface-solid);
  box-shadow: var(--shadow-md);
  font-size: var(--text-sm);
}
.antou-focus button {
  border: 0;
  background: none;
  color: var(--color-muted);
  font: inherit;
  font-size: var(--text-xs);
  cursor: pointer;
}
`

const icons = read('design/icons.svg').trim()
const baseCss = shadowCss(
  read('design/tokens.css') + '\n' + read('design/app.css') + '\n' + sidebar.styles + '\n' + topbar.styles
) + '\n' + OVERRIDES

const views = {
  today: parsePage('today.html'),
  tasks: parsePage('tasks.html'),
  notes: parsePage('notes.html'),
  track: parsePage('track.html'),
}

const pkg = JSON.parse(read('package.json'))
const runtime = read('src/runtime.js')

function inject(source, token, value) {
  const marker = token
  if (!source.includes(marker)) throw new Error('missing token ' + token)
  return source.replace(marker, () => JSON.stringify(value))
}

let body = runtime
body = inject(body, '__BASE_CSS__', baseCss)
body = inject(body, '__VIEWS__', views)
body = inject(body, '__ICONS__', icons)
body = inject(body, '__VERSION__', pkg.version)

const indented = body.split('\n').map(line => (line ? '    ' + line : '')).join('\n')
const client = 'window.__ModuleLoader__.load({\n  id: \'dsh-plugin-antou\',\n  factory(require) {\n' + indented + '\n  },\n})\n'

fs.writeFileSync(path.join(root, 'client.js'), client)
console.log('client.js', (Buffer.byteLength(client) / 1024).toFixed(1) + ' KB', '| views', Object.keys(views).join(', '))
