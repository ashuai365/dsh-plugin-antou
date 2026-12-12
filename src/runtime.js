const React = require('react')
const h = React.createElement

const BASE_CSS = __BASE_CSS__
const VIEWS = __VIEWS__
const ICONS = __ICONS__
const VERSION = __VERSION__

const STORE_KEY = 'antou.workbench.v2'
const LEGACY_KEY = 'antou.workbench.v1'
const THEME_KEY = 'antou.theme.v1'
const PROJECTS = {
  work: '澜图 3.0 改版',
  spec: '设计规范手册',
  side: '花间茶事',
  life: '学习与生活',
}
const TAGS = ['灵感', '会议', '读书', '待整理']
const THEMES = ['minimal', 'tech', 'cream', 'brutal', 'glass']
const SEARCH_INDEX = __SEARCH_INDEX__
const SPRITE = String(ICONS).replace('<svg ', '<svg aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden" ')

function esc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

function defaultState() {
  return {
    v: 2,
    theme: 'minimal',
    done: {},
    tasks: [],
    taskOv: {},
    notes: {},
    noteOv: {},
    customNotes: [],
    memos: [],
    memoOv: {},
    subs: {},
    selectedNote: null,
    weekDone: 18,
    doneSeeded: false,
    history: {},
    historySeeded: false,
    goals: null,
    advFilter: { project: 'all', prio: 'all', undone: false },
    sort: 'due',
    compact: false,
    noteFilter: 'all',
    archivedOnly: false,
    profile: { name: '杨舒', role: '产品设计', color: '#18181b' },
    hiddenProjects: [],
    customProjects: [],
    removedTaskTitles: [],
    removedNoteTitles: [],
    projectMeta: {},
    customTags: [],
    subDue: {},
    attachments: {},
    reminders: {},
    repeats: {},
    firedReminders: {},
    onboarded: false,
    demo: true,
  }
}

function loadState() {
  let saved = {}
  try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null') || null } catch (e) {}
  if (!saved) {
    try { saved = JSON.parse(localStorage.getItem(LEGACY_KEY) || 'null') || null } catch (e) {}
  }
  let theme = 'minimal'
  try { theme = localStorage.getItem(THEME_KEY) || (saved && saved.theme) || 'minimal' } catch (e) {}
  const merged = Object.assign(defaultState(), saved || {}, { theme, v: 2 })
  merged.advFilter = Object.assign({ project: 'all', prio: 'all', undone: false }, (saved && saved.advFilter) || {})
  if (!Array.isArray(merged.tasks)) merged.tasks = []
  if (!Array.isArray(merged.customNotes)) merged.customNotes = []
  if (!Array.isArray(merged.memos)) merged.memos = []
  merged.profile = Object.assign({ name: '杨舒', role: '产品设计', color: '#18181b' }, merged.profile || {})
  if (!Array.isArray(merged.hiddenProjects)) merged.hiddenProjects = []
  if (!Array.isArray(merged.customProjects)) merged.customProjects = []
  if (!Array.isArray(merged.removedTaskTitles)) merged.removedTaskTitles = []
  if (!Array.isArray(merged.removedNoteTitles)) merged.removedNoteTitles = []
  if (!merged.projectMeta || typeof merged.projectMeta !== 'object') merged.projectMeta = {}
  if (!Array.isArray(merged.customTags)) merged.customTags = []
  if (!merged.subDue || typeof merged.subDue !== 'object') merged.subDue = {}
  if (!merged.attachments || typeof merged.attachments !== 'object') merged.attachments = {}
  if (!merged.reminders || typeof merged.reminders !== 'object') merged.reminders = {}
  if (!merged.repeats || typeof merged.repeats !== 'object') merged.repeats = {}
  if (!merged.firedReminders || typeof merged.firedReminders !== 'object') merged.firedReminders = {}
  if (!merged.subNames || typeof merged.subNames !== 'object') merged.subNames = {}
  if (typeof merged.onboarded !== 'boolean') merged.onboarded = !!saved
  if (typeof merged.demo !== 'boolean') merged.demo = true
  return merged
}

function uid(prefix) {
  return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

function pad2(n) { return String(n).padStart(2, '0') }

function dateKey(d) {
  const x = d || new Date()
  return x.getFullYear() + '-' + pad2(x.getMonth() + 1) + '-' + pad2(x.getDate())
}

function saveState(st) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(st))
    localStorage.setItem(THEME_KEY, st.theme)
    return true
  } catch (e) {
    return false
  }
}

function Panel() {
  const hostRef = React.useRef(null)
  React.useEffect(() => {
    if (hostRef.current) mount(hostRef.current)
  }, [])
  return h('div', { ref: hostRef, className: 'antou-host', style: { height: '100%', minHeight: 0 } })
}

function BrandIcon({ size = 20 } = {}) {
  return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' },
    h('rect', { x: 2.5, y: 2.5, width: 19, height: 19, rx: 5.5, fill: 'currentColor', opacity: 0.1 }),
    h('path', { d: 'M7 9.2h7.5M7 12.6h5.2M7 16h9', stroke: 'currentColor', 'stroke-width': 1.7, 'stroke-linecap': 'round' }),
    h('rect', { x: 16.6, y: 7.7, width: 2.4, height: 2.4, rx: 0.8, fill: 'currentColor' }))
}

