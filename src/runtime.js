const React = require('react')
const h = React.createElement

const BASE_CSS = __BASE_CSS__
const VIEWS = __VIEWS__
const ICONS = __ICONS__
const VERSION = __VERSION__

const STORE_KEY = 'antou.workbench.v1'
const THEME_KEY = 'antou.theme.v1'
const PROJECTS = {
  work: '澜图 3.0 改版',
  design: '设计规范手册',
  side: '花间茶事',
  life: '学习与生活',
}
const SPRITE = String(ICONS).replace('<svg ', '<svg aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden" ')

function esc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

function defaultState() {
  return { theme: 'minimal', done: {}, tasks: [], notes: {}, customNotes: [], memos: [], selectedNote: null }
}

function loadState() {
  let saved = {}
  try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {} } catch (e) {}
  let theme = 'minimal'
  try { theme = localStorage.getItem(THEME_KEY) || saved.theme || 'minimal' } catch (e) {}
  return Object.assign(defaultState(), saved, { theme })
}

function saveState(st) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(st))
    localStorage.setItem(THEME_KEY, st.theme)
  } catch (e) {}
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
  let selectedNote = st.selectedNote || null
  let toastTimer = null
  let saveTimer = null
  let focusTimer = null
  let taskFilter = 'all'
  let noteFilter = 'all'

  host.setAttribute('data-theme', st.theme)
  host.setAttribute('data-view', 'today')
  host.setAttribute('data-state', 'default')

  const q = sel => root.querySelector(sel)
  const qa = sel => [...root.querySelectorAll(sel)]

  function save() { saveState(st) }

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

  function hydrate() {
    paintThemeDots()
    applyDone()
    if (view === 'today') injectMemos()
    if (view === 'tasks') { injectTasks(); syncTaskCounts(); applyTaskFilter() }
    if (view === 'notes') {
      injectCustomNotes()
      if (notesNew) setupNewNote()
      else { setupPaper(); if (selectedNote) selectPaper(selectedNote) }
      applyNoteFilter()
    }
    syncCalendar()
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
    if (note) note.textContent = '本周记录 ' + index + ' 天 · 连续 27 天'
  }

  function paintThemeDots() {
    qa('[data-theme-pick]').forEach(btn => {
      btn.classList.toggle('is-active', btn.getAttribute('data-theme-pick') === st.theme)
    })
  }

  function applyDone() {
    qa('.task-row, .focus-item').forEach(row => {
      const title = row.querySelector('.task-title, .focus-title')
      if (!title) return
      const key = title.textContent.trim()
      const done = !!st.done[key]
      row.classList.toggle('is-done', done)
      const input = row.querySelector('input[type="checkbox"]')
      if (input) input.checked = done
    })
  }

  function toast(message) {
    let el = q('.antou-toast')
    if (!el) {
      el = document.createElement('div')
      el.className = 'antou-toast'
      root.appendChild(el)
    }
    el.textContent = message
    el.classList.add('is-on')
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 2000)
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

  /* ---------- filters ---------- */

  function applyTaskFilter() {
    const groups = qa('.task-group')
    groups.forEach(group => {
      const titleEl = group.querySelector('.group-title')
      const title = titleEl ? titleEl.textContent : ''
      let show = true
      if (taskFilter === 'today') show = title.indexOf('今天') === 0
      else if (taskFilter === 'week') show = title.indexOf('今天') === 0 || title.indexOf('明天') === 0 || title.indexOf('本周剩余') === 0
      else if (taskFilter === 'over') show = title.indexOf('已逾期') === 0
      group.style.display = show ? '' : 'none'
    })
    qa('.filters .chip').forEach((chip, index) => {
      chip.classList.toggle('is-on', ['all', 'today', 'week', 'over'][index] === taskFilter)
    })
  }

  function applyNoteFilter() {
    qa('.note-item').forEach(item => {
      const tag = item.querySelector('.ni-top .tag, .ni-tag')
      const label = tag ? tag.textContent.trim() : ''
      item.style.display = noteFilter === 'all' || label === noteFilter ? '' : 'none'
    })
    qa('.notes-chips .nchip').forEach(chip => {
      const label = chip.textContent.replace(/\d+/g, '').trim()
      chip.classList.toggle('is-on', (label === '全部' && noteFilter === 'all') || label === noteFilter)
    })
  }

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
    if (view !== 'tasks') return
    const total = 26 + st.tasks.length
    const title = q('.page-title')
    if (title) title.textContent = total + ' 件事在手，2 件已经逾期。'
    const eyebrow = q('.eyebrow')
    if (eyebrow) eyebrow.textContent = '任务 · 4 个项目 · ' + total + ' 件在进行'
    const nums = qa('.filters .chip span')
    if (nums[0]) nums[0].textContent = total
    if (nums[1]) nums[1].textContent = 6 + st.tasks.length
    if (nums[2]) nums[2].textContent = 13 + st.tasks.length
    const groups = qa('.task-group')
    if (groups[1]) {
      const count = groups[1].querySelector('.group-count')
      if (count) count.textContent = (6 + st.tasks.length) + ' 件 · 1 件已完成'
    }
  }

  function taskRow(task) {
    const li = document.createElement('li')
    li.className = 'task-row'
    li.setAttribute('data-custom', '1')
    li.innerHTML =
      '<label class="check"><input type="checkbox"><span class="box"><svg class="i i-14"><use href="#check"/></svg></span></label>' +
      '<div class="task-main"><p class="task-title">' + esc(task.title) + '</p>' +
      '<p class="task-meta"><span class="proj"><i class="proj-dot" data-proj="' + esc(task.proj) + '"></i>' + esc(PROJECTS[task.proj] || '工作日常') + '</span>' +
      '<i class="sep-dot"></i><span>' + esc(task.note || '今天') + '</span></p></div>' +
      '<span class="prio prio-' + esc(task.prio) + '">P' + esc(task.prio) + '</span>' +
      '<span class="task-due">' + esc(task.due) + '</span>'
    return li
  }

  function injectTasks() {
    const groups = qa('.task-group')
    const today = groups.find(g => (g.querySelector('.group-title') || {}).textContent && g.querySelector('.group-title').textContent.indexOf('今天') >= 0)
    const list = today && today.querySelector('.task-card ul')
    if (!list) return
    st.tasks.forEach(task => list.appendChild(taskRow(task)))
  }

  function selectTaskRow(row) {
    qa('.task-row').forEach(r => r.classList.toggle('is-active', r === row))
    const titleEl = row.querySelector('.task-title')
    if (!titleEl) return
    selectedTask = titleEl.textContent.trim()
    const detail = q('.detail')
    if (!detail) return
    const prio = row.querySelector('.prio')
    const due = row.querySelector('.task-due')
    const meta = row.querySelector('.task-meta')
    const dtTitle = detail.querySelector('.dt-title')
    if (dtTitle) dtTitle.textContent = selectedTask
    const tags = detail.querySelectorAll('.dt-tags .tag')
    if (tags[0] && prio) tags[0].textContent = prio.textContent.trim()
    if (tags[1]) tags[1].textContent = st.done[selectedTask] ? '已完成' : '进行中'
    const dds = detail.querySelectorAll('.dt-meta dd')
    if (dds[0] && meta) dds[0].innerHTML = meta.innerHTML
    if (dds[1] && due) dds[1].textContent = due.textContent.trim()
    const box = detail.querySelector('.dt-title-row input')
    if (box) box.checked = !!st.done[selectedTask]
  }

  function toggleSelectedTask() {
    if (!selectedTask) return
    const next = !st.done[selectedTask]
    st.done[selectedTask] = next
    if (!next) delete st.done[selectedTask]
    save()
    qa('.task-row').forEach(row => {
      const t = row.querySelector('.task-title')
      if (!t || t.textContent.trim() !== selectedTask) return
      row.classList.toggle('is-done', next)
      const input = row.querySelector('input[type="checkbox"]')
      if (input) input.checked = next
    })
    const box = q('.detail .dt-title-row input')
    if (box) box.checked = next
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
      Object.keys(PROJECTS).map(k => '<option value="' + k + '">' + PROJECTS[k] + '</option>').join('') +
      '</select></label>' +
      '<label>优先级<select class="am-prio"><option value="1">P1 · 今天必须做完</option><option value="2" selected>P2 · 这周要做</option><option value="3">P3 · 有空再说</option></select></label>' +
      '<label>截止<select class="am-due"><option selected>今天</option><option>明天</option><option>周六</option><option>12.15</option><option>12.20</option></select></label>' +
      '<div class="am-foot"><button class="antou-btn" data-modal-close>取消</button><button class="antou-btn antou-btn-dark" data-add-task>添加任务</button></div>' +
      '</div>'
    root.appendChild(wrap)
    const input = wrap.querySelector('.am-title')
    if (input) input.focus()
    wrap.querySelector('[data-add-task]').addEventListener('click', () => addTaskFrom(wrap))
    wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
  }

  function addTaskFrom(wrap) {
    const input = wrap.querySelector('.am-title')
    const title = input ? input.value.trim() : ''
    if (!title) { toast('先给任务起个名字'); return }
    const proj = wrap.querySelector('.am-proj').value
    const prio = wrap.querySelector('.am-prio').value
    const due = wrap.querySelector('.am-due').value
    const task = { title, proj, prio, due, note: due === '今天' ? '今天' : due }
    st.tasks.push(task)
    save()
    closeModal()
    const groups = qa('.task-group')
    const today = groups.find(g => g.querySelector('.group-title') && g.querySelector('.group-title').textContent.indexOf('今天') >= 0)
    const list = today && today.querySelector('.task-card ul')
    if (list) {
      const row = taskRow(task)
      list.appendChild(row)
      applyDone()
      selectTaskRow(row)
      row.scrollIntoView({ block: 'nearest' })
    }
    syncTaskCounts()
    toast('已加到今天')
  }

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
      a.href = 'notes.html'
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
    selectedNote = note.title
    st.selectedNote = note.title
    save()
    items.forEach(item => item.el.classList.toggle('is-active', item.el === note.el))
    const titleEl = article.querySelector('.ed-title')
    if (titleEl) titleEl.textContent = note.title
    const crumb = article.querySelector('.ed-crumb-now')
    if (crumb) crumb.textContent = note.title
    const meta = article.querySelector('.ed-meta')
    if (meta) {
      const relCount = article.querySelectorAll('.ed-rel .rel-chip').length
      meta.textContent = note.time + ' · ' + charCount(st.notes[note.title]) + ' 字' + (relCount ? ' · 关联 ' + relCount + ' 件任务' : '')
    }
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
    const note = { title, tag: '灵感', time: '刚刚', preview: text.slice(0, 44) }
    st.customNotes.unshift(note)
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
        '<a class="memo-item" href="notes.html"><span class="tag tag-line">' + esc(memo.tag) + '</span>' +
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
      '<label>标签<select class="am-tag"><option>灵感</option><option>会议</option><option>读书</option><option>待整理</option></select></label>' +
      '<div class="am-foot"><button class="antou-btn" data-modal-close>取消</button><button class="antou-btn antou-btn-dark" data-add-memo>存到速记</button></div>' +
      '</div>'
    root.appendChild(wrap)
    const area = wrap.querySelector('.am-memo')
    if (area) area.focus()
    wrap.querySelector('[data-add-memo]').addEventListener('click', () => {
      const text = area.value.trim()
      if (!text) { toast('还没有内容'); return }
      const tag = wrap.querySelector('.am-tag').value
      st.memos.unshift({ text, tag })
      save()
      closeModal()
      injectMemos()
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

    const noteItem = event.target.closest('.note-item')
    if (noteItem && view === 'notes') {
      event.preventDefault()
      const title = noteItem.querySelector('.ni-title')
      if (title) selectPaper(title.textContent.trim())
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
    if (event.target.closest('.dt-focus')) { startFocus(); return }
    if (event.target.closest('.detail-foot .btn-line')) { toggleSelectedTask(); return }
    if (event.target.closest('.ed-new .btn-dark')) { saveNewNote(); return }
    if (event.target.closest('.head-actions .btn-dark')) { openTaskModal(); return }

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
    const noteChip = event.target.closest('.notes-chips .nchip')
    if (noteChip && view === 'notes') {
      const label = noteChip.textContent.replace(/\d+/g, '').trim()
      noteFilter = label === '全部' ? 'all' : label
      applyNoteFilter()
      return
    }
    if (event.target.closest('.ed-foot-actions .btn-line')) { convertNoteToTask(); return }
    if (event.target.closest('.ed-foot-actions .btn-ghost')) { toast('归档下一版开放'); return }
    if (event.target.closest('.list-search') || event.target.closest('.search') || event.target.closest('.bell') || event.target.closest('.icon-btn') || event.target.closest('.filter-right') || event.target.closest('.head-actions .btn-line')) {
      toast('这个入口下一版开放')
    }
  }

  function onChange(event) {
    const input = event.target.closest('.check input')
    if (!input) return
    const row = input.closest('.task-row, .focus-item')
    if (row) {
      const title = row.querySelector('.task-title, .focus-title')
      if (!title) return
      const key = title.textContent.trim()
      if (input.checked) st.done[key] = true
      else delete st.done[key]
      row.classList.toggle('is-done', input.checked)
      save()
      if (view === 'tasks' && selectedTask === key) {
        const box = q('.detail .dt-title-row input')
        if (box) box.checked = input.checked
      }
      return
    }
    const detailRow = input.closest('.dt-title-row')
    if (detailRow && selectedTask) {
      if (input.checked) st.done[selectedTask] = true
      else delete st.done[selectedTask]
      save()
      qa('.task-row').forEach(r => {
        const t = r.querySelector('.task-title')
        if (!t || t.textContent.trim() !== selectedTask) return
        r.classList.toggle('is-done', input.checked)
      })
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

  shadow.addEventListener('click', onClick)
  shadow.addEventListener('change', onChange)
  shadow.addEventListener('input', onInput)

  render('today')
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
