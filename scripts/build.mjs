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
.antou-toast {
  display: flex;
  align-items: center;
  gap: 12px;
}
.antou-toast button {
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-size: var(--text-xs);
  text-decoration: underline;
  cursor: pointer;
  padding: 0;
}
.is-removed { display: none !important; }
.is-filtered { display: none !important; }
.antou-empty {
  margin-top: 12px;
  padding: 26px 16px;
  border: 1px dashed var(--color-line-strong);
  border-radius: var(--radius-md);
  color: var(--color-muted);
  font-size: var(--text-sm);
  text-align: center;
}
.task-card.is-compact .task-row { padding-top: 9px; padding-bottom: 9px; }
.task-card.is-compact .task-meta,
.task-card.is-compact .task-due,
.task-card.is-compact .rel-mini { display: none; }
.task-card.is-compact .task-title { font-size: var(--text-sm); }
.project.is-on { background: var(--color-surface); border-radius: var(--radius-sm); }
.am-sheet-sm { width: min(460px, 100%); }
.am-menu { display: flex; flex-direction: column; gap: 2px; margin-top: 10px; }
.am-menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border: 0;
  border-radius: var(--radius-sm);
  background: none;
  color: var(--color-text);
  font: inherit;
  font-size: var(--text-sm);
  text-align: left;
  cursor: pointer;
}
.am-menu-item:hover { background: var(--color-surface); }
.am-menu-item.is-danger { color: #b42318; }
.am-menu-item .am-menu-desc { color: var(--color-faint); font-size: var(--text-xs); }
.am-foot-wrap { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; }
.am-foot-wrap .antou-btn:first-child { margin-right: auto; }
.am-message { margin: 0; color: var(--color-muted); font-size: var(--text-sm); line-height: 1.65; }
.am-check { display: flex; align-items: center; gap: 8px; font-size: var(--text-sm); color: var(--color-text); }
.antou-btn-danger { border-color: #b42318; background: #b42318; color: #fff; }
.am-search-results { display: flex; flex-direction: column; gap: 2px; max-height: 340px; overflow: auto; }
.am-result {
  display: grid;
  gap: 2px;
  padding: 9px 12px;
  border: 0;
  border-radius: var(--radius-sm);
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.am-result:hover { background: var(--color-surface); }
.am-result .ar-kind { font-size: var(--text-xs); color: var(--color-faint); }
.am-result .ar-title { font-size: var(--text-sm); font-weight: 600; }
.am-result .ar-sub { font-size: var(--text-xs); color: var(--color-muted); }
.am-empty { padding: 18px 0; color: var(--color-muted); font-size: var(--text-sm); text-align: center; }
.tag-line.is-on { border-color: var(--color-primary); background: var(--color-primary); color: var(--color-primary-ink); }
.dt-note { margin: 8px 0 0; padding: 7px 10px; border-radius: var(--radius-sm); background: var(--color-surface); color: var(--color-muted); font-size: var(--text-xs); line-height: 1.6; }
.dt-title[contenteditable="true"] { border-radius: 4px; }
.detail-foot .dt-del { margin-right: auto; color: var(--color-danger); border-color: var(--color-line-strong); }
.ed-foot-actions .ed-del { color: var(--color-danger); }
.user { cursor: pointer; }
.dt-title[contenteditable="true"]:focus { outline: 2px solid var(--color-primary-soft); outline-offset: 2px; }
.am-proj-sheet { width: min(560px, 100%); }
.am-proj-list { display: flex; flex-direction: column; gap: 6px; margin: 10px 0 14px; max-height: 330px; overflow: auto; }
.am-proj-row { padding: 8px 10px; border: 1px solid var(--color-line); border-radius: 10px; background: var(--color-surface); }
.am-proj-main { display: flex; align-items: center; gap: 8px; }
.am-proj-name { flex: 1; min-width: 0; height: 30px; padding: 0 6px; border: 1px solid transparent; border-radius: 6px; background: transparent; color: var(--color-text); font: inherit; font-size: var(--text-sm); font-weight: 600; }
.am-proj-name:hover { background: var(--color-surface-2); }
.am-proj-name:focus { outline: none; border-color: var(--color-primary); background: var(--color-surface-solid); }
.am-proj-count { color: var(--color-muted); font-size: var(--text-xs); white-space: nowrap; }
.am-proj-tools { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 6px; }
.am-swatches { display: flex; flex-wrap: wrap; gap: 5px; }
.am-swatch { width: 16px; height: 16px; padding: 0; border: 0; border-radius: 50%; background: var(--c); box-shadow: inset 0 0 0 1px rgba(255,255,255,.35); cursor: pointer; }
.am-swatch.is-on { outline: 2px solid var(--color-text); outline-offset: 1px; }
.am-move { display: flex; gap: 2px; }
.am-move-btn { width: 24px; height: 24px; padding: 0; border: 1px solid var(--color-line); border-radius: 6px; background: var(--color-surface-solid); color: var(--color-muted); font-size: 12px; line-height: 1; cursor: pointer; }
.am-move-btn:hover { color: var(--color-text); }
.sub-list li { display: flex; align-items: center; gap: 8px; padding: 7px 10px; }
.sub-list li .check { flex: none; }
.sub-list li.is-done .sub-text { color: var(--color-faint); text-decoration: line-through; }
.sub-drag { flex: none; width: 12px; color: var(--color-faint); font-size: 11px; letter-spacing: -2px; cursor: grab; user-select: none; }
.sub-text { flex: 1; min-width: 0; }
.sub-due { width: 110px; height: 24px; padding: 0 4px; border: 1px solid transparent; border-radius: 5px; background: transparent; color: var(--color-muted); font: inherit; font-size: 10px; }
.sub-due:hover { background: var(--color-surface-2); }
.sub-due:focus { outline: none; border-color: var(--color-primary); }
.sub-list li.is-over .sub-due { color: var(--color-danger); }
.sub-list li.is-drag { opacity: .45; }
.sub-list li.is-drop { box-shadow: inset 0 2px 0 var(--color-primary); }
.sub-due { width: 76px; height: 24px; padding: 0; border: 0; background: transparent; color: var(--color-faint); font-size: 10px; text-align: right; opacity: 0; transition: opacity var(--dur-fast); }
.sub-list li:hover .sub-due, .sub-due:focus, .sub-due.has-value { opacity: 1; }
.sub-due::-webkit-calendar-picker-indicator { opacity: .55; transform: scale(.8); }
.dt-sched { display: flex; align-items: center; gap: 6px; margin: 10px 0 0; padding: 7px 9px; border: 1px dashed var(--color-line-strong); border-radius: 6px; color: var(--color-muted); font-size: 12px; cursor: pointer; }
.dt-sched:hover { color: var(--color-text); }
.dt-sched-edit { margin-left: auto; color: var(--color-primary); font-size: 11px; }
.attach-list { list-style: none; margin: 0; padding: 0; }
.attach-list li { display: flex; align-items: center; gap: 8px; padding: 7px 0; border-bottom: 1px solid var(--color-line); font-size: 12px; }
.attach-list li:last-child { border-bottom: 0; }
.attach-link { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--color-text); text-decoration: none; }
.attach-link:hover { text-decoration: underline; }
.attach-size { flex: none; color: var(--color-faint); font-size: 10px; }
.attach-del { flex: none; width: 20px; height: 20px; border: 0; background: none; color: var(--color-faint); font-size: 15px; line-height: 1; cursor: pointer; }
.attach-del:hover { color: var(--color-danger); }
.attach-empty { padding: 8px 0; color: var(--color-faint); font-size: 12px; border: 0; }
.attach-foot { display: flex; align-items: center; gap: 10px; margin-top: 8px; }
.attach-add { display: inline-flex; align-items: center; gap: 4px; height: 26px; padding: 0 8px; border: 1px dashed var(--color-line-strong); border-radius: 6px; background: transparent; color: var(--color-muted); font-size: 12px; }
.attach-add:hover { color: var(--color-text); border-color: var(--color-text); }
.attach-tip { color: var(--color-faint); font-size: 10px; }
.am-proj-list { max-height: 380px; }
.ed-tags-read { margin: 14px 0 6px; padding-top: 12px; }
.ed-tag-input { width: 96px; height: 24px; padding: 0 6px; border: 1px solid var(--color-primary); border-radius: 4px; background: var(--color-surface-solid); color: var(--color-text); font: inherit; font-size: 12px; }
.ed-tag-input:focus { outline: none; }
.demo-pill { display: inline-flex; align-items: center; gap: 4px; margin: -6px 16px 10px; padding: 3px 8px; border: 1px dashed var(--color-line-strong); border-radius: 999px; background: transparent; color: var(--color-muted); font: inherit; font-size: 10px; cursor: pointer; }
.demo-pill:hover { color: var(--color-text); border-color: var(--color-text); }
.blank-hint { margin: 20px 0 0; padding: 22px 24px; border: 1px dashed var(--color-line-strong); border-radius: var(--radius-lg); background: var(--color-surface); }
.blank-title { margin: 0 0 6px; font-size: 15px; font-weight: 600; }
.blank-text { margin: 0; color: var(--color-muted); font-size: 13px; line-height: 1.7; }
.am-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.am-grid2 label { margin: 0; }
.am-demo-note { padding: 10px 12px; border-radius: 8px; background: var(--color-surface-2); color: var(--color-muted); font-size: 12px; }
.antou-root.is-blank .task-row:not([data-custom]),
.antou-root.is-blank .focus-item,
.antou-root.is-blank .next-item,
.antou-root.is-blank .note-item:not([data-custom]),
.antou-root.is-blank .memo-item:not([data-custom]),
.antou-root.is-blank .goal,
.antou-root.is-blank .tl-item,
.antou-root.is-blank .rev-list li,
.antou-root.is-blank .ed,
.antou-root.is-blank .detail-col,
.antou-root.is-blank .task-group,
.antou-root.is-blank .more-row,
.antou-root.is-blank .sched-card,
.antou-root.is-blank .week-meter { display: none !important; }
.antou-root.is-blank .review-card,
.antou-root.is-blank .next-card { display: none !important; }
.antou-root.is-blank .notes-layout,
.antou-root.is-blank .filters { display: none !important; }
.antou-root.is-blank aside .projects,
.antou-root.is-blank aside .side-label:nth-of-type(2) { display: none !important; }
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

function cleanText(html) {
  return String(html || '')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()
}

const searchIndex = (() => {
  const tasksHtml = read('design/tasks.html')
  const notesHtml = read('design/notes.html')
  const todayHtml = read('design/today.html')
  const tasks = [...tasksHtml.matchAll(/<li class="task-row[^"]*"[\s\S]*?<\/li>/g)].map(m => {
    const t = m[0].match(/class="task-title"[^>]*>([\s\S]*?)<\/p>/)
    const p = m[0].match(/class="proj"[^>]*>([\s\S]*?)<\/span>/)
    const d = m[0].match(/class="task-due[^"]*"[^>]*>([\s\S]*?)<\/span>/)
    const pr = m[0].match(/class="prio prio-(\d)"/)
    if (!t) return null
    const title = cleanText(t[1])
    return { key: 't:' + encodeURIComponent(title), title, project: p ? cleanText(p[1]) : '任务', due: d ? cleanText(d[1]) : '', prio: pr ? Number(pr[1]) : 2 }
  }).filter(Boolean)
  const notes = [...notesHtml.matchAll(/<a class="note-item[^"]*"[\s\S]*?<\/a>/g)].map(m => {
    const t = m[0].match(/class="ni-title"[^>]*>([\s\S]*?)<\/p>/)
    const tag = m[0].match(/class="tag"[^>]*>([\s\S]*?)<\/span>/)
    if (!t) return null
    return { title: cleanText(t[1]), tag: tag ? cleanText(tag[1]) : '灵感' }
  }).filter(Boolean)
  const memos = [...todayHtml.matchAll(/<a class="memo-item[^"]*"[\s\S]*?<\/a>/g)].map(m => {
    const t = m[0].match(/class="memo-text"[^>]*>([\s\S]*?)<\/p>/)
    const tag = m[0].match(/class="tag"[^>]*>([\s\S]*?)<\/span>/)
    if (!t) return null
    return { text: cleanText(t[1]), tag: tag ? cleanText(tag[1]) : '灵感' }
  }).filter(Boolean)
  return { tasks, notes, memos }
})()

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
body = inject(body, '__SEARCH_INDEX__', searchIndex)
body = inject(body, '__ICONS__', icons)
body = inject(body, '__VERSION__', pkg.version)

const indented = body.split('\n').map(line => (line ? '    ' + line : '')).join('\n')
const client = 'window.__ModuleLoader__.load({\n  id: \'dsh-plugin-antou\',\n  factory(require) {\n' + indented + '\n  },\n})\n'

fs.writeFileSync(path.join(root, 'client.js'), client)
console.log('client.js', (Buffer.byteLength(client) / 1024).toFixed(1) + ' KB', '| views', Object.keys(views).join(', '))