function mount(host) {
  if (host.shadowRoot) return

  const shadow = host.attachShadow({ mode: 'open' })
  shadow.innerHTML = '<style id="antou-base"></style><style id="antou-page"></style><div class="antou-root"></div>'
  shadow.getElementById('antou-base').textContent = BASE_CSS
  const pageStyle = shadow.getElementById('antou-page')
  const root = shadow.querySelector('.antou-root')

  const st = loadState()
  let view = 'today'
  let notesNew = false
  let selectedTask = null
  let demoTemplateSubs = null
  let selectedNote = st.selectedNote || null
  let toastTimer = null
  let saveTimer = null
  let focusTimer = null
  let reminderTimer = null
  let taskFilter = 'all'
  let noteFilter = 'all'

  host.setAttribute('data-theme', st.theme)
  host.setAttribute('data-view', 'today')
  host.setAttribute('data-state', 'default')

  const q = sel => root.querySelector(sel)
  const qa = (sel, ctx) => [...(ctx || root).querySelectorAll(sel)]

  let saveWarned = false
  function save() {
    const ok = saveState(st)
    if (!ok && !saveWarned) {
      saveWarned = true
      try { toast('本地存储空间不足：请先导出备份，再清理附件或旧备忘') } catch (e) {}
      setTimeout(() => { saveWarned = false }, 8000)
    }
    return ok
  }

  function render(next, options) {
    const opts = options || {}
    view = next
    if (opts.notesNew !== undefined) notesNew = !!opts.notesNew
    pageStyle.textContent = VIEWS[view].css
    host.setAttribute('data-theme', st.theme)
    host.setAttribute('data-view', view)
    host.setAttribute('data-state', notesNew ? 'new' : 'default')
    root.innerHTML = VIEWS[view].html + SPRITE
    hydrate()
    const main = q('.main')
    if (main) main.scrollTop = 0
  }

  function ensureDemoHistory() {
    if (st.demo === false || st.historySeeded) return
    const hist = Object.assign({}, st.history || {})
    for (let i = 0; i < 84; i += 1) {
      const d = new Date()
      d.setDate(d.getDate() - (83 - i))
      const dow = d.getDay()
      const key = dateKey(d)
      let level = ((i * 7 + dow * 3) % 5)
      if (dow === 0 || dow === 6) level = Math.min(level, 2)
      if ((i * 11 + dow) % 13 < 2) level = 0
      const count = countForLevel(level)
      if (count > (hist[key] || 0)) hist[key] = count
    }
    st.history = hist
    st.historySeeded = true
    if (!st.weekDoneSeeded) { st.weekDone = 3; st.weekDoneSeeded = true }
    save()
  }

  function hydrate() {
    paintThemeDots()
    syncProjectNav()
    paintProjectDots()
    applyRelationOverlays()
    renderProfile()
    if (view === 'today') {
      applyTaskOverlays()
      applyDone()
      injectMemos()
      applyMemoOverlays()
      refreshToday()
    }
    if (view === 'tasks') {
      applyTaskOverlays()
      applyTaskMetaRowAll()
      addOrderAttr()
      injectTasks()
      applyTaskOverlays()
      applySort()
      applyCompact()
      applyDone()
      refreshTaskCounts()
      applyTaskFilter()
      if (selectedTask) selectTaskByKey(selectedTask, true)
      else {
        const first = taskInfoRows()[0]
        if (first) selectTaskRow(first)
      }
    }
    if (view === 'notes') {
      injectCustomNotes()
      applyNoteOverlays()
      if (notesNew) setupNewNote()
      else { setupPaper(); if (selectedNote) selectPaper(selectedNote) }
      applyNoteTitles()
      applyNoteFilter()
      refreshNoteCounts()
      const eyebrow = q('.page-head .eyebrow')
      if (eyebrow && st.demo === false) eyebrow.textContent = '备忘 · 0 条'
    }
    if (view === 'track') hydrateTrack()
    syncCalendar()
    refreshSidebar()
    paintNavCounts()
    paintBlank()
  }

  function addOrderAttr() {
    qa('.task-row').forEach((row, i) => {
      if (!row.getAttribute('data-order')) row.setAttribute('data-order', String(i))
    })
  }

  function syncCalendar() {
    const now = new Date()
    const days = ['日', '一', '二', '三', '四', '五', '六']
    const isoWeek = (d) => {
      const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
      const day = t.getUTCDay() || 7
      t.setUTCDate(t.getUTCDate() + 4 - day)
      const first = new Date(Date.UTC(t.getUTCFullYear(), 0, 1))
      return Math.ceil((((t - first) / 86400000) + 1) / 7)
    }
    const md = (d) => (d.getMonth() + 1) + ' 月 ' + d.getDate() + ' 日'
    const eyebrow = q('.eyebrow')
    if (eyebrow && /^\d{4} 年/.test(eyebrow.textContent.trim())) {
      eyebrow.textContent = now.getFullYear() + ' 年 ' + md(now) + ' · 周' + days[now.getDay()] + ' · 第 ' + isoWeek(now) + ' 周'
    }
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
    qa('.group-title').forEach((el) => {
      const text = el.textContent
      if (text.indexOf('今天 · ') === 0) el.textContent = text.replace(/今天 · .*/, '今天 · ' + md(now))
      else if (text.indexOf('明天 · ') === 0) el.textContent = text.replace(/明天 · .*/, '明天 · ' + md(tomorrow))
    })
    const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7))
    const sunday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 6)
    const range = q('.wb-range')
    if (range) range.textContent = (monday.getMonth() + 1) + '.' + monday.getDate() + ' — ' + (sunday.getMonth() + 1) + '.' + sunday.getDate()
    const index = (now.getDay() + 6) % 7
    qa('.wb-day').forEach((el, i) => {
      el.classList.toggle('is-today', i === index)
      el.classList.toggle('is-done', i < index)
    })
    const note = q('.wb-note')
    const hs = historyStats()
    if (note) note.textContent = '本周记录 ' + hs.weekDays + ' 天 · 最长连续 ' + hs.max + ' 天'
  }

  function paintThemeDots() {
    qa('[data-theme-pick]').forEach(btn => {
      btn.classList.toggle('is-active', btn.getAttribute('data-theme-pick') === st.theme)
    })
  }

  function applyDone() {
    if (!st.doneSeeded) {
      qa('.task-row, .focus-item').forEach(row => {
        const input = row.querySelector('input[type="checkbox"]')
        if (input && input.checked) {
          const key = keyOf(row)
          st.done[key] = true
        }
      })
      st.doneSeeded = true
      save()
    }
    qa('.task-row, .focus-item, .next-item').forEach(row => {
      if (row.classList.contains('is-removed')) return
      const key = keyOf(row)
      const title = titleOfTaskRow(row) || (row.querySelector('.next-title') ? row.querySelector('.next-title').textContent.trim() : '')
      const done = isDoneKey(key, title)
      row.classList.toggle('is-done', done)
      const input = row.querySelector('input[type="checkbox"]')
      if (input) input.checked = done
    })
  }

  function toast(message, actionLabel, onAction) {
    let el = q('.antou-toast')
    if (!el) {
      el = document.createElement('div')
      el.className = 'antou-toast'
      root.appendChild(el)
    }
    el.innerHTML = '<span>' + esc(message) + '</span>'
    if (actionLabel) {
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.textContent = actionLabel
      btn.addEventListener('click', () => {
        el.classList.remove('is-on')
        clearTimeout(toastTimer)
        if (onAction) onAction()
      })
      el.appendChild(btn)
    }
    el.classList.add('is-on')
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => el.classList.remove('is-on'), actionLabel ? 5000 : 2200)
  }

  function navigate(href) {
    const m = /^(today|tasks|notes|track)\.html(?:\?([^#]*))?/.exec(String(href || ''))
    if (!m) return false
    const params = new URLSearchParams(m[2] || '')
    const nextState = params.get('state')
    const next = m[1]
    const wantNew = next === 'notes' && nextState === 'new'
    if (next === 'notes' && !wantNew) selectedNote = st.selectedNote || selectedNote
    render(next, { notesNew: wantNew })
    return true
  }

  /* ---------- global search ---------- */

  function searchAll(query) {
    const qq = String(query || '').trim().toLowerCase()
    const out = []
    const push = (kind, key, title, sub, run) => {
      if (!qq || (title + ' ' + sub).toLowerCase().indexOf(qq) >= 0) out.push({ kind, key, title, sub, run })
    }
    SEARCH_INDEX.tasks.forEach(t => {
      const ov = st.taskOv[t.key]
      if (ov && ov.removed) return
      push('任务', t.key, (ov && ov.title) || t.title, t.project || '', () => {
        render('tasks')
        selectTaskByKey(t.key, true)
      })
    })
    st.tasks.forEach(t => push('任务', 'c:' + t.id, t.title, PROJECTS[t.project] || '', () => {
      render('tasks')
      selectTaskByKey('c:' + t.id, true)
    }))
    SEARCH_INDEX.notes.forEach(n => {
      const key = 'n:' + encodeURIComponent(n.title)
      const ov = st.noteOv[key]
      if (ov && (ov.removed || ov.archived)) return
      push('备忘', key, (ov && ov.title) || n.title, n.tag, () => {
        render('notes')
        selectPaper((ov && ov.title) || n.title)
      })
    })
    st.customNotes.forEach(n => {
      const key = n.id || ('n:' + encodeURIComponent(n.title))
      const ov = st.noteOv[key]
      if (ov && (ov.removed || ov.archived)) return
      push('备忘', key, n.title, n.tag, () => {
        render('notes')
        selectPaper(n.title)
      })
    })
    SEARCH_INDEX.memos.forEach(m => {
      const key = 'm:' + encodeURIComponent(m.text)
      const ov = st.memoOv[key]
      if (ov && ov.removed) return
      push('速记', key, (ov && ov.text) || m.text, m.tag, () => {
        const item = qa('.memo-item').find(i => memoKey(i) === key) || qa('.memo-item').find(i => (i.querySelector('.memo-text') || {}).textContent.trim() === ((ov && ov.text) || m.text))
        if (item) openMemoDetail(item)
      })
    })
    st.memos.forEach(m => {
      const key = m.id || ('m:' + encodeURIComponent(m.text))
      const ov = st.memoOv[key]
      if (ov && ov.removed) return
      push('速记', key, (ov && ov.text) || m.text, m.tag || '', () => {
        render('today')
        const item = qa('.memo-item').find(i => memoKey(i) === key)
        if (item) openMemoDetail(item)
      })
    })
    return out.slice(0, 24)
  }

  function openSearch() {
    closeModal()
    const wrap = document.createElement('div')
    wrap.className = 'antou-modal'
    wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true">' +
      '<h3>搜索</h3>' +
      '<input class="am-search" type="search" placeholder="任务、备忘、速记……" autocomplete="off">' +
      '<div class="am-search-results"></div>' +
      '<div class="am-foot am-foot-wrap"><span class="am-empty" style="padding:0">Esc 关闭</span></div></div>'
    root.appendChild(wrap)
    const input = wrap.querySelector('.am-search')
    const list = wrap.querySelector('.am-search-results')
    const paint = () => {
      const items = searchAll(input.value)
      list.innerHTML = ''
      if (!items.length) {
        const empty = document.createElement('div')
        empty.className = 'am-empty'
        empty.textContent = input.value ? '没有找到「' + input.value + '」' : '输入关键词，跨任务、备忘、速记搜索'
        list.appendChild(empty)
        return
      }
      items.forEach(item => {
        const btn = document.createElement('button')
        btn.type = 'button'
        btn.className = 'am-result'
        btn.innerHTML = '<span class="ar-kind">' + item.kind + '</span><span class="ar-title">' + esc(item.title) + '</span>' + (item.sub ? '<span class="ar-sub">' + esc(item.sub) + '</span>' : '')
        btn.addEventListener('click', () => { closeModal(); item.run() })
        list.appendChild(btn)
      })
    }
    input.addEventListener('input', paint)
    input.addEventListener('keydown', event => {
      if (event.key === 'Enter') { const first = list.querySelector('.am-result'); if (first) first.click() }
    })
    wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
    paint()
    setTimeout(() => input.focus(), 30)
  }

  /* ---------- settings / data ---------- */

  function exportData() {
    const payload = { app: 'antou-workbench', version: 2, exportedAt: new Date().toISOString(), state: st }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'antou-workbench-' + dateKey() + '.json'
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
    toast('已导出全部数据')
  }

  function importData(file) {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'))
        const data = parsed.state || parsed
        if (!data || typeof data !== 'object') throw new Error('bad data')
        Object.assign(st, data)
        if (THEMES.indexOf(st.theme) < 0) st.theme = 'minimal'
        save()
        closeModal()
        render(view, { notesNew: notesNew })
        toast('已导入数据')
      } catch (e) {
        toast('导入失败：文件格式不对')
      }
    }
    reader.readAsText(file)
  }

  function openWelcome() {
    closeModal()
    const wrap = document.createElement('div')
    wrap.className = 'antou-modal'
    wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true" aria-labelledby="welcome-title">' +
      '<h3 id="welcome-title">欢迎用案头</h3>' +
      '<p class="am-message">一个只属于你的个人工作台：待办、备忘、长期追踪。数据只保存在这台设备上，不上传。</p>' +
      '<p class="am-message am-demo-note">第一次打开可以先看示例数据，也可以直接从空白开始。示例数据随时能清空。</p>' +
      '<div class="am-foot am-foot-wrap"><button class="antou-btn" type="button" data-demo>先用示例看看</button>' +
      '<button class="antou-btn antou-btn-dark" type="button" data-blank>从空白开始</button></div></div>'
    root.appendChild(wrap)
    wrap.querySelector('[data-demo]').addEventListener('click', () => {
      st.demo = true
      st.onboarded = true
      save()
      closeModal()
      paintBlank()
      toast('这是示例数据，随时可以在设置里清空')
    })
    wrap.querySelector('[data-blank]').addEventListener('click', startBlank)
    wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
  }

  function startBlank() {
    st.demo = false
    st.onboarded = true
    st.tasks = []
    st.customNotes = []
    st.memos = []
    st.memoOv = {}
    st.done = {}
    st.weekDone = 0
    st.history = {}
    st.historySeeded = true
    st.goals = []
    st.attachments = {}
    st.reminders = {}
    st.repeats = {}
    st.taskOv = {}
    st.noteOv = {}
    st.taskMeta = {}
    st.removedTaskTitles = []
    st.removedNoteTitles = []
    st.subs = {}
    st.subNames = {}
    st.profile = { name: '我', role: '个人', color: '#18181b' }
    st.selectedNote = null
    selectedTask = null
    selectedNote = null
    notesNew = false
    save()
    closeModal()
    render(view)
    toast('已清空示例数据，从空白开始')
  }

  function openSettings() {
    closeModal()
    const counts = computeCounts()
    const taskCount = counts.tasks
    const noteCount = counts.notes
    const memoCount = (st.memos || []).length
    const days = Object.keys(st.history || {}).filter(k => st.history[k]).length
    let bytes = 0
    try { bytes = new Blob([JSON.stringify(st)]).size } catch (e) {}
    const kb = Math.max(1, Math.round(bytes / 1024))
    const wrap = document.createElement('div')
    wrap.className = 'antou-modal'
    wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true">' +
      '<h3>' + esc(st.profile.name) + ' · 案头</h3>' +
      '<p class="am-message">' + taskCount + ' 件任务 · ' + noteCount + ' 条备忘 · ' + memoCount + ' 条速记' + (days ? ' · ' + days + ' 天记录' : '') + '。数据只存在这台设备上，不上传。本机约占用 ' + kb + ' KB。</p>' +
      '<div class="am-menu" style="margin-top:0">' +
      (st.demo ? '<button class="am-menu-item" type="button" data-set="blank">清空示例数据<span class="am-menu-desc">从空白开始</span></button>' : '') +
      '<button class="am-menu-item" type="button" data-set="export">导出全部数据<span class="am-menu-desc">JSON 备份</span></button>' +
      '<button class="am-menu-item" type="button" data-set="import">导入数据<span class="am-menu-desc">从备份恢复</span></button>' +
      '<button class="am-menu-item" type="button" data-set="reset">恢复示例数据<span class="am-menu-desc">清空这台设备上的改动</span></button>' +
      '<button class="am-menu-item" type="button" data-set="profile">编辑资料<span class="am-menu-desc">名字、角色和头像</span></button>' +
      '<button class="am-menu-item" type="button" data-set="projects">项目管理<span class="am-menu-desc">新建、删除、转移任务</span></button>' +
      '<button class="am-menu-item" type="button" data-set="about">关于<span class="am-menu-desc">版本 ' + VERSION + ' · 案头</span></button>' +
      '</div></div>'
    root.appendChild(wrap)
    const fileInput = document.createElement('input')
    fileInput.type = 'file'
    fileInput.accept = 'application/json,.json'
    fileInput.style.display = 'none'
    wrap.appendChild(fileInput)
    fileInput.addEventListener('change', () => { if (fileInput.files && fileInput.files[0]) importData(fileInput.files[0]) })
    const blankBtn = wrap.querySelector('[data-set="blank"]')
    if (blankBtn) blankBtn.addEventListener('click', startBlank)
    wrap.querySelector('[data-set="export"]').addEventListener('click', exportData)
    wrap.querySelector('[data-set="import"]').addEventListener('click', () => fileInput.click())
    wrap.querySelector('[data-set="reset"]').addEventListener('click', () => {
      openConfirm('恢复示例数据', '这台设备上的改动会被清空，回到初始示例。', '清空并恢复', () => {
        try { localStorage.removeItem(STORE_KEY); localStorage.removeItem(THEME_KEY) } catch (e) {}
        const fresh = defaultState()
        Object.keys(st).forEach(k => { delete st[k] })
        Object.assign(st, fresh)
        save()
        host.setAttribute('data-theme', st.theme)
        notesNew = false
        render(view, { notesNew: false })
        paintThemeDots()
        toast('已恢复示例数据')
      })
    })
    wrap.querySelector('[data-set="profile"]').addEventListener('click', openProfileEditor)
    wrap.querySelector('[data-set="projects"]').addEventListener('click', openProjectManager)
    wrap.querySelector('[data-set="about"]').addEventListener('click', () => {
      closeModal()
      toast('案头 ' + VERSION + ' · 本地优先的个人工作台')
    })
    wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
  }

  /* ---------- track ---------- */

  function countForLevel(level) { return [0, 1, 2, 4, 6][Math.max(0, Math.min(4, level))] || 0 }
  function levelForCount(count) { return count >= 6 ? 4 : count >= 4 ? 3 : count >= 2 ? 2 : count >= 1 ? 1 : 0 }

  function seedTrack() {
    if (!st.goals) {
      st.goals = qa('.goal').map(li => {
        const name = (li.querySelector('.goal-name') || {}).textContent || '目标'
        const num = ((li.querySelector('.goal-num') || {}).textContent || '').replace(/\s+/g, ' ')
        const m = /(\d+)\s*\/\s*(\d+)/.exec(num)
        return {
          name: name.trim(),
          current: m ? Number(m[1]) : 0,
          target: m ? Number(m[2]) : 100,
          note: ((li.querySelector('.goal-note') || {}).textContent || '').trim(),
        }
      })
    }
    if (!st.historySeeded) {
      const seeded = {}
      qa('.hm-cell').forEach((cell, i) => {
        const d = new Date()
        d.setDate(d.getDate() - (83 - i))
        seeded[dateKey(d)] = countForLevel(Number(cell.getAttribute('data-level')) || 0)
      })
      const merged = Object.assign({}, seeded, st.history || {})
      Object.keys(seeded).forEach(k => { merged[k] = Math.max(seeded[k], (st.history || {})[k] || 0) })
      st.history = merged
      st.historySeeded = true
      save()
    }
  }

  function bumpHistory(delta) {
    if (!st.history) st.history = {}
    const key = dateKey(new Date())
    st.history[key] = Math.max(0, (st.history[key] || 0) + delta)
  }

  function renderTrack() {
    if (view !== 'track') return
    seedTrack()
    renderGoalList()
    const cells = qa('.hm-cell')
    cells.forEach((cell, i) => {
      const d = new Date()
      d.setDate(d.getDate() - (83 - i))
      const count = (st.history || {})[dateKey(d)] || 0
      cell.setAttribute('data-level', String(levelForCount(count)))
      cell.setAttribute('title', d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' · ' + count + ' 件')
    })
    qa('.goal').forEach((li, i) => {
      const g = st.goals[i]
      if (!g) return
      const num = li.querySelector('.goal-num')
      if (num) num.innerHTML = g.current + ' <span>/ ' + g.target + '</span>'
      const bar = li.querySelector('.goal-bar i')
      if (bar) bar.style.width = Math.min(100, Math.round(g.current / Math.max(1, g.target) * 100)) + '%'
      const note = li.querySelector('.goal-note')
      if (note && g.note) note.textContent = g.note
    })
    const values = Object.values(st.history || {}).map(Number)
    const completed = values.reduce((a, b) => a + b, 0)
    const today = dateKey(new Date())
    let streak = 0
    for (let i = 0; i < 180; i += 1) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const key = dateKey(d)
      if ((st.history || {})[key]) streak += 1
      else if (i > 0) break
    }
    let maxStreak = 0
    let run = 0
    Object.keys(st.history || {}).sort().forEach(key => {
      if ((st.history || {})[key]) { run += 1; maxStreak = Math.max(maxStreak, run) }
      else run = 0
    })
    const goalPct = st.goals.length ? Math.round(st.goals.reduce((a, g) => a + Math.min(100, g.current / Math.max(1, g.target) * 100), 0) / st.goals.length) : 0
    const daily = (completed / 84).toFixed(1)
    const now = new Date()
    const yearStart = new Date(now.getFullYear(), 0, 1)
    const yearEnd = new Date(now.getFullYear() + 1, 0, 1)
    const dayOfYear = Math.floor((now - yearStart) / 86400000) + 1
    const yearPct = Math.round(dayOfYear / Math.floor((yearEnd - yearStart) / 86400000) * 1000) / 10
    const daysLeft = Math.floor((yearEnd - now) / 86400000)
    const stats = qa('.year-stats li')
    if (stats[0]) {
      const s = stats[0].querySelector('strong'); const em = stats[0].querySelector('em')
      if (s) s.textContent = String(completed)
      if (em) em.textContent = '近 12 周'
    }
    if (stats[1]) { const s = stats[1].querySelector('strong'); if (s) s.textContent = String(maxStreak); const label = stats[1].lastElementChild; if (label) label.textContent = '天最长连续' }
    if (stats[2]) { const s = stats[2].querySelector('strong'); if (s) s.innerHTML = goalPct + '<span class="unit">%</span>'; const label = stats[2].lastElementChild; if (label) label.textContent = '目标平均进度' }
    if (stats[3]) { const s = stats[3].querySelector('strong'); if (s) s.textContent = daily; const label = stats[3].lastElementChild; if (label) label.textContent = '日均完成' }
    const big = q('.year-card .year-v')
    if (big) big.innerHTML = yearPct + '<span>%</span>'
    const yearBar = q('.year-card .bar i')
    if (yearBar) yearBar.style.width = yearPct + '%'
    const yearNote = q('.year-note')
    if (yearNote) yearNote.textContent = '今年还剩 ' + daysLeft + ' 天 · ' + st.goals.filter(g => g.current > 0).length + ' 个目标在推进'
    const rev = qa('.rev-list .rev-text')
    if (rev[0]) rev[0].textContent = '最近 12 周完成 ' + completed + ' 件任务'
    if (rev[1]) rev[1].textContent = '记录 ' + values.filter(Boolean).length + ' 天，最长连续 ' + maxStreak + ' 天'
    if (rev[2]) rev[2].textContent = st.goals.length + ' 个目标平均推进 ' + goalPct + '%'
    const marks = qa('.rev-list .rev-mark')
    if (marks[2]) {
      marks[2].className = 'rev-mark ' + (goalPct >= 60 ? 'is-done' : 'is-miss')
      marks[2].textContent = goalPct >= 60 ? '做到了' : '没做到'
    }
    const yearBtn = q('.head-actions .btn-line')
    if (yearBtn && q('.year-card')) {
      yearBtn.setAttribute('aria-disabled', 'true')
      yearBtn.style.cursor = 'default'
      const svgs = yearBtn.querySelectorAll('svg')
      if (svgs[1]) svgs[1].remove()
    }
    const foot = q('.page-foot')
    if (foot && !foot.querySelector('[data-export]')) foot.innerHTML = '从 2024 年 3 月开始记录 · <button class="link" type="button" data-export>导出完整记录</button>'
  }

  function renderGoalList() {
    const list = q('.goal-list')
    if (!list) return
    if (!st.goals || !st.goals.length) {
      list.innerHTML = '<li class="goal goal-empty">还没有长期目标。点右上角「调整」加一个，慢慢来。</li>'
      return
    }
    list.innerHTML = st.goals.map(g => {
      const pct = Math.min(100, Math.round((g.current / Math.max(1, g.target)) * 100))
      return '<li class="goal"><div class="goal-head"><p class="goal-name">' + esc(g.name) + '</p>' +
        '<p class="goal-num">' + g.current + ' <span>/ ' + g.target + '</span></p></div>' +
        '<div class="bar goal-bar"><i style="width:' + pct + '%"></i></div>' +
        '<p class="goal-note">' + esc(g.note || '') + '</p></li>'
    }).join('')
  }

  function openGoalEditor() {
    seedTrack()
    closeModal()
    const before = JSON.parse(JSON.stringify(st.goals || []))
    const wrap = document.createElement('div')
    wrap.className = 'antou-modal'
    const rowHtml = (g) => '<div class="am-goal-edit">' +
      '<input class="am-goal-name" maxlength="24" placeholder="目标名，如 读完 30 本书" value="' + esc(g ? g.name : '') + '">' +
      '<div class="am-goal-nums"><input type="number" class="am-goal-cur" value="' + (g ? g.current : 0) + '" min="0" aria-label="当前"><span>/</span>' +
      '<input type="number" class="am-goal-tgt" value="' + (g ? g.target : 1) + '" min="1" aria-label="目标"><button type="button" class="antou-btn antou-btn-sm am-goal-del">移除</button></div></div>'
    wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true"><h3>调整长期目标</h3>' +
      '<p class="am-message">目标说明方向，不设每天的量。删掉一个目标不会影响任何任务。</p>' +
      '<div class="am-goal-rows">' + (st.goals || []).map(rowHtml).join('') + '</div>' +
      '<button type="button" class="antou-btn antou-btn-sm am-goal-add">再加一个目标</button>' +
      '<div class="am-foot am-foot-wrap"><button class="antou-btn" data-modal-close>取消</button><button class="antou-btn antou-btn-dark" data-save-goals>保存目标</button></div></div>'
    root.appendChild(wrap)
    const rows = wrap.querySelector('.am-goal-rows')
    const bindRemove = () => {
      qa('.am-goal-del', wrap).forEach(btn => { btn.onclick = () => { const r = btn.closest('.am-goal-edit'); if (r) r.remove() } })
    }
    bindRemove()
    wrap.querySelector('.am-goal-add').addEventListener('click', () => { rows.insertAdjacentHTML('beforeend', rowHtml(null)); bindRemove() })
    wrap.querySelector('[data-modal-close]').addEventListener('click', closeModal)
    wrap.querySelector('[data-save-goals]').addEventListener('click', () => {
      const next = []
      qa('.am-goal-edit', wrap).forEach(row => {
        const name = (row.querySelector('.am-goal-name').value || '').trim()
        const current = Math.max(0, Number(row.querySelector('.am-goal-cur').value) || 0)
        const target = Math.max(1, Number(row.querySelector('.am-goal-tgt').value) || 1)
        if (name) next.push({ name, current, target, note: '' })
      })
      st.goals = next
      save()
      closeModal()
      renderTrack()
      toast('目标已更新', '撤销', () => { st.goals = before; save(); renderTrack() })
    })
    wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
  }

  /* ---------- task helpers ---------- */

  function keyOf(row, kind) {
    let key = row.getAttribute('data-key')
    if (!key) {
      const title = row.querySelector('.task-title, .focus-title, .next-title, .ni-title')
      key = (kind || 't') + ':' + encodeURIComponent(title ? title.textContent.trim() : '')
      row.setAttribute('data-key', key)
    }
    return key
  }

  function titleOfTaskRow(row) {
    const t = row.querySelector('.task-title, .focus-title, .next-title')
    return t ? t.textContent.trim() : ''
  }

  function isDoneKey(key, title) {
    return !!(st.done[key] || (title && st.done[title]))
  }

  function setDoneKey(key, title, on) {
    if (on) st.done[key] = true
    else delete st.done[key]
    if (title) delete st.done[title]
  }

  function groupKeyFromTitle(text) {
    if (text.indexOf('已逾期') >= 0) return 'over'
    if (text.indexOf('今天') >= 0) return 'today'
    if (text.indexOf('明天') >= 0) return 'tomorrow'
    if (text.indexOf('本周剩余') >= 0) return 'week'
    return 'later'
  }

  function groupOfRow(row) {
    const g = row.closest('.task-group')
    const t = g && g.querySelector('.group-title')
    return groupKeyFromTitle(t ? t.textContent : '')
  }

  function applyTaskOverlays() {
    qa('.task-row').forEach(row => {
      const key = keyOf(row)
      const ov = st.taskOv[key]
      if (!ov) return
      if (ov.removed) row.classList.add('is-removed')
      const title = row.querySelector('.task-title')
      if (ov.title && title) title.textContent = ov.title
      if (ov.proj) {
        const dot = row.querySelector('.proj-dot')
        if (dot) dot.setAttribute('data-proj', ov.proj)
        const span = row.querySelector('.task-meta .proj')
        if (span) span.innerHTML = '<i class="proj-dot" data-proj="' + esc(ov.proj) + '"></i>' + esc(projectLabel(ov.proj))
      }
      if (ov.prio) {
        const p = row.querySelector('.prio')
        if (p) { p.className = 'prio prio-' + ov.prio; p.textContent = 'P' + ov.prio }
      }
      if (ov.due) {
        const d = row.querySelector('.task-due')
        if (d) d.textContent = ov.due
      }
      if (ov.note != null) {
        const meta = row.querySelector('.task-meta')
        const spans = meta ? meta.querySelectorAll('span') : []
        if (spans[1]) spans[1].textContent = ov.note
      }
    })
    qa('.focus-item, .next-item').forEach(row => {
      const key = keyOf(row)
      const ov = st.taskOv[key]
      if (!ov) return
      if (ov.removed) row.classList.add('is-removed')
      if (ov.title) {
        const t = row.querySelector('.focus-title, .next-title')
        if (t) t.textContent = ov.title
      }
    })
  }

  function paintBlank() {
    const blank = st.demo === false
    root.classList.toggle('is-blank', blank)
    qa('.demo-pill').forEach(el => el.remove())
    qa('.blank-hint').forEach(el => el.remove())
    if (!blank) {
      const brand = q('.sidebar .brand')
      if (brand) {
        const pill = document.createElement('button')
        pill.type = 'button'
        pill.className = 'demo-pill'
        pill.textContent = '示例数据 · 开始使用'
        pill.addEventListener('click', openWelcome)
        brand.insertAdjacentElement('afterend', pill)
      }
      return
    }
    const page = q('.page')
    if (!page) return
    const head = page.querySelector('.page-head')
    const hints = {
      today: '还没有任务。点右上角「新建任务」，先写下一件今天要做的事。',
      tasks: '还没有任务。点右上角「新建任务」，从第一件开始。',
      notes: '还没有备忘。点右上角「新建备忘」，先把想法放进来。',
      track: '还没有长期目标。点右上角「调整」，加第一个方向。',
    }
    const hint = document.createElement('div')
    hint.className = 'blank-hint'
    hint.innerHTML = '<p class="blank-title">从空白开始</p><p class="blank-text">' + esc(hints[view] || '这里还是空的。') + '</p>'
    if (head) head.insertAdjacentElement('afterend', hint)
    else page.prepend(hint)
  }

  function taskInfoRows() {
    return qa('.task-row').filter(r => !r.classList.contains('is-removed') && (st.demo !== false || r.getAttribute('data-custom')))
  }

  function historyStats() {
    const hist = st.history || {}
    let current = 0
    for (let i = 0; i < 366; i += 1) {
      const d = new Date(); d.setDate(d.getDate() - i)
      if (hist[dateKey(d)]) current += 1
      else if (i > 0) break
    }
    let max = 0, run = 0
    Object.keys(hist).sort().forEach(k => { if (hist[k]) { run += 1; max = Math.max(max, run) } else run = 0 })
    const monday = new Date(); monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7))
    let weekDays = 0
    for (let i = 0; i < 7; i += 1) { const d = new Date(monday); d.setDate(monday.getDate() + i); if (hist[dateKey(d)]) weekDays += 1 }
    const activeDays = Object.values(hist).filter(Boolean).length
    return { current, max, weekDays, activeDays }
  }

  function computeCounts() {
    const done = st.done || {}
    const removed = st.removedTaskTitles || []
    let tasks = 0, today = 0
    if (st.demo !== false) {
      ;(SEARCH_INDEX.tasks || []).forEach(t => {
        if (removed.indexOf(t.title) >= 0) return
        if (done[t.key] || done[t.title]) return
        tasks += 1
        if (/^今天/.test(t.due || '')) today += 1
      })
    }
    ;(st.tasks || []).forEach(t => {
      if (t.done || t.removed) return
      tasks += 1
      if (/^今天/.test(t.due || '')) today += 1
    })
    const notes = st.demo !== false
      ? Math.max(0, (SEARCH_INDEX.notes || []).length + (st.customNotes || []).length - (st.removedNoteTitles || []).length)
      : Math.max(0, (st.customNotes || []).length - (st.removedNoteTitles || []).length)
    const track = Array.isArray(st.goals) ? st.goals.length : (st.demo !== false ? 4 : 0)
    return { today, tasks, notes, track }
  }

  function paintNavCounts() {
    const c = computeCounts()
    const map = { today: c.today, tasks: c.tasks, notes: c.notes, track: c.track }
    Object.keys(map).forEach(k => qa('.nav-' + k + ' .nav-count').forEach(el => { el.textContent = String(map[k]) }))
  }

  const PROJECT_LABELS = { work: '澜图 3.0 改版', spec: '设计规范手册', side: '花间茶事', life: '学习与生活', none: '未分类' }
  const PROJECT_COLORS = { work: '#18181b', spec: '#71717a', side: '#2563eb', life: '#a1a1aa', none: '#a1a1aa' }
  const PROJECT_BASE_ORDER = { work: 10, spec: 20, side: 30, life: 40 }
  const PROJECT_PALETTE = ['#18181b', '#71717a', '#2563eb', '#0f8f8e', '#9a6a4a', '#c2410c', '#7c3aed', '#be185d', '#4d7c0f', '#a1a1aa']

  function projectMeta(key) { return (st.projectMeta && st.projectMeta[key]) || {} }

  function projectLabel(key) {
    const meta = projectMeta(key)
    if (meta.label) return meta.label
    if (PROJECT_LABELS[key]) return PROJECT_LABELS[key]
    const custom = (st.customProjects || []).find(p => p.key === key)
    return custom ? custom.label : '工作日常'
  }

  function projectColor(key) {
    const meta = projectMeta(key)
    if (meta.color) return meta.color
    if (PROJECT_COLORS[key]) return PROJECT_COLORS[key]
    const custom = (st.customProjects || []).find(p => p.key === key)
    return (custom && custom.color) || '#2563eb'
  }

  function projectOrder(key) {
    const meta = projectMeta(key)
    if (typeof meta.order === 'number') return meta.order
    if (PROJECT_BASE_ORDER[key]) return PROJECT_BASE_ORDER[key]
    if (key === 'none') return 999
    return 100 + Math.max(0, (st.customProjects || []).findIndex(p => p.key === key))
  }

  function paintProjectDots() {
    qa('.proj-dot').forEach(dot => {
      const key = dot.getAttribute('data-proj')
      if (key) dot.style.background = projectColor(key)
    })
  }

  function refreshProjectLabels() {
    qa('.task-row, .dt-meta').forEach(row => {
      const dot = row.querySelector('.proj-dot')
      const span = row.querySelector('.proj')
      if (dot && span) span.innerHTML = '<i class="proj-dot" data-proj="' + esc(dot.getAttribute('data-proj')) + '"></i>' + esc(projectLabel(dot.getAttribute('data-proj')))
    })
    paintProjectDots()
  }

  function renameProject(key, label) {
    st.projectMeta = st.projectMeta || {}
    st.projectMeta[key] = Object.assign({}, st.projectMeta[key] || {}, { label })
    const custom = (st.customProjects || []).find(p => p.key === key)
    if (custom) custom.label = label
    save()
    syncProjectNav()
    refreshProjectLabels()
    refreshTaskUI()
  }

  function setProjectColor(key, color) {
    st.projectMeta = st.projectMeta || {}
    st.projectMeta[key] = Object.assign({}, st.projectMeta[key] || {}, { color })
    const custom = (st.customProjects || []).find(p => p.key === key)
    if (custom) custom.color = color
    save()
    syncProjectNav()
    paintProjectDots()
  }

  function moveProject(key, delta) {
    const defs = allProjectDefs().filter(d => d.key !== 'none')
    const ordered = defs.slice().sort((a, b) => projectOrder(a.key) - projectOrder(b.key))
    const idx = ordered.findIndex(d => d.key === key)
    const target = idx + delta
    if (idx < 0 || target < 0 || target >= ordered.length) return
    const moved = ordered.splice(idx, 1)[0]
    ordered.splice(target, 0, moved)
    st.projectMeta = st.projectMeta || {}
    ordered.forEach((d, i) => {
      st.projectMeta[d.key] = Object.assign({}, st.projectMeta[d.key] || {}, { order: 10 + i * 10 })
    })
    save()
    syncProjectNav()
    refreshProjectLabels()
  }

  function rowProjectKey(row) {
    const dot = row.querySelector('.proj-dot')
    return dot ? dot.getAttribute('data-proj') : ''
  }

  function setRowProject(row, key) {
    const dot = row.querySelector('.proj-dot')
    if (dot) dot.setAttribute('data-proj', key)
    const span = row.querySelector('.task-meta .proj, .dt-meta .proj')
    if (span) span.innerHTML = '<i class="proj-dot" data-proj="' + esc(key) + '"></i>' + esc(projectLabel(key))
    const detail = q('.detail .dt-meta .proj')
    if (detail && key === 'none' && selectedTask && keyOf(row) === selectedTask) {
      detail.innerHTML = '<i class="proj-dot" data-proj="none"></i>' + esc(projectLabel('none'))
    }
  }

  function allProjectDefs(includeHidden) {
    const defs = Object.keys(PROJECTS).map(k => ({ key: k, label: projectLabel(k), color: projectColor(k) }))
    ;(st.customProjects || []).forEach(p => { if (p && p.key) defs.push({ key: p.key, label: projectLabel(p.key), color: projectColor(p.key) }) })
    defs.push({ key: 'none', label: projectLabel('none'), color: projectColor('none') })
    const hidden = includeHidden ? [] : (st.hiddenProjects || [])
    return defs.filter(d => hidden.indexOf(d.key) < 0).sort((a, b) => projectOrder(a.key) - projectOrder(b.key))
  }

  function projectOptionsHtml(selected) {
    return allProjectDefs().map(d => '<option value="' + esc(d.key) + '"' + (d.key === selected ? ' selected' : '') + '>' + esc(d.label) + '</option>').join('')
  }

  function projectCount(key) {
    const rows = qa('.task-row')
    if (rows.length) return rows.filter(r => !r.classList.contains('is-removed') && rowProjectKey(r) === key && (st.demo !== false || r.getAttribute('data-custom'))).length
    const label = projectLabel(key)
    if (st.demo === false) return (st.tasks || []).filter(t => t.proj === key && !(st.taskOv[t.key] && st.taskOv[t.key].removed)).length
    let count = 0
    ;(SEARCH_INDEX.tasks || []).forEach(t => {
      const ov = st.taskOv[t.key]
      if (ov && ov.removed) return
      const proj = ov && ov.proj ? ov.proj : t.project
      if (proj === key || proj === label) count += 1
    })
    ;(st.tasks || []).forEach(t => {
      if (!(st.taskOv[t.key] && st.taskOv[t.key].removed) && t.proj === key) count += 1
    })
    return count
  }

  function syncProjectNav() {
    const box = q('aside .projects')
    if (!box) return
    qa('aside .project[data-custom="1"]').forEach(n => n.remove())
    const allDefs = allProjectDefs(true)
    const defs = allDefs.filter(d => d.key !== 'none' || projectCount('none') > 0)
    defs.forEach(d => {
      let base = qa('aside .project').find(row => rowProjectKey(row) === d.key)
      if (!base) {
        base = document.createElement('a')
        base.className = 'project'
        base.setAttribute('href', '#')
        base.setAttribute('data-custom', '1')
        base.innerHTML = '<i class="proj-dot" data-proj="' + esc(d.key) + '"></i><span></span><span class="project-count">0</span>'
        box.appendChild(base)
      }
      const name = base.querySelector('span')
      if (name) name.textContent = d.label
      const count = base.querySelector('.project-count')
      if (count) count.textContent = String(projectCount(d.key))
      base.style.display = (st.hiddenProjects || []).indexOf(d.key) >= 0 ? 'none' : ''
    })
    qa('aside .project').forEach(row => {
      if (!defs.some(d => d.key === rowProjectKey(row))) row.style.display = 'none'
    })
    defs.forEach(d => {
      const row = qa('aside .project').find(r => rowProjectKey(r) === d.key)
      if (row) box.appendChild(row)
    })
    paintProjectDots()
  }

  function openProjectManager() {
    if (view !== 'tasks') { navigate('tasks.html'); setTimeout(openProjectManager, 60); return }
    closeModal()
    const wrap = document.createElement('div')
    wrap.className = 'antou-modal'
    const defs = allProjectDefs(true).filter(d => d.key !== 'none' || projectCount('none') > 0)
    const rows = defs.map(d =>
      '<div class="am-proj-row" data-proj-row="' + esc(d.key) + '">' +
        '<div class="am-proj-main">' +
          '<i class="proj-dot" data-proj="' + esc(d.key) + '"></i>' +
          '<input class="am-proj-name" maxlength="12" value="' + esc(d.label) + '" aria-label="项目名">' +
          '<span class="am-proj-count">' + projectCount(d.key) + ' 件</span>' +
          (d.key === 'none' ? '' : '<button class="antou-btn antou-btn-sm am-proj-del" type="button" data-del="' + esc(d.key) + '">删除</button>') +
        '</div>' +
        '<div class="am-proj-tools">' +
          '<div class="am-swatches">' + PROJECT_PALETTE.map(c =>
            '<button type="button" class="am-swatch' + (projectColor(d.key) === c ? ' is-on' : '') + '" data-color="' + c + '" style="--c:' + c + '" aria-label="颜色 ' + c + '"></button>').join('') + '</div>' +
          (d.key === 'none' ? '' : '<span class="am-move"><button type="button" class="am-move-btn" data-move="-1" aria-label="上移">↑</button><button type="button" class="am-move-btn" data-move="1" aria-label="下移">↓</button></span>') +
        '</div>' +
      '</div>').join('')
    wrap.innerHTML = '<div class="antou-sheet am-sheet-sm am-proj-sheet" role="dialog" aria-modal="true"><h3>项目管理</h3>' +
      '<p class="am-message">改名字、换颜色、调顺序都只影响显示。删除项目不会删任务：任务会移到「未分类」，可以撤销。</p>' +
      '<div class="am-proj-list">' + rows + '</div>' +
      '<label>新建项目<input class="am-new-proj" placeholder="项目名，最多 12 个字" maxlength="12"></label>' +
      '<div class="am-foot"><button class="antou-btn" data-modal-close>关闭</button><button class="antou-btn antou-btn-dark" data-add-proj>新建</button></div></div>'
    root.appendChild(wrap)
    wrap.querySelector('[data-modal-close]').addEventListener('click', closeModal)
    wrap.querySelector('[data-add-proj]').addEventListener('click', () => {
      const input = wrap.querySelector('.am-new-proj')
      const name = input ? input.value.trim() : ''
      if (!name) { toast('先给项目起个名字'); return }
      const key = 'p' + Date.now().toString(36)
      st.customProjects = st.customProjects || []
      st.customProjects.push({ key, label: name, color: '#2563eb' })
      save(); syncProjectNav(); openProjectManager(); toast('已新建项目「' + name + '」')
    })
    qa('.am-proj-row', wrap).forEach(row => {
      const key = row.getAttribute('data-proj-row')
      const name = row.querySelector('.am-proj-name')
      const commit = () => {
        const value = name ? name.value.trim() : ''
        if (!value) { if (name) name.value = projectLabel(key); toast('项目名不能为空'); return }
        if (value === projectLabel(key)) return
        renameProject(key, value)
        toast('已改名为「' + value + '」')
      }
      if (name) {
        name.addEventListener('blur', commit)
        name.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); commit(); name.blur() } })
      }
      const del = row.querySelector('.am-proj-del')
      if (del) del.addEventListener('click', () => deleteProject(key))
      qa('.am-swatch', row).forEach(btn => btn.addEventListener('click', () => {
        setProjectColor(key, btn.getAttribute('data-color'))
        qa('.am-swatch', row).forEach(b => b.classList.toggle('is-on', b === btn))
        const dot = row.querySelector('.proj-dot')
        if (dot) dot.style.background = btn.getAttribute('data-color')
      }))
      qa('.am-move-btn', row).forEach(btn => btn.addEventListener('click', () => {
        moveProject(key, Number(btn.getAttribute('data-move')))
        openProjectManager()
      }))
    })
    wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
  }

  function deleteProject(key) {
    if (key === 'none') { toast('「未分类」是系统项目，不能删除'); return }
    const label = projectLabel(key)
    const rows = qa('.task-row').filter(r => !r.classList.contains('is-removed') && rowProjectKey(r) === key)
    const message = rows.length
      ? '「' + label + '」下的 ' + rows.length + ' 件任务会移到「未分类」，任务本身不会删除。'
      : '「' + label + '」下没有任务，可以直接删除。'
    openConfirm('删除项目', message, '删除项目', () => {
      const moves = rows.map(row => {
        const k = keyOf(row)
        const ov = Object.assign({}, st.taskOv[k] || {})
        return { row, key: k, had: Object.prototype.hasOwnProperty.call(ov, 'proj'), prev: ov.proj, prevDom: rowProjectKey(row) }
      })
      moves.forEach(m => {
        st.taskOv[m.key] = Object.assign({}, st.taskOv[m.key] || {}, { proj: 'none' })
        setRowProject(m.row, 'none')
      })
      st.hiddenProjects = st.hiddenProjects || []
      st.hiddenProjects.push(key)
      if (st.advFilter && st.advFilter.project === key) st.advFilter.project = 'all'
      save(); syncProjectNav(); refreshTaskUI(); closeModal(); openProjectManager()
      toast('已删除项目「' + label + '」，任务移到未分类', '撤销', () => {
        st.hiddenProjects = (st.hiddenProjects || []).filter(k => k !== key)
        moves.forEach(m => {
          if (m.had) st.taskOv[m.key] = Object.assign({}, st.taskOv[m.key] || {}, { proj: m.prev })
          else { const ov = Object.assign({}, st.taskOv[m.key] || {}); delete ov.proj; st.taskOv[m.key] = ov }
          setRowProject(m.row, m.prevDom)
        })
        save(); syncProjectNav(); refreshTaskUI(); openProjectManager()
      })
    })
  }

  function applyRelationOverlays() {
    const deadTasks = st.removedTaskTitles || []
    const deadNotes = st.removedNoteTitles || []
    qa('.rel-list a').forEach(a => {
      if (deadNotes.some(t => t && a.textContent.indexOf(t) >= 0)) a.style.display = 'none'
    })
    qa('.ed-rel .rel-chip').forEach(a => {
      if (deadTasks.some(t => t && a.textContent.indexOf(t) >= 0)) a.style.display = 'none'
    })
  }

  function refreshTaskCounts() {
    if (view !== 'tasks') return
    const rows = taskInfoRows()
    const active = rows.filter(r => !r.classList.contains('is-done'))
    const done = rows.length - active.length
    const total = active.length
    const over = active.filter(r => groupOfRow(r) === 'over').length
    const today = active.filter(r => groupOfRow(r) === 'today').length
    const week = active.filter(r => ['today', 'tomorrow', 'week'].indexOf(groupOfRow(r)) >= 0).length
    const title = q('.page-title')
    if (title) title.textContent = total ? (total + ' 件事在手，' + (over ? over + ' 件已经逾期。' : '今天做 ' + today + ' 件。')) : '还没有任务。'
    const tasksSub = q('.page-sub')
    if (tasksSub && !total && st.demo === false) tasksSub.textContent = '先写下一件要做的事。截止时间、优先级、项目都可以之后补。'
    const eyebrow = q('.eyebrow')
    if (eyebrow) eyebrow.textContent = '任务 · ' + Object.keys(PROJECTS).length + ' 个项目 · ' + total + ' 件在进行'
    const nums = qa('.filters .chip .num, .filters .chip span')
    if (nums[0]) nums[0].textContent = total
    if (nums[1]) nums[1].textContent = today
    if (nums[2]) nums[2].textContent = week
    if (nums[3]) nums[3].textContent = over
    qa('.task-group').forEach(group => {
      const titleEl = group.querySelector('.group-title')
      const key = groupKeyFromTitle(titleEl ? titleEl.textContent : '')
      const inGroup = rows.filter(r => groupOfRow(r) === key)
      const count = inGroup.filter(r => r.classList.contains('is-done')).length
      const countEl = group.querySelector('.group-count')
      if (countEl) countEl.textContent = inGroup.length + ' 件' + (count ? ' · ' + count + ' 件已完成' : '')
    })
    const nav = q('.nav-tasks .nav-count')
    if (nav) nav.textContent = total
    qa('.project').forEach(row => {
      const dot = row.querySelector('.proj-dot')
      const proj = dot ? dot.getAttribute('data-proj') : ''
      const countEl = row.querySelector('.project-count')
      if (countEl) countEl.textContent = active.filter(r => {
        const d = r.querySelector('.proj-dot')
        return d && d.getAttribute('data-proj') === proj
      }).length
      row.classList.toggle('is-on', row === q('.project.is-on') || !!(proj && proj === st.advFilter.project))
    })
  }

  function refreshToday() {
    if (view !== 'today') return
    const focus = qa('.focus-item').filter(r => !r.classList.contains('is-removed') && st.demo !== false)
    const done = focus.filter(r => r.classList.contains('is-done')).length
    const pill = q('.today-col .count-pill')
    if (pill) pill.textContent = done + ' / ' + focus.length
    const strong = q('.wm-bottom strong')
    if (strong) strong.textContent = st.weekDone
    const nextCount = qa('.next-item').filter(r => !r.classList.contains('is-removed')).length
    const weekTotal = Math.max(st.weekDone, st.weekDone + (focus.length - done) + nextCount)
    const total = q('.wm-total')
    if (total) total.textContent = weekTotal > 0 ? '/ ' + weekTotal : '件'
    const bar = q('.wm-bar i')
    if (bar) bar.style.width = Math.round((st.weekDone / Math.max(1, weekTotal)) * 100) + '%'
    const hs = historyStats()
    const streakEl = q('.wm-streak')
    if (streakEl) streakEl.textContent = '最长连续 ' + hs.max + ' 天'
    const pageTitle = q('.page-title')
    const pageSub = q('.page-sub')
    if (st.demo === false) {
      if (pageTitle) pageTitle.textContent = '今天，从一件小事开始。'
      if (pageSub) pageSub.textContent = '还没有安排。新建一件任务，或先记一条备忘。'
    } else if (!focus.length) {
      if (pageTitle) pageTitle.textContent = '今天，先留一点空白。'
      if (pageSub) pageSub.textContent = '还没有焦点任务。去任务里挑三件，或先记一条备忘。'
    }
    const counts = computeCounts()
    const foot = q('.page-foot')
    if (foot) foot.textContent = counts.tasks + ' 件任务 · 本周完成 ' + st.weekDone + ' 件 · 数据只存在这台设备上'
    let empty = q('.focus-list .antou-empty')
    if (!focus.length) {
      if (!empty) {
        empty = document.createElement('li')
        empty.className = 'antou-empty'
        empty.textContent = '今天没有焦点任务，去任务里挑三件。'
        const list = q('.focus-list')
        if (list) list.appendChild(empty)
      }
    } else if (empty) empty.remove()
  }

  function applyTaskFilter() {
    const chips = qa('.filters .chip')
    const mode = ['all', 'today', 'week', 'over'].indexOf(taskFilter) >= 0 ? taskFilter : 'all'
    const adv = st.advFilter || { project: 'all', prio: 'all', undone: false }
    let shown = 0
    qa('.task-group').forEach(group => {
      const titleEl = group.querySelector('.group-title')
      const key = groupKeyFromTitle(titleEl ? titleEl.textContent : '')
      let chipShow = mode === 'all' || (mode === 'today' && key === 'today') || (mode === 'week' && ['today', 'tomorrow', 'week'].indexOf(key) >= 0) || (mode === 'over' && key === 'over')
      let any = false
      group.querySelectorAll('.task-row').forEach(row => {
        const removed = row.classList.contains('is-removed')
        const dot = row.querySelector('.proj-dot')
        const proj = dot ? dot.getAttribute('data-proj') : 'work'
        const prioEl = row.querySelector('.prio')
        const prio = prioEl ? prioEl.textContent.replace(/\D/g, '') : ''
        const done = row.classList.contains('is-done')
        let show = chipShow && !removed
        if (show && adv.project !== 'all') show = proj === adv.project
        if (show && adv.prio !== 'all') show = prio === String(adv.prio)
        if (show && adv.undone) show = !done
        row.classList.toggle('is-filtered', !show)
        if (show) any = true
      })
      group.style.display = any ? '' : 'none'
      if (any) shown += 1
    })
    chips.forEach((chip, index) => chip.classList.toggle('is-on', ['all', 'today', 'week', 'over'][index] === mode))
    const filterBtn = q('.filters .btn-line')
    if (filterBtn) filterBtn.classList.toggle('is-on', adv.project !== 'all' || adv.prio !== 'all' || adv.undone)
    let empty = q('.tasks-col > .antou-empty')
    if (!shown) {
      if (!empty) {
        empty = document.createElement('div')
        empty.className = 'antou-empty'
        empty.textContent = '这个筛选下没有任务。换个条件，或者新建一件。'
        const col = q('.tasks-col')
        if (col) col.appendChild(empty)
      }
    } else if (empty) empty.remove()
  }

  function applySort() {
    qa('.task-group').forEach(group => {
      const ul = group.querySelector('.task-card ul')
      if (!ul) return
      const rows = [...ul.querySelectorAll('.task-row')]
      rows.sort((a, b) => {
        if (st.sort === 'prio') {
          const pa = Number((a.querySelector('.prio') || {}).textContent ? a.querySelector('.prio').textContent.replace(/\D/g, '') : 9)
          const pb = Number((b.querySelector('.prio') || {}).textContent ? b.querySelector('.prio').textContent.replace(/\D/g, '') : 9)
          return pa - pb
        }
        return Number(a.getAttribute('data-order') || 0) - Number(b.getAttribute('data-order') || 0)
      })
      rows.forEach(row => ul.appendChild(row))
    })
  }

  function applyCompact() {
    qa('.task-card').forEach(card => card.classList.toggle('is-compact', !!st.compact))
    const btns = qa('.view-toggle button')
    btns.forEach((btn, i) => btn.classList.toggle('is-on', st.compact ? i === 1 : i === 0))
  }

  function refreshTaskUI() {
    refreshTaskCounts()
    applyTaskFilter()
    refreshSidebar()
    if (view === 'today') refreshToday()
  }

  function renderProfile() {
    const p = st.profile || {}
    const name = (p.name || '我').trim() || '我'
    const role = (p.role || '').trim()
    const color = p.color || '#18181b'
    qa('.user').forEach(user => {
      const av = user.querySelector('.avatar')
      const nm = user.querySelector('.user-text strong')
      const rl = user.querySelector('.user-text span')
      if (av) { av.textContent = name.slice(0, 1); av.style.background = color; av.style.color = '#fff' }
      if (nm) nm.textContent = name
      if (rl) rl.textContent = role || '个人工作台'
    })
  }

  function openProfileEditor() {
    closeModal()
    const p = st.profile || {}
    const colors = [['#18181b', '墨黑'], ['#8C5E3C', '咖啡'], ['#2457F5', '蓝'], ['#0F8F8E', '青'], ['#D64545', '红']]
    const wrap = document.createElement('div')
    wrap.className = 'antou-modal'
    wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true"><h3>编辑资料</h3>' +
      '<label>名字<input class="pf-name" value="' + esc(p.name || '杨舒') + '" maxlength="12" placeholder="你的名字"></label>' +
      '<label>角色 / 一句话<input class="pf-role" value="' + esc(p.role || '产品设计') + '" maxlength="20" placeholder="产品设计"></label>' +
      '<label>头像颜色<select class="pf-color">' + colors.map(c => '<option value="' + c[0] + '"' + ((p.color || '#18181b') === c[0] ? ' selected' : '') + '>' + c[1] + '</option>').join('') + '</select></label>' +
      '<div class="am-foot am-foot-wrap"><button class="antou-btn" data-cancel>取消</button><button class="antou-btn antou-btn-dark" data-save-profile>保存资料</button></div></div>'
    root.appendChild(wrap)
    wrap.querySelector('[data-cancel]').addEventListener('click', closeModal)
    wrap.querySelector('[data-save-profile]').addEventListener('click', () => {
      const name = (wrap.querySelector('.pf-name').value || '').trim() || '我'
      const role = (wrap.querySelector('.pf-role').value || '').trim()
      st.profile = { name, role, color: wrap.querySelector('.pf-color').value }
      save(); renderProfile(); closeModal(); toast('资料已更新')
    })
    wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
  }

  function refreshSidebar() {
    const rows = taskInfoRows()
    if (rows.length) {
      const nav = q('.nav-tasks .nav-count')
      if (nav) nav.textContent = rows.filter(r => !r.classList.contains('is-done')).length
    }
    const notes = qa('.note-item').filter(n => !n.classList.contains('is-removed') && n.getAttribute('data-archived') !== '1')
    if (notes.length) {
      const nav = q('.nav-notes .nav-count')
      if (nav) nav.textContent = notes.length
    }
  }

  function selectTaskByKey(key, silent) {
    const row = qa('.task-row').find(r => keyOf(r) === key && !r.classList.contains('is-removed'))
    if (row) {
      selectTaskRow(row)
      if (!silent) row.scrollIntoView({ block: 'nearest' })
      return true
    }
    return false
  }

  function renameTask(key, value) {
    const title = String(value || '').trim()
    const oldRow = qa('.task-row').find(r => keyOf(r) === key)
    const oldTitle = oldRow ? titleOfTaskRow(oldRow) : ''
    if (!title) { if (oldRow) selectTaskRow(oldRow); return }
    const ov = Object.assign({}, st.taskOv[key] || {}, { title })
    st.taskOv[key] = ov
    save()
    qa('.task-row, .focus-item, .next-item').forEach(row => {
      if (keyOf(row) === key) {
        const t = row.querySelector('.task-title, .focus-title, .next-title')
        if (t) t.textContent = title
      }
    })
    if (view === 'tasks') {
      const detail = q('.detail .dt-title')
      if (detail && selectedTask === key) detail.textContent = title
    }
    if (view === 'today') refreshToday()
    toast('已改名')
  }

  function deleteTask(key) {
    const row = qa('.task-row').find(r => keyOf(r) === key)
    const title = row ? titleOfTaskRow(row) : ((q('.detail .dt-title') || {}).textContent || '')
    st.removedTaskTitles = st.removedTaskTitles || []
    if (title && st.removedTaskTitles.indexOf(title) < 0) st.removedTaskTitles.push(title)
    const subsBefore = st.subs[key] ? st.subs[key].slice() : null
    const subNamesBefore = st.subNames && st.subNames[key] ? st.subNames[key].slice() : null
    const attachBefore = st.attachments && st.attachments[key] ? st.attachments[key].slice() : null
    delete st.subs[key]
    if (st.subNames) delete st.subNames[key]
    if (st.attachments) delete st.attachments[key]
    if (focusTimer) stopFocus()
    const relNodes = []
    qa('.rel-list a, .ed-rel .rel-chip').forEach(a => {
      if (title && a.textContent.indexOf(title) >= 0) { a.style.display = 'none'; relNodes.push(a) }
    })
    const ov = Object.assign({}, st.taskOv[key] || {}, { removed: true })
    st.taskOv[key] = ov
    if (st.done[key]) { delete st.done[key]; st.weekDone = Math.max(0, st.weekDone - 1) }
    save()
    qa('.task-row, .focus-item, .next-item').forEach(r => { if (keyOf(r) === key) r.classList.add('is-removed') })
    if (selectedTask === key) {
      const next = taskInfoRows().find(r => !r.classList.contains('is-done'))
      if (next) selectTaskRow(next)
      else {
        selectedTask = null
        const dt = q('.detail .dt-title')
        if (dt) dt.textContent = '选一个任务看详情'
      }
    }
    refreshTaskUI()
    toast('已删除「' + title + '」，子任务与关联已一并处理', '撤销', () => {
      const back = Object.assign({}, st.taskOv[key] || {})
      delete back.removed
      if (Object.keys(back).length) st.taskOv[key] = back
      else delete st.taskOv[key]
      if (subsBefore) st.subs[key] = subsBefore
      if (subNamesBefore) { st.subNames = st.subNames || {}; st.subNames[key] = subNamesBefore }
      if (attachBefore) { st.attachments = st.attachments || {}; st.attachments[key] = attachBefore }
      st.removedTaskTitles = (st.removedTaskTitles || []).filter(t => t !== title)
      relNodes.forEach(a => { a.style.display = '' })
      save()
      qa('.task-row, .focus-item, .next-item').forEach(r => { if (keyOf(r) === key) r.classList.remove('is-removed') })
      refreshTaskUI()
    })
  }

  function setAdvFilter(patch) {
    st.advFilter = Object.assign({ project: 'all', prio: 'all', undone: false }, st.advFilter || {}, patch)
    save()
    applyTaskFilter()
    refreshTaskCounts()
  }

  /* ---------- filters ---------- */

  function convertNoteToTask() {
    const article = q('.ed:not(.ed-new)')
    if (!article) return
    const titleEl = article.querySelector('.ed-title')
    const title = titleEl ? titleEl.textContent.trim() : ''
    if (!title) { toast('这条备忘还没有内容'); return }
    if (st.tasks.some(task => task.title === title)) { toast('已经在任务里了'); return }
    st.tasks.unshift({ title: title, proj: 'work', note: '来自备忘', prio: 2, due: '今天', done: false })
    save()
    toast('已转为任务，在「任务」里')
  }

  /* ---------- tasks ---------- */

  function syncTaskCounts() {
    refreshTaskCounts()
  }

  function taskRow(task, index) {
    const li = document.createElement('li')
    li.className = 'task-row'
    li.setAttribute('data-key', task.key || uid('c:'))
    li.setAttribute('data-custom', '1')
    li.setAttribute('data-order', String(1000 + (index || 0)))
    li.innerHTML =
      '<label class="check"><input type="checkbox"><span class="box"><svg class="i i-14"><use href="#check"/></svg></span></label>' +
      '<div class="task-main"><p class="task-title">' + esc(task.title) + '</p>' +
      '<p class="task-meta"><span class="proj"><i class="proj-dot" data-proj="' + esc(task.proj) + '"></i>' + esc(projectLabel(task.proj)) + '</span>' +
      '<i class="sep-dot"></i><span>' + esc(task.note || '今天') + '</span></p></div>' +
      '<span class="prio prio-' + esc(task.prio) + '">P' + esc(task.prio) + '</span>' +
      '<span class="task-due">' + esc(task.due) + '</span>'
    return li
  }

  function injectTasks() {
    st.tasks.forEach((task, index) => {
      if (!task.key) { task.key = uid('c:'); }
      if (!task.group) task.group = 'today'
      const group = qa('.task-group').find(g => {
        const t = g.querySelector('.group-title')
        return groupKeyFromTitle(t ? t.textContent : '') === task.group
      }) || qa('.task-group')[0]
      const list = group && group.querySelector('.task-card ul')
      if (list) list.appendChild(taskRow(task, index))
    })
    save()
  }

  function detailBlocks(title) {
    const show = title === '完成「首页改版」的交互走查'
    qa('.detail .dt-block').forEach(block => {
      if (block.classList.contains('dt-attach-block')) { block.style.display = ''; return }
      const isRel = !!block.querySelector('.rel-list')
      block.style.display = (!isRel || show) ? '' : 'none'
    })
  }

  function bindDetailTitle(key) {
    const el = q('.detail .dt-title')
    if (!el) return
    el.setAttribute('contenteditable', 'plaintext-only')
    el.setAttribute('title', '点击可以改标题')
    el.onkeydown = (event) => {
      if (event.key === 'Enter') { event.preventDefault(); el.blur() }
      if (event.key === 'Escape') { el.textContent = (qa('.task-row').find(r => keyOf(r) === key) ? titleOfTaskRow(qa('.task-row').find(r => keyOf(r) === key)) : el.textContent); el.blur() }
    }
    el.onblur = () => renameTask(key, el.textContent)
  }

  function selectTaskRow(row) {
    qa('.task-row').forEach(r => r.classList.toggle('is-active', r === row))
    const titleEl = row.querySelector('.task-title')
    if (!titleEl) return
    const key = keyOf(row)
    const title = titleOfRowText(row)
    selectedTask = key
    const detail = q('.detail')
    if (!detail) return
    detail.setAttribute('data-key', key)
    const prio = row.querySelector('.prio')
    const due = row.querySelector('.task-due')
    const meta = row.querySelector('.task-meta')
    const dtTitle = detail.querySelector('.dt-title')
    if (dtTitle) dtTitle.textContent = title
    const tags = detail.querySelectorAll('.dt-tags .tag')
    if (tags[0] && prio) tags[0].textContent = prio.textContent.trim()
    if (tags[1]) tags[1].textContent = isDoneKey(key, title) ? '已完成' : '进行中'
    const dds = detail.querySelectorAll('.dt-meta dd')
    if (dds[0] && meta) dds[0].innerHTML = meta.innerHTML
    if (dds[1] && due) dds[1].textContent = due.textContent.trim()
    const tm = (st.taskMeta || {})[key]
    if (tm) {
      if (dds[0] && tm.project) dds[0].innerHTML = '<span class="proj"><i class="proj-dot" data-proj="' + esc(tm.project) + '"></i>' + esc(projectLabel(tm.project)) + '</span>'
      if (dds[1] && tm.due) dds[1].textContent = tm.due
      if (dds[2] && tm.estimate) dds[2].textContent = tm.estimate
      if (tm.prio && tags[0]) tags[0].textContent = 'P' + tm.prio
      paintProjectDots()
    }
    const box = detail.querySelector('.dt-title-row input')
    if (box) box.checked = isDoneKey(key, title)
    const ov = st.taskOv[key] || {}
    let noteEl = detail.querySelector('.dt-note')
    if (ov.note) {
      if (!noteEl) {
        noteEl = document.createElement('p')
        noteEl.className = 'dt-note'
        const metaEl = detail.querySelector('.dt-meta')
        if (metaEl) metaEl.after(noteEl)
      }
      noteEl.textContent = ov.note
    } else if (noteEl) noteEl.remove()
    detailBlocks(title)
    bindDetailTitle(key)
    renderSubtasks(key)
    renderAttachments(key)
    renderTaskSchedule(key)
    const more = detail.querySelector('.card-head .icon-btn')
    if (more) more.classList.add('dt-more')
  }

  function ensureSubtasks(key) {
    if (!st.subNames) st.subNames = {}
    if (!st.subs) st.subs = {}
    if (Array.isArray(st.subNames[key])) {
      if (!Array.isArray(st.subs[key])) st.subs[key] = st.subNames[key].map(() => false)
      return
    }
    const row = qa('.task-row').find(r => keyOf(r) === key)
    const title = row ? titleOfRowText(row) : ''
    if (!demoTemplateSubs) {
      const list = q('.sub-list')
      demoTemplateSubs = {
        names: list ? [...list.querySelectorAll('li')].map(li => { const n = li.querySelector('span:not(.box)'); return n ? n.textContent.trim() : '' }).filter(Boolean) : [],
        checks: list ? [...list.querySelectorAll('input[type="checkbox"]')].map(i => !!i.checked) : []
      }
    }
    const demo = title.indexOf('首页改版') >= 0
    const oldChecks = Array.isArray(st.subs[key]) ? st.subs[key] : null
    let names = demo ? demoTemplateSubs.names.slice() : []
    let checks = oldChecks || (demo ? demoTemplateSubs.checks.slice() : [])
    if (!names.length && checks.length) names = checks.map((_, i) => '子任务 ' + (i + 1))
    if (names.length && checks.length !== names.length) checks = names.map((_, i) => !!checks[i])
    st.subNames[key] = names
    st.subs[key] = checks
  }

  function updateSubCount(key) {
    const names = st.subNames[key] || []
    const checks = st.subs[key] || []
    const done = checks.filter(Boolean).length
    const count = q('.dt-block-count')
    if (count) count.textContent = done + ' / ' + names.length
    const bar = q('.dt-bar i')
    if (bar) bar.style.width = (names.length ? Math.round(done / names.length * 100) : 0) + '%'
  }

  function renderSubtasks(key) {
    ensureSubtasks(key)
    const list = q('.sub-list')
    if (!list) return
    const names = st.subNames[key] || []
    const checks = st.subs[key] || []
    if (!st.subDue[key] || typeof st.subDue[key] !== 'object') st.subDue[key] = {}
    const today = dateKey(new Date())
    list.innerHTML = names.length
      ? names.map((name, i) => {
          const due = st.subDue[key][name] || ''
          const over = due && due < today && !checks[i]
          return '<li draggable="true" data-sub-name="' + esc(name) + '" class="' + (checks[i] ? 'is-done' : '') + (over ? ' is-over' : '') + '">' +
            '<span class="sub-drag" aria-hidden="true">⋮⋮</span>' +
            '<label class="check check-sm"><input type="checkbox" ' + (checks[i] ? 'checked' : '') + '><span class="box"><svg class="i i-12"><use href="#check"/></svg></span></label>' +
            '<span class="sub-text">' + esc(name) + '</span>' +
            '<input type="date" class="sub-due' + (due ? ' has-value' : '') + '" value="' + esc(due) + '" aria-label="子任务截止日期" title="单条截止日期">' +
            '<button type="button" class="sub-del" title="删除子任务" aria-label="删除子任务">×</button></li>'
        }).join('')
      : '<li class="sub-empty">还没有子任务</li>'
    if (st.subDue[key] && !names.length) st.subDue[key] = {}
    let add = q('.sub-add-row')
    if (!add) {
      add = document.createElement('div')
      add.className = 'sub-add-row'
      add.innerHTML = '<input class="sub-add-input" maxlength="40" placeholder="加一个子任务，回车保存">'
      list.after(add)
    }
    updateSubCount(key)
  }

  function attachmentsOf(key) {
    if (!st.attachments) st.attachments = {}
    if (!Array.isArray(st.attachments[key])) st.attachments[key] = []
    return st.attachments[key]
  }

  function fmtBytes(n) {
    n = Number(n) || 0
    if (n < 1024) return n + ' B'
    if (n < 1024 * 1024) return (n / 1024).toFixed(0) + ' KB'
    return (n / 1024 / 1024).toFixed(1) + ' MB'
  }

  function attachTotal(key) {
    return attachmentsOf(key).reduce((sum, a) => sum + (Number(a.size) || 0), 0)
  }

  function renderAttachments(key) {
    if (view !== 'tasks') return
    const body = q('.detail-body')
    if (!body) return
    let block = q('.dt-attach-block')
    if (!block) {
      block = document.createElement('div')
      block.className = 'dt-block dt-attach-block'
      const last = body.querySelector('.rel-block') || body.querySelector('.dt-block:last-of-type')
      if (last && last.parentNode === body) last.after(block)
      else body.appendChild(block)
    }
    const items = attachmentsOf(key)
    block.innerHTML = '<div class="dt-block-head"><span class="dt-block-title">附件</span><span class="dt-block-count">' +
      (items.length ? items.length + ' 个 · ' + fmtBytes(attachTotal(key)) : '本机文件，随数据一起保存') + '</span></div>' +
      '<ul class="attach-list">' + (items.length ? items.map(a =>
        '<li><a class="attach-link" href="' + esc(a.data) + '" download="' + esc(a.name) + '">' + esc(a.name) + '</a>' +
        '<span class="attach-size">' + fmtBytes(a.size) + '</span>' +
        '<button type="button" class="attach-del" data-attach-id="' + esc(a.id) + '" aria-label="移除附件">×</button></li>'
      ).join('') : '<li class="attach-empty">还没有附件。加一份文件，任务换设备前记得导出备份。</li>') + '</ul>' +
      '<div class="attach-foot"><button type="button" class="attach-add"><svg class="i i-12"><use href="#plus"/></svg> 添加附件</button>' +
      '<span class="attach-tip">单个不超过 300 KB，单个任务合计不超过 1 MB</span></div>' +
      '<input type="file" class="attach-input" hidden>'
    const input = block.querySelector('.attach-input')
    block.querySelector('.attach-add').addEventListener('click', () => input.click())
    input.addEventListener('change', () => {
      const file = input.files && input.files[0]
      input.value = ''
      if (!file) return
      if (file.size > 300 * 1024) { toast('「' + file.name + '」超过 300 KB，换个小一点的'); return }
      if (attachTotal(key) + file.size > 1024 * 1024) { toast('这个任务的附件合计不能超过 1 MB'); return }
      const reader = new FileReader()
      reader.onload = () => {
        attachmentsOf(key).push({ id: uid('a:'), name: file.name, size: file.size, type: file.type || '', data: String(reader.result || '') })
        save()
        renderAttachments(key)
        toast('已添加附件「' + file.name + '」')
      }
      reader.onerror = () => toast('读取文件失败')
      reader.readAsDataURL(file)
    })
  }

  function removeAttachment(key, id) {
    const items = attachmentsOf(key)
    const idx = items.findIndex(a => a.id === id)
    if (idx < 0) return
    const before = items.slice()
    const gone = items[idx]
    items.splice(idx, 1)
    save()
    renderAttachments(key)
    toast('已移除附件「' + gone.name + '」', '撤销', () => {
      st.attachments[key] = before
      save()
      renderAttachments(key)
    })
  }

  const REPEAT_LABEL = { daily: '每天', weekly: '每周', monthly: '每月' }

  function pad2(n) { return String(n).padStart(2, '0') }

  function isoLocal(d) {
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + 'T' + pad2(d.getHours()) + ':' + pad2(d.getMinutes())
  }

  function fmtRemind(v) {
    if (!v) return ''
    const d = new Date(v)
    if (isNaN(d.getTime())) return String(v)
    return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes())
  }

  function taskTitleByKey(key) {
    const row = qa('.task-row').find(r => keyOf(r) === key)
    if (row) return titleOfTaskRow(row)
    const task = (st.tasks || []).find(t => t.key === key)
    return task ? task.title : ''
  }

  function renderTaskSchedule(key) {
    if (view !== 'tasks') return
    const body = q('.detail-body')
    if (!body) return
    let el = body.querySelector('.dt-sched')
    const remind = st.reminders && st.reminders[key]
    const repeat = st.repeats && st.repeats[key]
    if (!remind && !repeat) { if (el) el.remove(); return }
    if (!el) {
      el = document.createElement('p')
      el.className = 'dt-sched'
      const note = body.querySelector('.dt-note')
      const meta = body.querySelector('.dt-meta')
      if (note) note.after(el)
      else if (meta) meta.after(el)
      else body.prepend(el)
    }
    const parts = []
    if (remind) parts.push('提醒 ' + fmtRemind(remind))
    if (repeat) parts.push(REPEAT_LABEL[repeat] || '重复')
    el.innerHTML = '<svg class="i i-14"><use href="#bell"/></svg>' + esc(parts.join(' · ')) + '<span class="dt-sched-edit">修改</span>'
  }

  function openTaskScheduleEditor(key, title) {
    if (!key) return
    closeModal()
    const remind = (st.reminders && st.reminders[key]) || ''
    const repeat = (st.repeats && st.repeats[key]) || 'none'
    const wrap = document.createElement('div')
    wrap.className = 'antou-modal'
    wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true">' +
      '<h3>提醒与重复 · ' + esc(title || '') + '</h3>' +
      '<label>提醒时间<input type="datetime-local" class="am-remind-time" value="' + esc(remind) + '"></label>' +
      '<label>重复<select class="am-repeat-edit">' +
      '<option value="none"' + (repeat === 'none' ? ' selected' : '') + '>不重复</option>' +
      '<option value="daily"' + (repeat === 'daily' ? ' selected' : '') + '>每天</option>' +
      '<option value="weekly"' + (repeat === 'weekly' ? ' selected' : '') + '>每周</option>' +
      '<option value="monthly"' + (repeat === 'monthly' ? ' selected' : '') + '>每月</option>' +
      '</select></label>' +
      '<p class="am-hint">完成带重复的任务时，会自动生成下一次；提醒跟着下一次一起移。</p>' +
      '<div class="am-foot"><button class="antou-btn" data-cancel>取消</button><button class="antou-btn antou-btn-dark" data-save-schedule>保存</button></div></div>'
    root.appendChild(wrap)
    wrap.querySelector('[data-cancel]').addEventListener('click', closeModal)
    wrap.querySelector('[data-save-schedule]').addEventListener('click', () => {
      const time = wrap.querySelector('.am-remind-time').value
      const rep = wrap.querySelector('.am-repeat-edit').value
      st.reminders = st.reminders || {}
      st.repeats = st.repeats || {}
      if (time) st.reminders[key] = time
      else delete st.reminders[key]
      if (rep !== 'none') st.repeats[key] = rep
      else delete st.repeats[key]
      if (st.firedReminders) delete st.firedReminders[key]
      save()
      if (time) setTimeout(checkReminders, 400)
      closeModal()
      renderTaskSchedule(key)
      if (selectedTask === key) selectTaskByKey(key, true)
      toast(time || rep !== 'none' ? '已保存提醒设置' : '已关闭提醒与重复')
    })
    wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
  }

  function checkReminders() {
    if (!st.reminders) return
    const now = Date.now()
    st.firedReminders = st.firedReminders || {}
    let due = []
    Object.keys(st.reminders).forEach(key => {
      if (st.firedReminders[key] || st.done[key]) return
      const at = new Date(st.reminders[key]).getTime()
      if (!isFinite(at) || at > now) return
      st.firedReminders[key] = now
      due.push(key)
    })
    if (!due.length) return
    save()
    due.slice(0, 3).forEach(key => {
      const title = taskTitleByKey(key) || '有一件任务到点了'
      toast('提醒：' + title, '查看', () => {
        if (view !== 'tasks') navigate('tasks.html')
        setTimeout(() => selectTaskByKey(key), 30)
      })
      try {
        if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
          new Notification('案头提醒', { body: title })
        }
      } catch (e) {}
    })
  }

  function spawnRepeat(key) {
    const repeat = st.repeats && st.repeats[key]
    if (!repeat) return
    const row = qa('.task-row').find(r => keyOf(r) === key)
    if (!row) return
    const title = titleOfTaskRow(row)
    const projDot = row.querySelector('.proj-dot')
    const proj = projDot ? projDot.getAttribute('data-proj') : 'work'
    const prioEl = row.querySelector('.prio')
    const prio = prioEl ? prioEl.textContent.replace(/\D/g, '') : '2'
    let base = (st.reminders && st.reminders[key]) ? new Date(st.reminders[key]) : new Date()
    if (isNaN(base.getTime())) base = new Date()
    const next = new Date(base.getTime())
    if (repeat === 'daily') next.setDate(next.getDate() + 1)
    else if (repeat === 'weekly') next.setDate(next.getDate() + 7)
    else if (repeat === 'monthly') next.setMonth(next.getMonth() + 1)
    const today = new Date()
    const t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime()
    const d0 = new Date(next.getFullYear(), next.getMonth(), next.getDate()).getTime()
    const days = Math.round((d0 - t0) / 86400000)
    const due = days === 0 ? '今天' : days === 1 ? '明天' : (next.getMonth() + 1) + '.' + next.getDate()
    const task = { key: uid('r:'), title, proj, prio, due, note: REPEAT_LABEL[repeat] + '重复', group: days === 0 ? 'today' : days === 1 ? 'tomorrow' : days <= 7 ? 'week' : 'later' }
    st.tasks.push(task)
    if (st.reminders && st.reminders[key]) { st.reminders[task.key] = isoLocal(next) }
    st.repeats = st.repeats || {}
    st.repeats[task.key] = repeat
    save()
    const group = qa('.task-group').find(g => {
      const t = g.querySelector('.group-title')
      return groupKeyFromTitle(t ? t.textContent : '') === task.group
    }) || qa('.task-group')[0]
    const list = group && group.querySelector('.task-card ul')
    if (list) {
      const clone = row.cloneNode(true)
      clone.setAttribute('data-key', task.key)
      clone.setAttribute('data-custom', '1')
      clone.classList.remove('is-done', 'is-active', 'is-removed')
      const box = clone.querySelector('input[type="checkbox"]')
      if (box) box.checked = false
      const dueEl = clone.querySelector('.task-due')
      if (dueEl) { dueEl.textContent = due; dueEl.classList.remove('is-over') }
      const metaEl = clone.querySelector('.task-meta span:last-child')
      if (metaEl) metaEl.textContent = task.note
      list.appendChild(clone)
    }
    applyDone()
    refreshTaskUI()
    toast('已完成「' + title + '」，下一次「' + due + '」已生成', '查看', () => selectTaskByKey(task.key))
  }

  function titleOfRowText(row) {
    const t = row.querySelector('.task-title')
    return t ? t.textContent.trim() : ''
  }

  function toggleSelectedTask() {
    if (!selectedTask) return
    const row = qa('.task-row').find(r => keyOf(r) === selectedTask)
    if (!row) return
    const title = titleOfRowText(row)
    const next = !isDoneKey(selectedTask, title)
    setDoneKey(selectedTask, title, next)
    st.weekDone = Math.max(0, st.weekDone + (next ? 1 : -1))
    save()
    applyDone()
    const box = q('.detail .dt-title-row input')
    if (box) box.checked = next
    refreshTaskUI()
    toast(next ? '已标记完成' : '已恢复未完成')
  }

  function openTaskModal() {
    closeModal()
    const wrap = document.createElement('div')
    wrap.className = 'antou-modal'
    wrap.innerHTML =
      '<div class="antou-sheet" role="dialog" aria-modal="true" aria-label="新建任务">' +
      '<h3>新建任务</h3>' +
      '<label>任务<input class="am-title" placeholder="要做什么？" maxlength="80" autofocus></label>' +
      '<label>项目<select class="am-proj">' +
      projectOptionsHtml() +
      '</select></label>' +
      '<label>优先级<select class="am-prio"><option value="1">P1 · 今天必须做完</option><option value="2" selected>P2 · 这周要做</option><option value="3">P3 · 有空再说</option></select></label>' +
      '<label>截止<select class="am-due"><option value="today" selected>今天</option><option value="tomorrow">明天</option><option value="week">本周内</option><option value="later">以后</option></select></label>' +
      '<label>提醒<input type="datetime-local" class="am-remind" aria-label="提醒时间（可留空）"></label>' +
      '<label>重复<select class="am-repeat"><option value="none">不重复</option><option value="daily">每天</option><option value="weekly">每周</option><option value="monthly">每月</option></select></label>' +
      '<div class="am-foot"><button class="antou-btn" data-modal-close>取消</button><button class="antou-btn antou-btn-dark" data-add-task>添加任务</button></div>' +
      '</div>'
    root.appendChild(wrap)
    const input = wrap.querySelector('.am-title')
    if (input) { input.focus(); input.addEventListener('keydown', e => { if (e.key === 'Enter') addTaskFrom(wrap) }) }
    wrap.querySelector('[data-add-task]').addEventListener('click', () => addTaskFrom(wrap))
    wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
  }

  const DUE_LABEL = { today: '今天', tomorrow: '明天', week: '本周内', later: '以后' }

  function addTaskFrom(wrap) {
    const input = wrap.querySelector('.am-title')
    const title = input ? input.value.trim() : ''
    if (!title) { toast('先给任务起个名字'); return }
    const proj = wrap.querySelector('.am-proj').value
    const prio = wrap.querySelector('.am-prio').value
    const dueKey = wrap.querySelector('.am-due').value
    const due = DUE_LABEL[dueKey] || '今天'
    const task = { key: uid('c:'), title, proj, prio, due, note: due, group: dueKey }
    const remind = wrap.querySelector('.am-remind') ? wrap.querySelector('.am-remind').value : ''
    const repeat = wrap.querySelector('.am-repeat') ? wrap.querySelector('.am-repeat').value : 'none'
    st.tasks.push(task)
    if (remind) { st.reminders = st.reminders || {}; st.reminders[task.key] = remind }
    if (repeat && repeat !== 'none') { st.repeats = st.repeats || {}; st.repeats[task.key] = repeat }
    save()
    if (remind) setTimeout(checkReminders, 400)
    closeModal()
    const group = qa('.task-group').find(g => {
      const t = g.querySelector('.group-title')
      return groupKeyFromTitle(t ? t.textContent : '') === dueKey
    }) || qa('.task-group')[0]
    const list = group && group.querySelector('.task-card ul')
    if (list) {
      const row = taskRow(task, st.tasks.length)
      list.appendChild(row)
      applySort()
      applyDone()
      selectTaskRow(row)
      row.scrollIntoView({ block: 'nearest' })
    }
    refreshTaskUI()
    toast('已加到「' + (group ? (group.querySelector('.group-title') || {}).textContent.split('·')[0].trim() : '今天') + '」')
  }

  /* ---------- notes helpers ---------- */

  function noteKey(item) {
    let key = item.getAttribute('data-key')
    if (!key) {
      const t = item.querySelector('.ni-title')
      key = 'n:' + encodeURIComponent(t ? t.textContent.trim() : '')
      item.setAttribute('data-key', key)
    }
    return key
  }

  function noteIsArchived(item) { return item.getAttribute('data-archived') === '1' }
  function noteIsRemoved(item) { return item.classList.contains('is-removed') }

  function applyNoteOverlays() {
    qa('.note-item').forEach(item => {
      const ov = st.noteOv[noteKey(item)]
      if (!ov) return
      if (ov.removed) item.classList.add('is-removed')
      if (ov.archived) item.setAttribute('data-archived', '1')
      const t = item.querySelector('.ni-title')
      if (ov.title && t) t.textContent = ov.title
    })
  }

  function allTags() {
    const out = TAGS.slice()
    ;(st.customTags || []).forEach(t => { if (t && out.indexOf(t) < 0) out.push(t) })
    return out
  }

  function noteTags(item) {
    const key = noteKey(item)
    const ov = st.noteOv[key]
    if (ov && Array.isArray(ov.tags)) return ov.tags.filter(Boolean)
    const tag = item.querySelector('.ni-top .tag, .ni-tag')
    return tag && tag.textContent.trim() && tag.textContent.trim() !== '未整理' ? [tag.textContent.trim()] : []
  }

  function articleTags(article) {
    const key = article.classList.contains('ed-new') ? null : ('n:' + encodeURIComponent(article.getAttribute('data-note') || ''))
    const ov = key ? st.noteOv[key] : null
    if (ov && Array.isArray(ov.tags)) return ov.tags.slice()
    return qa('.ed-tags .tag-line.is-on', article).map(t => t.textContent.trim()).filter(Boolean)
  }

  function renderEditorTags(article, tags, isNew) {
    if (!article) return
    let box = article.querySelector('.ed-tags')
    if (!box) {
      box = document.createElement('div')
      box.className = 'ed-tags ed-tags-read'
      const meta = article.querySelector('.ed-meta')
      if (meta) meta.after(box)
      else article.querySelector('.ed-content').appendChild(box)
      box.innerHTML = '<span class="ed-tags-label">标签</span>'
    }
    const chosen = (tags || []).slice()
    const chips = allTags().map(t => '<span class="tag tag-line' + (chosen.indexOf(t) >= 0 ? ' is-on' : '') + '" data-tag="' + esc(t) + '">' + esc(t) + '</span>').join('')
    const add = '<button class="tag tag-dashed ed-tag-add" type="button"><svg class="i i-12"><use href="#plus"/></svg>新标签</button>'
    box.innerHTML = '<span class="ed-tags-label">标签</span>' + chips + add
  }

  function currentEditorArticle() {
    return q('.ed-new') || q('.ed:not(.ed-new)')
  }

  function persistArticleTags(article, tags) {
    if (!article || article.classList.contains('ed-new')) return
    const title = article.getAttribute('data-note') || ''
    const key = 'n:' + encodeURIComponent(title)
    const ov = Object.assign({}, st.noteOv[key] || {})
    if (tags.length) ov.tags = tags
    else delete ov.tags
    if (Object.keys(ov).length) st.noteOv[key] = ov
    else delete st.noteOv[key]
    const item = qa('.note-item').find(i => (i.querySelector('.ni-title') || {}).textContent === title)
    if (item) {
      const tag = item.querySelector('.ni-top .tag, .ni-tag')
      if (tag) tag.textContent = tags[0] || '未整理'
    }
    save()
    refreshNoteCounts()
  }

  function addCustomTag(name) {
    const value = String(name || '').trim().slice(0, 6)
    if (!value) return ''
    st.customTags = st.customTags || []
    if (allTags().indexOf(value) < 0) st.customTags.push(value)
    save()
    if (view === 'notes') refreshNoteCounts()
    return value
  }

  function refreshNoteCounts() {
    if (view !== 'notes') return
    const items = qa('.note-item')
    const visible = items.filter(i => !noteIsRemoved(i) && !noteIsArchived(i))
    const archived = items.filter(i => !noteIsRemoved(i) && noteIsArchived(i))
    const box = q('.notes-chips')
    if (!box) return
    const kept = q('.notes-chips .nchip[data-archived-chip]')
    box.innerHTML = ''
    const total = document.createElement('button')
    total.type = 'button'
    total.className = 'nchip' + (noteFilter === 'all' ? ' is-on' : '')
    total.innerHTML = '全部 <span>' + visible.length + '</span>'
    box.appendChild(total)
    allTags().forEach(tag => {
      const n = visible.filter(i => noteTags(i).indexOf(tag) >= 0).length
      const chip = document.createElement('button')
      chip.type = 'button'
      chip.className = 'nchip' + (noteFilter === tag ? ' is-on' : '')
      chip.innerHTML = esc(tag) + ' <span>' + n + '</span>'
      box.appendChild(chip)
    })
    if (archived.length) {
      const arch = document.createElement('button')
      arch.type = 'button'
      arch.className = 'nchip' + (noteFilter === '已归档' ? ' is-on' : '')
      arch.setAttribute('data-archived-chip', '1')
      arch.innerHTML = '已归档 <span>' + archived.length + '</span>'
      box.appendChild(arch)
    }
    const eyebrow = q('.eyebrow')
    if (eyebrow) eyebrow.textContent = '备忘 · ' + visible.length + ' 条 · 上次整理 12.08'
    const nav = q('.nav-notes .nav-count')
    if (nav) nav.textContent = visible.length
    const sub = q('.page-sub')
    if (sub && visible.length) sub.textContent = '每周五花 10 分钟整理一次。能被行动的，就转成任务；不能的，就留在这里慢慢长。'
  }

  function noteFilterApply(item) {
    if (noteFilter === '已归档') return noteIsArchived(item)
    if (noteFilter !== 'all') return noteTags(item).indexOf(noteFilter) >= 0
    return !noteIsArchived(item)
  }

  function applyNoteFilter() {
    const items = qa('.note-item')
    let shown = 0
    items.forEach(item => {
      if (noteIsRemoved(item)) { item.style.display = 'none'; return }
      let show = noteFilterApply(item)
      if (show && st.noteQuery) {
        const text = item.textContent || ''
        show = text.toLowerCase().indexOf(String(st.noteQuery).toLowerCase()) >= 0
      }
      item.style.display = show ? '' : 'none'
      if (show) shown += 1
    })
    qa('.notes-chips .nchip').forEach(chip => {
      const label = chip.textContent.replace(/\d+/g, '').trim()
      chip.classList.toggle('is-on', (label === '全部' && noteFilter === 'all') || label === noteFilter)
    })
    let empty = q('.note-list + .antou-empty, .note-list .antou-empty')
    if (!shown) {
      if (!empty) {
        empty = document.createElement('div')
        empty.className = 'antou-empty'
        empty.textContent = noteFilter === '已归档' ? '还没有归档的备忘。' : '没有匹配的备忘，换个词试试。'
        const list = q('.note-list')
        if (list) list.after(empty)
      }
    } else if (empty) empty.remove()
  }

  function archiveCurrentNote(toArchived) {
    const article = q('.ed-doc') || q('.ed:not(.ed-new)')
    if (!article) return
    const title = article.getAttribute('data-note')
    if (!title) return
    const item = qa('.note-item').find(i => (i.querySelector('.ni-title') || {}).textContent === title)
    if (!item) return
    const key = noteKey(item)
    const ov = Object.assign({}, st.noteOv[key] || {})
    if (toArchived) ov.archived = true
    else delete ov.archived
    st.noteOv[key] = ov
    save()
    if (toArchived) item.setAttribute('data-archived', '1')
    else item.removeAttribute('data-archived')
    refreshNoteCounts()
    applyNoteFilter()
    toast(toArchived ? '已归档「' + title + '」' : '已恢复「' + title + '」')
    if (toArchived) {
      const next = qa('.note-item').find(i => !noteIsRemoved(i) && !noteIsArchived(i))
      if (next) selectPaper((next.querySelector('.ni-title') || {}).textContent.trim())
    }
  }

  function deleteCurrentNote() {
    const article = q('.ed-doc') || q('.ed:not(.ed-new)')
    if (!article) return
    const title = article.getAttribute('data-note')
    if (!title) return
    openConfirm('删除备忘', '「' + title + '」会被删除，可以撤销。', '删除', () => {
      const item = qa('.note-item').find(i => (i.querySelector('.ni-title') || {}).textContent === title)
      if (!item) return
      const key = noteKey(item)
      st.noteOv[key] = Object.assign({}, st.noteOv[key] || {}, { removed: true })
      st.removedNoteTitles = st.removedNoteTitles || []
      if (st.removedNoteTitles.indexOf(title) < 0) st.removedNoteTitles.push(title)
      const relNodes = []
      qa('.rel-list a').forEach(a => { if (a.textContent.indexOf(title) >= 0) { a.style.display = 'none'; relNodes.push(a) } })
      save()
      item.classList.add('is-removed')
      refreshNoteCounts()
      applyNoteFilter()
      const next = qa('.note-item').find(i => !noteIsRemoved(i) && !noteIsArchived(i))
      if (next) selectPaper((next.querySelector('.ni-title') || {}).textContent.trim())
      toast('已删除「' + title + '」', '撤销', () => {
        const ov = Object.assign({}, st.noteOv[key] || {})
        delete ov.removed
        if (Object.keys(ov).length) st.noteOv[key] = ov
        else delete st.noteOv[key]
        relNodes.forEach(a => { a.style.display = '' })
        st.removedNoteTitles = (st.removedNoteTitles || []).filter(t => t !== title)
        save()
        item.classList.remove('is-removed')
        refreshNoteCounts()
        applyNoteFilter()
      })
    })
  }

  function applyMemoOverlays() {
    qa('.memo-item').forEach(item => {
      const key = memoKey(item)
      const ov = st.memoOv[key]
      if (!ov) return
      if (ov.removed) item.classList.add('is-removed')
      const text = item.querySelector('.memo-text')
      if (ov.text && text) text.textContent = ov.text
      const tag = item.querySelector('.tag')
      if (ov.tag && tag) tag.textContent = ov.tag
    })
  }

  function memoKey(item) {
    let key = item.getAttribute('data-key')
    if (!key) {
      const text = item.querySelector('.memo-text')
      key = 'm:' + encodeURIComponent(text ? text.textContent.trim() : '')
      item.setAttribute('data-key', key)
    }
    return key
  }

  function openMemoDetail(item) {
    const key = memoKey(item)
    const text = (item.querySelector('.memo-text') || {}).textContent || ''
    const tag = (item.querySelector('.tag') || {}).textContent || '灵感'
    closeModal()
    const wrap = document.createElement('div')
    wrap.className = 'antou-modal'
    wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true">' +
      '<h3>这条速记</h3>' +
      '<label>内容<textarea class="am-memo" rows="4" maxlength="280">' + esc(text) + '</textarea></label>' +
      '<label>标签<select class="am-tag">' + TAGS.map(t => '<option' + (t === tag ? ' selected' : '') + '>' + t + '</option>').join('') + '</select></label>' +
      '<div class="am-foot am-foot-wrap"><button class="antou-btn" data-memo-del>删除</button><button class="antou-btn" data-memo-to-note>转成备忘</button><button class="antou-btn antou-btn-dark" data-memo-save>保存</button></div></div>'
    root.appendChild(wrap)
    wrap.querySelector('[data-memo-save]').addEventListener('click', () => {
      const nextText = wrap.querySelector('.am-memo').value.trim()
      if (!nextText) { toast('内容不能为空'); return }
      st.memoOv[key] = Object.assign({}, st.memoOv[key] || {}, { text: nextText, tag: wrap.querySelector('.am-tag').value })
      save()
      closeModal()
      render('today', { keepScroll: true })
      toast('已更新速记')
    })
    wrap.querySelector('[data-memo-del]').addEventListener('click', () => {
      st.memoOv[key] = Object.assign({}, st.memoOv[key] || {}, { removed: true })
      save()
      closeModal()
      render('today', { keepScroll: true })
      toast('已删除速记', '撤销', () => {
        const ov = Object.assign({}, st.memoOv[key] || {})
        delete ov.removed
        if (Object.keys(ov).length) st.memoOv[key] = ov
        else delete st.memoOv[key]
        save()
        render('today', { keepScroll: true })
      })
    })
    wrap.querySelector('[data-memo-to-note]').addEventListener('click', () => {
      const bodyText = wrap.querySelector('.am-memo').value.trim()
      if (!bodyText) { toast('内容不能为空'); return }
      const title = bodyText.slice(0, 18) + (bodyText.length > 18 ? '…' : '')
      const note = { id: uid('n:'), title, tag: wrap.querySelector('.am-tag').value, time: '刚刚', preview: bodyText.slice(0, 44) }
      st.customNotes.unshift(note)
      st.notes[title] = '<p>' + esc(bodyText) + '</p>'
      st.selectedNote = title
      save()
      closeModal()
      toast('已转成备忘', '去查看', () => { navigate('notes.html'); selectedNote = title })
    })
    wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
  }

  function hydrateTrack() { renderTrack() }

  /* ---------- notes ---------- */

  function noteItems() {
    return qa('.note-item').map(el => ({
      el,
      title: (el.querySelector('.ni-title') || {}).textContent || '',
      tag: (el.querySelector('.tag') || {}).textContent || '灵感',
      time: (el.querySelector('.ni-time') || {}).textContent || '',
      preview: (el.querySelector('.ni-preview') || {}).textContent || '',
    }))
  }

  function injectCustomNotes() {
    const list = q('.note-list')
    if (!list) return
    for (let i = st.customNotes.length - 1; i >= 0; i += -1) {
      const note = st.customNotes[i]
      const a = document.createElement('a')
      a.className = 'note-item'
      a.setAttribute('data-custom', '1')
      a.href = 'notes.html'
      a.setAttribute('data-key', note.id || ('n:' + encodeURIComponent(note.title)))
      a.innerHTML =
        '<div class="ni-top"><span class="tag tag-line">' + esc(note.tag) + '</span><time class="ni-time">' + esc(note.time) + '</time></div>' +
        '<p class="ni-title">' + esc(note.title) + '</p>' +
        '<p class="ni-preview">' + esc(note.preview) + '</p>'
      list.insertBefore(a, list.firstChild)
    }
  }

  function setupPaper() {
    const article = q('.ed:not(.ed-new)')
    if (!article) return
    let body = article.querySelector('.ed-body')
    if (!body) {
      body = document.createElement('div')
      body.className = 'ed-body'
      body.setAttribute('contenteditable', 'true')
      body.setAttribute('spellcheck', 'false')
      const meta = article.querySelector('.ed-meta')
      if (!meta) return
      const relation = article.querySelector('.ed-rel')
      let node = meta.nextSibling
      while (node && node !== relation) {
        const next = node.nextSibling
        body.appendChild(node)
        node = next
      }
      meta.after(body)
    }
    body.setAttribute('contenteditable', 'true')
    const active = noteItems().find(item => item.el.classList.contains('is-active')) || noteItems()[0]
    if (active) selectPaper(active.title)
  }

  function charCount(html) {
    const div = document.createElement('div')
    div.innerHTML = html || ''
    return String(div.textContent || '').replace(/\s/g, '').length
  }

  function noteTitleOf(key, fallback) {
    const title = st.noteTitles && st.noteTitles[key]
    return (title && title.trim()) || fallback
  }

  function applyNoteTitles() {
    qa('.note-item').forEach(item => {
      const key = noteKey(item)
      const title = st.noteTitles && st.noteTitles[key]
      const titleNode = item.querySelector('.ni-title')
      if (title && titleNode) titleNode.textContent = title
    })
  }

  function renameNote(key, nextTitle, titleEl) {
    const clean = (nextTitle || '').replace(/\s+/g, ' ').trim().slice(0, 60)
    const item = qa('.note-item').find(i => noteKey(i) === key)
    const fallback = item ? (item.querySelector('.ni-title') || {}).textContent : (titleEl ? titleEl.textContent : '')
    const title = clean || fallback
    if (!st.noteTitles) st.noteTitles = {}
    st.noteTitles[key] = title
    const titleNode = item && item.querySelector('.ni-title')
    if (titleNode) titleNode.textContent = title
    const article = q('.ed-doc')
    if (article) {
      article.setAttribute('data-note', title)
      const crumb = article.querySelector('.ed-crumb-now')
      if (crumb) crumb.textContent = title
    }
    selectedNote = title
    st.selectedNote = title
    save()
    toast('标题已更新')
  }

  function makeNoteTitleEditable(key, titleEl, currentTitle) {
    titleEl.setAttribute('contenteditable', 'true')
    titleEl.setAttribute('spellcheck', 'false')
    titleEl.setAttribute('role', 'textbox')
    titleEl.setAttribute('aria-label', '备忘标题')
    titleEl.onkeydown = event => {
      if (event.key === 'Enter') { event.preventDefault(); titleEl.blur() }
      if (event.key === 'Escape') { titleEl.textContent = currentTitle; titleEl.blur() }
    }
    titleEl.onblur = () => {
      const next = (titleEl.textContent || '').trim()
      if (!next) { titleEl.textContent = currentTitle; return }
      if (next !== currentTitle) renameNote(key, next, titleEl)
    }
  }

  function selectPaper(title) {
    const items = noteItems()
    const note = items.find(item => item.title === title) || items[0]
    if (!note) return
    const article = q('.ed:not(.ed-new)')
    if (!article) return
    const body = article.querySelector('.ed-body')
    if (!body) return
    const current = article.getAttribute('data-note') || ''
    if (current && body) st.notes[current] = body.innerHTML
    if (!st.notes[note.title] && !current) st.notes[note.title] = body.innerHTML
    if (!st.notes[note.title]) st.notes[note.title] = '<p>' + esc(note.preview) + '</p>'
    if (note.title !== current) body.innerHTML = st.notes[note.title]
    article.setAttribute('data-note', note.title)
    article.setAttribute('data-key', noteKey(note.el))
    selectedNote = note.title
    st.selectedNote = note.title
    save()
    items.forEach(item => item.el.classList.toggle('is-active', item.el === note.el))
    const nkey = noteKey(article)
    const shownTitle = noteTitleOf(nkey, note.title)
    const titleEl = article.querySelector('.ed-title')
    if (titleEl) {
      titleEl.textContent = shownTitle
      makeNoteTitleEditable(nkey, titleEl, shownTitle)
    }
    const crumb = article.querySelector('.ed-crumb-now')
    if (crumb) crumb.textContent = shownTitle
    const meta = article.querySelector('.ed-meta')
    if (meta) {
      const relCount = article.querySelectorAll('.ed-rel .rel-chip').length
      meta.textContent = note.time + ' · ' + charCount(st.notes[note.title]) + ' 字' + (relCount ? ' · 关联 ' + relCount + ' 件任务' : '')
    }
    const seedTags = (st.noteOv[noteKey(note.el)] && st.noteOv[noteKey(note.el)].tags) || (() => {
      const tag = note.el.querySelector('.ni-top .tag, .ni-tag')
      return tag && tag.textContent.trim() && tag.textContent.trim() !== '未整理' ? [tag.textContent.trim()] : []
    })()
    renderEditorTags(article, seedTags, false)
    const archBtn = article.querySelector('.ed-foot-actions .ed-archive')
    if (archBtn) archBtn.textContent = noteIsArchived(note.el) ? '恢复' : '归档'
  }

  function setupNewNote() {
    const article = q('.ed-new')
    if (!article) return
    const area = article.querySelector('.ed-new-area')
    const title = article.querySelector('.ed-title')
    if (area) {
      area.setAttribute('contenteditable', 'true')
      area.setAttribute('spellcheck', 'false')
      area.addEventListener('focus', () => {
        const ghost = area.querySelector('.ed-new-ghost')
        if (ghost) ghost.remove()
      }, { once: true })
      setTimeout(() => area.focus(), 60)
    }
    if (title) title.setAttribute('contenteditable', 'true')
    renderEditorTags(article, [], true)
  }

  function saveNewNote() {
    const article = q('.ed-new')
    if (!article) return
    const area = article.querySelector('.ed-new-area')
    const titleEl = article.querySelector('.ed-title')
    const title = (titleEl ? titleEl.textContent : '').trim() || '未命名备忘'
    const html = area ? area.innerHTML.trim() : ''
    const text = area ? area.textContent.trim() : ''
    if (!text) { toast('先写点什么再保存'); return }
    const tags = qa('.ed-tags .tag-line.is-on', article).map(t => t.textContent.trim()).filter(Boolean)
    const tag = tags[0] || '灵感'
    const note = { id: uid('n:'), title, tag, tags, time: '刚刚', preview: text.slice(0, 44) }
    st.customNotes.unshift(note)
    st.noteOv['n:' + encodeURIComponent(title)] = Object.assign({}, st.noteOv['n:' + encodeURIComponent(title)] || {}, { tags })
    st.notes[title] = html
    st.selectedNote = title
    selectedNote = title
    save()
    notesNew = false
    render('notes', { notesNew: false })
    selectPaper(title)
    toast('已保存到本机')
  }

  /* ---------- memos ---------- */

  function injectMemos() {
    const list = q('.memo-list')
    if (!list) return
    for (let i = st.memos.length - 1; i >= 0; i += -1) {
      const memo = st.memos[i]
      const li = document.createElement('li')
      li.innerHTML =
        '<a class="memo-item" data-custom="1" href="notes.html" data-key="' + esc(memo.id || ('m:' + encodeURIComponent(memo.text))) + '"><span class="tag tag-line">' + esc(memo.tag) + '</span>' +
        '<span class="memo-text">' + esc(memo.text) + '</span><span class="memo-when">刚刚</span></a>'
      list.insertBefore(li, list.firstChild)
    }
  }

  function openMemoModal() {
    closeModal()
    const wrap = document.createElement('div')
    wrap.className = 'antou-modal'
    wrap.innerHTML =
      '<div class="antou-sheet" role="dialog" aria-modal="true" aria-label="记一笔">' +
      '<h3>记一笔</h3>' +
      '<label>内容<textarea class="am-memo" rows="4" maxlength="280" placeholder="先写下来，之后再整理。"></textarea></label>' +
      '<label>标签<select class="am-tag">' + allTags().map(t => '<option>' + esc(t) + '</option>').join('') + '</select></label>' +
      '<div class="am-foot"><button class="antou-btn" data-modal-close>取消</button><button class="antou-btn antou-btn-dark" data-add-memo>存到速记</button></div>' +
      '</div>'
    root.appendChild(wrap)
    const area = wrap.querySelector('.am-memo')
    if (area) area.focus()
    wrap.querySelector('[data-add-memo]').addEventListener('click', () => {
      const text = area.value.trim()
      if (!text) { toast('还没有内容'); return }
      const tag = wrap.querySelector('.am-tag').value
      st.memos.unshift({ id: uid('m:'), text, tag })
      save()
      closeModal()
      render('today', { keepScroll: true })
      toast('已存到速记')
    })
    wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
  }

  /* ---------- focus ---------- */

  function stopFocus() {
    clearInterval(focusTimer)
    focusTimer = null
    const pill = q('.antou-focus')
    if (pill) pill.remove()
  }

  function startFocus() {
    if (focusTimer) { toast('专注进行中'); return }
    let end = Date.now() + 25 * 60 * 1000
    const pill = document.createElement('div')
    pill.className = 'antou-focus'
    pill.innerHTML = '<span>专注 · 25:00</span><button type="button">结束</button>'
    root.appendChild(pill)
    const label = pill.querySelector('span')
    pill.querySelector('button').addEventListener('click', stopFocus)
    focusTimer = setInterval(() => {
      const left = Math.max(0, end - Date.now())
      const minutes = String(Math.floor(left / 60000)).padStart(2, '0')
      const seconds = String(Math.floor((left % 60000) / 1000)).padStart(2, '0')
      label.textContent = '专注 · ' + minutes + ':' + seconds
      if (left <= 0) { stopFocus(); toast('专注结束，起来走走') }
    }, 1000)
    toast('已经开始，25 分钟后提醒你')
  }

  /* ---------- generic ---------- */

  function openMenu(title, items) {
    closeModal()
    const wrap = document.createElement('div')
    wrap.className = 'antou-modal'
    wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
      '<h3>' + esc(title) + '</h3><div class="am-menu"></div></div>'
    const list = wrap.querySelector('.am-menu')
    items.forEach(item => {
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'am-menu-item' + (item.danger ? ' is-danger' : '')
      btn.textContent = item.label
      btn.addEventListener('click', () => { closeModal(); if (item.action) item.action() })
      list.appendChild(btn)
    })
    root.appendChild(wrap)
    wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
  }

  function openConfirm(title, message, okLabel, onOk) {
    closeModal()
    const wrap = document.createElement('div')
    wrap.className = 'antou-modal'
    wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true">' +
      '<h3>' + esc(title) + '</h3><p class="am-message">' + esc(message) + '</p>' +
      '<div class="am-foot"><button class="antou-btn" data-modal-close>取消</button>' +
      '<button class="antou-btn antou-btn-danger" data-confirm-ok>' + esc(okLabel) + '</button></div></div>'
    root.appendChild(wrap)
    wrap.querySelector('[data-confirm-ok]').addEventListener('click', () => { closeModal(); onOk() })
    wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
  }

  function openSortMenu() {
    openMenu('排序方式', [
      { label: '按截止日期', action: () => { st.sort = 'due'; save(); applySort(); toast('已按截止日期排序') } },
      { label: '按优先级', action: () => { st.sort = 'prio'; save(); applySort(); toast('已按优先级排序') } },
    ])
  }

  function openFilterModal() {
    const adv = st.advFilter || {}
    closeModal()
    const wrap = document.createElement('div')
    wrap.className = 'antou-modal'
    wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true">' +
      '<h3>筛选任务</h3>' +
      '<label>项目<select class="am-fproj"><option value="all">全部项目</option>' +
      projectOptionsHtml() + '</select></label>' +
      '<label>优先级<select class="am-fprio"><option value="all">全部优先级</option><option value="1">P1</option><option value="2">P2</option><option value="3">P3</option></select></label>' +
      '<label class="am-check"><input type="checkbox" class="am-fundone"> 只看未完成</label>' +
      '<div class="am-foot"><button class="antou-btn" data-clear-filter>清除</button><button class="antou-btn antou-btn-dark" data-apply-filter>应用</button></div></div>'
    root.appendChild(wrap)
    wrap.querySelector('.am-fproj').value = adv.project || 'all'
    wrap.querySelector('.am-fprio').value = adv.prio || 'all'
    wrap.querySelector('.am-fundone').checked = !!adv.undone
    wrap.querySelector('[data-apply-filter]').addEventListener('click', () => {
      setAdvFilter({
        project: wrap.querySelector('.am-fproj').value,
        prio: wrap.querySelector('.am-fprio').value,
        undone: wrap.querySelector('.am-fundone').checked,
      })
      closeModal()
      toast('筛选已应用')
    })
    wrap.querySelector('[data-clear-filter]').addEventListener('click', () => {
      setAdvFilter({ project: 'all', prio: 'all', undone: false })
      closeModal()
      toast('筛选已清除')
    })
    wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
  }

  function parseDueText(text) {
    const raw = String(text || '').trim()
    const time = (raw.match(/(\d{1,2}:\d{2})/) || [])[1] || ''
    const today = new Date()
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate())
    if (/^明天/.test(raw)) d.setDate(d.getDate() + 1)
    else if (/^周([一二三四五六日])/.test(raw)) {
      const map = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 日: 0 }
      const target = map[raw.match(/^周([一二三四五六日])/)[1]]
      let delta = (target - d.getDay() + 7) % 7
      if (delta === 0) delta = 7
      d.setDate(d.getDate() + delta)
    } else {
      const m = raw.match(/(\d{1,2})\.(\d{1,2})/)
      if (m) {
        d.setMonth(Number(m[1]) - 1, Number(m[2]))
        if (dateKey(d) < dateKey(today)) d.setFullYear(d.getFullYear() + 1)
      }
    }
    return { date: dateKey(d), time }
  }

  function dueDisplay(dateStr, timeStr) {
    if (!dateStr) return timeStr || ''
    const d = new Date(dateStr + 'T00:00:00')
    const now = new Date()
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const diff = Math.round((d - start) / 86400000)
    let label = ''
    if (diff === 0) label = '今天'
    else if (diff === 1) label = '明天'
    else if (diff > 1 && diff < 7) label = '周' + '日一二三四五六'[d.getDay()]
    else label = (d.getMonth() + 1) + '.' + d.getDate()
    return label + (timeStr ? ' ' + timeStr : '')
  }

  function applyTaskMetaRow(row, meta) {
    if (!row || !meta) return
    const title = row.querySelector('.task-title')
    if (title && meta.title) title.textContent = meta.title
    if (meta.project) {
      const proj = row.querySelector('.proj')
      if (proj) {
        proj.innerHTML = '<i class="proj-dot" data-proj="' + esc(meta.project) + '"></i>' + esc(projectLabel(meta.project))
        const dot = proj.querySelector('.proj-dot')
        if (dot) dot.style.background = projectColor(meta.project)
      }
    }
    if (meta.prio) {
      const prio = row.querySelector('.prio')
      if (prio) { prio.className = 'prio prio-' + meta.prio; prio.textContent = 'P' + meta.prio }
    }
    if (meta.due) {
      const due = row.querySelector('.task-due')
      if (due) {
        due.textContent = meta.due
        due.classList.toggle('is-over', /^逾期/.test(meta.due) || (meta.dueDate && meta.dueDate < dateKey()))
      }
    }
  }

  function applyTaskMetaRowAll() {
    qa('.task-row').forEach(row => {
      const meta = st.taskMeta && st.taskMeta[keyOf(row)]
      if (meta) applyTaskMetaRow(row, meta)
    })
  }

  function openTaskEditor() {
    if (!selectedTask) return
    const row = qa('.task-row').find(r => keyOf(r) === selectedTask)
    if (!row) return
    const meta = Object.assign({}, (st.taskMeta || {})[selectedTask] || {})
    const ov = st.taskOv[selectedTask] || {}
    const title = meta.title || ov.title || titleOfRowText(row)
    const currentProj = (row.querySelector('.proj-dot') || {}).getAttribute ? row.querySelector('.proj-dot').getAttribute('data-proj') : 'work'
    const project = meta.project || currentProj || 'work'
    const prio = meta.prio || Number(((row.querySelector('.prio') || {}).textContent || 'P2').replace('P', '')) || 2
    const dueText = meta.due || ((row.querySelector('.task-due') || {}).textContent || '')
    const parts = parseDueText(dueText)
    const estimate = meta.estimate || ((q('.detail .dt-meta dd:nth-of-type(3)') || {}).textContent || '1 小时').trim()
    closeModal()
    const wrap = document.createElement('div')
    wrap.className = 'antou-modal'
    wrap.innerHTML = '<div class="antou-sheet" role="dialog" aria-modal="true" aria-labelledby="task-edit-title">' +
      '<h3 id="task-edit-title">编辑任务</h3>' +
      '<label>任务<input class="am-task-title" maxlength="80" value="' + esc(title) + '"></label>' +
      '<label>项目<select class="am-task-proj">' + projectOptionsHtml(project) + '</select></label>' +
      '<div class="am-grid2"><label>优先级<select class="am-task-prio"><option value="1"' + (prio === 1 ? ' selected' : '') + '>P1 · 今天必须</option><option value="2"' + (prio === 2 ? ' selected' : '') + '>P2 · 本周要做</option><option value="3"' + (prio === 3 ? ' selected' : '') + '>P3 · 有空再说</option></select></label>' +
      '<label>预计时长<input class="am-task-est" maxlength="12" value="' + esc(estimate) + '" placeholder="如 2 小时"></label></div>' +
      '<div class="am-grid2"><label>截止日期<input type="date" class="am-task-date" value="' + esc(parts.date) + '"></label>' +
      '<label>截止时间<input type="time" class="am-task-time" value="' + esc(parts.time) + '"></label></div>' +
      '<div class="am-foot am-foot-wrap"><button class="antou-btn" type="button" data-cancel>取消</button><button class="antou-btn antou-btn-dark" type="button" data-save-task>保存</button></div></div>'
    root.appendChild(wrap)
    const close = () => closeModal()
    wrap.querySelector('[data-cancel]').addEventListener('click', close)
    wrap.querySelector('[data-save-task]').addEventListener('click', () => {
      const nextTitle = wrap.querySelector('.am-task-title').value.trim()
      if (!nextTitle) { toast('任务名不能为空'); return }
      const project = wrap.querySelector('.am-task-proj').value
      const prio = Number(wrap.querySelector('.am-task-prio').value) || 2
      const estimate = wrap.querySelector('.am-task-est').value.trim() || '1 小时'
      const date = wrap.querySelector('.am-task-date').value
      const time = wrap.querySelector('.am-task-time').value
      const due = dueDisplay(date, time)
      const nextMeta = { title: nextTitle, project, prio, estimate, due }
      if (nextTitle !== titleOfRowText(row)) {
        st.taskOv[selectedTask] = Object.assign({}, st.taskOv[selectedTask] || {}, { title: nextTitle })
      }
      st.taskMeta = st.taskMeta || {}
      st.taskMeta[selectedTask] = nextMeta
      applyTaskMetaRow(row, nextMeta)
      save()
      closeModal()
      syncProjectNav()
      paintNavCounts()
      selectTaskByKey(selectedTask, true)
      toast('任务已更新')
    })
    wrap.addEventListener('click', event => { if (event.target === wrap) close() })
  }

  function openTaskMore() {
    if (!selectedTask) return
    const row = qa('.task-row').find(r => keyOf(r) === selectedTask)
    const title = row ? titleOfRowText(row) : ''
    openMenu('任务操作', [
      { label: '编辑任务', action: openTaskEditor },
      { label: '编辑备注', action: () => openTaskNoteEditor(selectedTask, title) },
      { label: '添加附件', action: () => { renderAttachments(selectedTask); const add = q('.dt-attach-block .attach-add'); if (add) add.click() } },
      { label: '提醒与重复', action: () => openTaskScheduleEditor(selectedTask, title) },
      { label: '删除任务', danger: true, action: () => openConfirm('删除任务', '「' + title + '」会被删除，可以撤销。', '删除', () => deleteTask(selectedTask)) },
    ])
  }

  function openTaskNoteEditor(key, title) {
    const ov = st.taskOv[key] || {}
    closeModal()
    const wrap = document.createElement('div')
    wrap.className = 'antou-modal'
    wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true"><h3>备注 · ' + esc(title) + '</h3>' +
      '<label>只给自己看的备注<textarea class="am-note" rows="4" maxlength="500" placeholder="下一步、卡点、联系人……">' + esc(ov.note || '') + '</textarea></label>' +
      '<div class="am-foot am-foot-wrap"><button class="antou-btn" data-cancel>取消</button><button class="antou-btn antou-btn-dark" data-save-note>保存备注</button></div></div>'
    root.appendChild(wrap)
    wrap.querySelector('[data-cancel]').addEventListener('click', closeModal)
    wrap.querySelector('[data-save-note]').addEventListener('click', () => {
      const note = wrap.querySelector('.am-note').value.trim()
      const next = Object.assign({}, st.taskOv[key] || {})
      if (note) next.note = note
      else delete next.note
      if (Object.keys(next).length) st.taskOv[key] = next
      else delete st.taskOv[key]
      save()
      closeModal()
      selectTaskByKey(key, true)
      toast(note ? '备注已保存' : '备注已清空')
    })
    wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
  }

  function closeModal() {
    const modal = q('.antou-modal')
    if (modal) modal.remove()
  }

  function onClick(event) {
    const themeBtn = event.target.closest('[data-theme-pick]')
    if (themeBtn) {
      event.preventDefault()
      st.theme = themeBtn.getAttribute('data-theme-pick')
      save()
      host.setAttribute('data-theme', st.theme)
      paintThemeDots()
      return
    }
    if (event.target.closest('[data-modal-close]')) { closeModal(); return }
    const attachDel = event.target.closest('.attach-del')
    if (attachDel && selectedTask) {
      event.preventDefault()
      removeAttachment(selectedTask, attachDel.getAttribute('data-attach-id'))
      return
    }
    if (event.target.closest('.sub-del')) {
      if (!selectedTask) return
      const li = event.target.closest('.sub-list li')
      const list = li && li.parentElement
      const idx = list ? [...list.children].indexOf(li) : -1
      if (idx >= 0) {
        const removedName = (st.subNames[selectedTask] || [])[idx] || ''
        const before = { names: (st.subNames[selectedTask] || []).slice(), checks: (st.subs[selectedTask] || []).slice(), due: (st.subDue[selectedTask] || {})[removedName] || '' }
        st.subNames[selectedTask].splice(idx, 1)
        st.subs[selectedTask].splice(idx, 1)
        if (st.subDue[selectedTask]) delete st.subDue[selectedTask][removedName]
        save()
        renderSubtasks(selectedTask)
        toast('已删除子任务', '撤销', () => {
          st.subNames[selectedTask] = before.names
          st.subs[selectedTask] = before.checks
          if (before.due) { st.subDue[selectedTask] = st.subDue[selectedTask] || {}; st.subDue[selectedTask][removedName] = before.due }
          save()
          renderSubtasks(selectedTask)
        })
      }
      return
    }

    const projLink = event.target.closest('aside .project')
    if (projLink) {
      event.preventDefault()
      const dot = projLink.querySelector('.proj-dot')
      const proj = dot ? dot.getAttribute('data-proj') : 'all'
      const next = (st.advFilter && st.advFilter.project) === proj ? 'all' : proj
      setAdvFilter({ project: next })
      qa('aside .project').forEach(p => p.classList.remove('is-on'))
      if (next !== 'all') projLink.classList.add('is-on')
      if (view !== 'tasks') navigate('tasks.html')
      toast(next === 'all' ? '已显示全部项目' : '只看「' + projectLabel(next) + '」')
      return
    }

    if (event.target.closest('.detail .dt-more')) { openTaskMore(); return }
    if (event.target.closest('.dt-sched') && selectedTask) { openTaskScheduleEditor(selectedTask, taskTitleByKey(selectedTask)); return }
    if (event.target.closest('.sort-btn')) { openSortMenu(); return }
    if (view === 'tasks' && event.target.closest('.head-actions .btn-line')) { openFilterModal(); return }
    const viewBtn = event.target.closest('.view-toggle button')
    if (viewBtn) {
      const btns = qa('.view-toggle button')
      st.compact = btns.indexOf(viewBtn) === 1
      save()
      applyCompact()
      toast(st.compact ? '紧凑视图' : '舒适视图')
      return
    }
    const nextItem = event.target.closest('.next-item')
    if (nextItem) {
      event.preventDefault()
      const key = keyOf(nextItem)
      navigate('tasks.html')
      setTimeout(() => selectTaskByKey(key), 0)
      return
    }
    const focusItem = event.target.closest('.focus-item')
    if (focusItem && !event.target.closest('.check')) {
      const key = keyOf(focusItem)
      navigate('tasks.html')
      setTimeout(() => selectTaskByKey(key), 0)
      return
    }
    const noteItem = event.target.closest('.note-item')
    if (noteItem && view === 'notes') {
      event.preventDefault()
      const title = noteItem.querySelector('.ni-title')
      if (title) selectPaper(title.textContent.trim())
      return
    }

    if (event.target.closest('.bell')) {
      event.preventDefault()
      const keys = Object.keys(st.reminders || {}).filter(k => !st.done[k])
      keys.sort((a, b) => new Date(st.reminders[a]) - new Date(st.reminders[b]))
      const now = Date.now()
      const items = keys.slice(0, 5).map(k => {
        const at = new Date(st.reminders[k]).getTime()
        return { label: (taskTitleByKey(k) || '一件任务') + ' · ' + (at <= now ? '已到点' : fmtRemind(st.reminders[k])), action: () => { if (view !== 'tasks') navigate('tasks.html'); setTimeout(() => selectTaskByKey(k), 30) } }
      })
      if (!items.length) items.push({ label: '还没有设置提醒的任务', action: () => { if (view !== 'tasks') navigate('tasks.html'); toast('在任务操作里设置提醒') } })
      const canNotify = typeof Notification !== 'undefined'
      items.push({ label: canNotify && Notification.permission === 'granted' ? '桌面提醒已开启' : '开启桌面提醒', action: () => {
        if (!canNotify) { toast('这个环境不支持桌面通知'); return }
        if (Notification.permission === 'granted') { toast('桌面提醒已开启'); return }
        Notification.requestPermission().then(p => toast(p === 'granted' ? '桌面提醒已开启' : '没有获得通知权限'))
      } })
      openMenu('提醒', items)
      return
    }
    if (event.target.closest('.project')) {
      event.preventDefault()
      const dot = event.target.closest('.project').querySelector('.proj-dot')
      const proj = dot ? dot.getAttribute('data-proj') : ''
      if (proj) {
        st.advFilter = Object.assign({}, st.advFilter, { project: proj })
        save()
      }
      render('tasks')
      toast('只看「' + (PROJECTS[proj] || proj) + '」')
      return
    }
    if (event.target.closest('.more-row')) {
      toast('还有 11 件排在 12 月 20 日之后')
      return
    }

    if (event.target.closest('.topbar .search, .list-search')) {
      event.preventDefault()
      openSearch()
      return
    }
    if (event.target.closest('.user-more')) {
      event.preventDefault()
      openSettings()
      return
    }
    if (event.target.closest('[data-export]')) {
      event.preventDefault()
      exportData()
      return
    }
    if (view === 'track' && event.target.closest('.goals-card .btn-ghost')) {
      openGoalEditor()
      return
    }

    const memoItem = event.target.closest('.memo-item')
    if (memoItem) {
      event.preventDefault()
      openMemoDetail(memoItem)
      return
    }

    if (view === 'notes' && event.target.closest('.ed-head .icon-btn')) {
      openMenu('备忘操作', [
        { label: '重命名标题', action: () => { const t = q('.ed-doc .ed-title'); if (t) { t.focus(); window.getSelection().selectAllChildren(t) } } },
        { label: '归档 / 恢复', action: () => {
          const article = q('.ed-doc')
          const title = article ? article.getAttribute('data-note') : ''
          const item = qa('.note-item').find(i => (i.querySelector('.ni-title') || {}).textContent === title)
          if (item) archiveCurrentNote(!noteIsArchived(item))
        } },
        { label: '删除', danger: true, action: deleteCurrentNote },
      ])
      return
    }
    if (view === 'notes' && event.target.closest('.head-actions .btn-line')) {
      noteFilter = '待整理'
      applyNoteFilter()
      toast('只看「待整理」')
      return
    }
    if (view === 'notes' && event.target.closest('.list-filter')) {
      openMenu('筛选备忘', [
        { label: '全部备忘', action: () => { noteFilter = 'all'; applyNoteFilter() } },
        { label: '已归档', action: () => { noteFilter = '已归档'; applyNoteFilter() } },
      ])
      return
    }
    const rel = event.target.closest('.rel-list a, .ed-rel .rel-chip')
    if (rel) {
      event.preventDefault()
      const title = rel.textContent.trim()
      if (st.notes && st.notes[title]) {
        navigate('notes.html')
        setTimeout(() => selectPaper(title), 30)
      } else {
        toast('这条备忘还没建立关联')
      }
      return
    }

    const taskRow = event.target.closest('.task-row')
    if (taskRow && !event.target.closest('.check')) {
      selectTaskRow(taskRow)
      return
    }

    if (event.target.closest('.cm-send') || event.target.closest('.composer')) {
      openMemoModal()
      return
    }
    if (event.target.closest('.dt-del')) {
      if (selectedTask) {
        const titleEl = q('.dt-title, .detail-title')
        const title = titleEl ? titleEl.textContent.trim() : '这件任务'
        openConfirm('删除任务', '「' + title + '」会被删除，可以撤销。', '删除', () => deleteTask(selectedTask))
      }
      return
    }
    if (event.target.closest('.ed-del')) { deleteCurrentNote(); return }
    if (event.target.closest('.user')) { openProfileEditor(); return }
    if (event.target.closest('.dt-focus')) { startFocus(); return }
    if (event.target.closest('.detail-foot .btn-line')) { toggleSelectedTask(); return }
    if (event.target.closest('.ed-new .btn-dark')) { saveNewNote(); return }
    if (view === 'tasks' && event.target.closest('.head-actions .btn-dark')) { openTaskModal(); return }

    const link = event.target.closest('a[href]')
    if (link) {
      const href = link.getAttribute('href') || ''
      if (navigate(href)) { event.preventDefault(); return }
    }

    const taskChip = event.target.closest('.filters .chip')
    if (taskChip && view === 'tasks') {
      const chips = qa('.filters .chip')
      taskFilter = ['all', 'today', 'week', 'over'][chips.indexOf(taskChip)] || 'all'
      applyTaskFilter()
      return
    }
    const addTagBtn = event.target.closest('.ed-tag-add')
    if (addTagBtn) {
      const box = addTagBtn.closest('.ed-tags')
      if (!box || box.querySelector('.ed-tag-input')) return
      const input = document.createElement('input')
      input.className = 'ed-tag-input'
      input.maxLength = 6
      input.placeholder = '新标签名'
      addTagBtn.replaceWith(input)
      input.focus()
      const commit = () => {
        const name = addCustomTag(input.value)
        if (name) {
          const article = currentEditorArticle()
          const tags = articleTags(article)
          if (tags.indexOf(name) < 0) tags.push(name)
          renderEditorTags(article, tags, article && article.classList.contains('ed-new'))
          persistArticleTags(article, tags)
          if (article && article.classList.contains('ed-new')) {
            const t = qa('.ed-tags .tag-line').find(x => x.getAttribute('data-tag') === name)
            if (t) t.classList.add('is-on')
          }
          toast('已加标签「' + name + '」')
        } else {
          const article = currentEditorArticle()
          renderEditorTags(article, articleTags(article), article && article.classList.contains('ed-new'))
        }
      }
      input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); commit() } else if (e.key === 'Escape') { const article = currentEditorArticle(); renderEditorTags(article, articleTags(article), article && article.classList.contains('ed-new')) } })
      input.addEventListener('blur', commit, { once: true })
      return
    }
    const tagChip = event.target.closest('.ed-tags .tag-line[data-tag]')
    if (tagChip) {
      const article = currentEditorArticle()
      if (!article) return
      const isNew = article.classList.contains('ed-new')
      const tags = articleTags(article)
      const name = tagChip.getAttribute('data-tag')
      const idx = tags.indexOf(name)
      if (idx >= 0) tags.splice(idx, 1)
      else tags.push(name)
      renderEditorTags(article, tags, isNew)
      persistArticleTags(article, tags)
      return
    }

    const noteChip = event.target.closest('.notes-chips .nchip')
    if (noteChip && view === 'notes') {
      const label = noteChip.textContent.replace(/\d+/g, '').trim()
      noteFilter = label === '全部' ? 'all' : label
      applyNoteFilter()
      return
    }
    if (event.target.closest('.ed-foot-actions .btn-line')) { convertNoteToTask(); return }
    if (event.target.closest('.ed-foot-actions .btn-ghost')) {
      const article = q('.ed-doc')
      const title = article && article.getAttribute('data-note')
      const item = qa('.note-item').find(i => (i.querySelector('.ni-title') || {}).textContent === title)
      archiveCurrentNote(item ? !noteIsArchived(item) : true)
      return
    }
    if (event.target.closest('.list-search') || event.target.closest('.search') || event.target.closest('.bell') || event.target.closest('.icon-btn') || event.target.closest('.filter-right') || event.target.closest('.head-actions .btn-line')) {
      toast('这个入口下一版开放')
    }
  }

  function onChange(event) {
    const subDue = event.target.closest('.sub-due')
    if (subDue && selectedTask) {
      const li = subDue.closest('li')
      const name = li ? li.getAttribute('data-sub-name') : ''
      if (name) {
        st.subDue[selectedTask] = st.subDue[selectedTask] || {}
        if (subDue.value) st.subDue[selectedTask][name] = subDue.value
        else delete st.subDue[selectedTask][name]
        subDue.classList.toggle('has-value', !!subDue.value)
        save()
        const done = li.classList.contains('is-done')
        li.classList.toggle('is-over', !!subDue.value && subDue.value < dateKey(new Date()) && !done)
      }
      return
    }
    const input = event.target.closest('input[type="checkbox"]')
    if (!input) return
    if (input.closest('.dt-block')) {
      if (!selectedTask) return
      const boxes = qa('.dt-block input[type="checkbox"]')
      st.subs[selectedTask] = boxes.map(b => !!b.checked)
      save()
      updateSubCount(selectedTask)
      return
    }
    if (input.closest('.dt-title-row')) {
      if (!selectedTask) return
      const row = qa('.task-row').find(r => keyOf(r) === selectedTask)
      const title = row ? titleOfRowText(row) : ''
      const next = !!input.checked
      setDoneKey(selectedTask, title, next)
      st.weekDone = Math.max(0, st.weekDone + (next ? 1 : -1))
      bumpHistory(next ? 1 : -1)
      save()
      applyDone()
      refreshTaskUI()
      if (next) spawnRepeat(selectedTask)
      const box = q('.detail .dt-title-row input')
      if (box) box.checked = next
      return
    }
    const row = input.closest('.task-row, .focus-item, .next-item')
    if (!row) return
    const key = keyOf(row)
    const title = titleOfTaskRow(row)
    const next = !!input.checked
    setDoneKey(key, title, next)
    st.weekDone = Math.max(0, st.weekDone + (next ? 1 : -1))
    bumpHistory(next ? 1 : -1)
    save()
    row.classList.toggle('is-done', next)
    if (next) spawnRepeat(key)
    if (view === 'tasks' && selectedTask === key) {
      const box = q('.detail .dt-title-row input')
      if (box) box.checked = next
      const status = qa('.detail .dt-tags .tag')[1]
      if (status) status.textContent = next ? '已完成' : '进行中'
    }
    refreshTaskUI()
  }

  function onKeydown(event) {
    const subInput = event.target.closest('.sub-add-input')
    if (subInput && event.key === 'Enter' && selectedTask) {
      event.preventDefault()
      const name = (subInput.value || '').trim()
      if (!name) return
      ensureSubtasks(selectedTask)
      if (st.subNames[selectedTask].length >= 20) { toast('一个任务最多 20 条子任务'); return }
      st.subNames[selectedTask].push(name)
      st.subs[selectedTask].push(false)
      subInput.value = ''
      save()
      renderSubtasks(selectedTask)
      return
    }
    if ((event.metaKey || event.ctrlKey) && String(event.key).toLowerCase() === 'k') {
      event.preventDefault()
      openSearch()
      return
    }
    if (event.key === 'Escape') closeModal()
    if (event.key === 'Tab') {
      const modals = qa('.antou-modal')
      const modal = modals[modals.length - 1]
      if (modal) {
        const focusables = [...modal.querySelectorAll('button, input, textarea, select, a[href], [contenteditable="true"], [tabindex]:not([tabindex="-1"])')]
          .filter(el => !el.disabled && el.getAttribute('aria-hidden') !== 'true')
        if (focusables.length) {
          const first = focusables[0]
          const last = focusables[focusables.length - 1]
          const active = modal.getRootNode().activeElement
          if (!event.shiftKey && active === last) { event.preventDefault(); first.focus() }
          else if (event.shiftKey && active === first) { event.preventDefault(); last.focus() }
          else if (!modal.contains(active)) { event.preventDefault(); first.focus() }
        }
      }
    }
    const memoInput = event.target.closest('.memo-input textarea, .composer textarea')
    if (memoInput && event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      const send = memoInput.closest('.memo-input, .composer')
      const btn = send && send.querySelector('.cm-send, .memo-send')
      if (btn) btn.click()
    }
  }

  function onInput(event) {
    const body = event.target.closest('.ed-body')
    if (!body || view !== 'notes' || notesNew) return
    const article = body.closest('.ed')
    const title = article && article.getAttribute('data-note')
    if (!title) return
    clearTimeout(saveTimer)
    saveTimer = setTimeout(() => {
      st.notes[title] = body.innerHTML
      save()
      const meta = article.querySelector('.ed-meta')
      const note = noteItems().find(item => item.title === title)
      if (meta && note) meta.textContent = note.time + ' · ' + charCount(body.innerHTML) + ' 字'
    }, 250)
  }

  let dragSubIndex = -1
  shadow.addEventListener('dragstart', event => {
    const li = event.target.closest('.sub-list li[data-sub-name]')
    if (!li || !selectedTask) return
    const list = li.parentElement
    dragSubIndex = [...list.children].indexOf(li)
    li.classList.add('is-drag')
    try { event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain', li.getAttribute('data-sub-name') || '') } catch (e) {}
  })
  shadow.addEventListener('dragover', event => {
    const li = event.target.closest('.sub-list li[data-sub-name]')
    if (!li || dragSubIndex < 0) return
    event.preventDefault()
    qa('.sub-list li').forEach(x => x.classList.remove('is-drop'))
    li.classList.add('is-drop')
  })
  shadow.addEventListener('dragleave', event => {
    const li = event.target.closest('.sub-list li[data-sub-name]')
    if (li) li.classList.remove('is-drop')
  })
  shadow.addEventListener('drop', event => {
    const li = event.target.closest('.sub-list li[data-sub-name]')
    if (!li || dragSubIndex < 0 || !selectedTask) { dragSubIndex = -1; return }
    event.preventDefault()
    const list = li.parentElement
    const targetIndex = [...list.children].indexOf(li)
    const names = (st.subNames[selectedTask] || []).slice()
    const checks = (st.subs[selectedTask] || []).slice()
    if (dragSubIndex !== targetIndex && dragSubIndex >= 0) {
      const movedName = names.splice(dragSubIndex, 1)[0]
      const movedCheck = checks.splice(dragSubIndex, 1)[0]
      names.splice(targetIndex, 0, movedName)
      checks.splice(targetIndex, 0, movedCheck)
      st.subNames[selectedTask] = names
      st.subs[selectedTask] = checks
      save()
      renderSubtasks(selectedTask)
    }
    dragSubIndex = -1
    return false
  })
  shadow.addEventListener('dragend', () => {
    dragSubIndex = -1
    qa('.sub-list li').forEach(x => { x.classList.remove('is-drag'); x.classList.remove('is-drop') })
  })
  shadow.addEventListener('click', onClick)
  shadow.addEventListener('change', onChange)
  shadow.addEventListener('input', onInput)
  shadow.addEventListener('keydown', onKeydown)

  ensureDemoHistory()
  render('today')
  if (!st.onboarded) setTimeout(openWelcome, 250)
  setTimeout(checkReminders, 1600)
  reminderTimer = setInterval(checkReminders, 30000)
  if (typeof window !== 'undefined') window.addEventListener('beforeunload', () => { if (reminderTimer) clearInterval(reminderTimer) })
}

return {
  name: 'antou',
  inject: ['slots'],
  apply(ctx) {
    ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: 'antou' }, Panel))
    ctx.slots.inject('sidebar.panellist', () => {
      let dispose = null
      try {
        dispose = ctx.slots.register({ name: 'sidebar.panellist', id: 'antou', order: 72, label: () => '案头' }, BrandIcon)
      } catch (e) {}
      return () => { if (dispose) { try { dispose() } catch (e) {} dispose = null } }
    })
  },
}
